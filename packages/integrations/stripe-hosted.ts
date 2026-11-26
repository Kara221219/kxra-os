import { z } from "zod";
import { assertStripeSecret } from "./stripe-mode";

type StripeTransport = (
  input: string | URL | Request,
  init?: RequestInit,
) => Promise<Response>;

export type BillingSessionIntent = {
  intent_id: string;
  intent_state: "REQUESTED" | "READY" | "FAILED";
  provider_customer_id: string;
  provider_price_id: string | null;
  idempotency_key: string;
  redirect_url: string | null;
  expires_at: string | null;
};

export type BillingCustomerIntent = {
  intent_id: string;
  intent_state: "REQUESTED" | "READY" | "FAILED";
  organisation_name: string;
  idempotency_key: string;
  provider_customer_id: string | null;
  provider_created_at: string | null;
};

export type StripeBillingCustomer = {
  intentId: string;
  providerCustomerId: string;
  providerCreatedAt: string;
  livemode: boolean;
};

export type StripeHostedSession = {
  intentId: string;
  sessionKind: "CHECKOUT" | "PORTAL";
  providerSessionId: string;
  customerId: string;
  redirectUrl: string;
  expiresAt: string;
  livemode: boolean;
};

const stripeId = (prefix: string) =>
  z.string().regex(new RegExp(`^${prefix}_[A-Za-z0-9_]{6,}$`));

function hostedResponses(mode: "test" | "live") {
  const live = mode === "live";
  return {
    checkout: z
      .object({
        id: stripeId(live ? "cs_live" : "cs_test"),
        object: z.literal("checkout.session"),
        customer: stripeId("cus"),
        mode: z.literal("subscription"),
        livemode: z.literal(live),
        status: z.literal("open"),
        url: z.string().url().startsWith("https://checkout.stripe.com/"),
        expires_at: z.number().int().positive(),
      })
      .passthrough(),
    portal: z
      .object({
        id: stripeId("bps"),
        object: z.literal("billing_portal.session"),
        customer: stripeId("cus"),
        livemode: z.literal(live),
        created: z.number().int().positive(),
        url: z.string().url().startsWith("https://billing.stripe.com/"),
      })
      .passthrough(),
    customer: z
      .object({
        id: stripeId("cus"),
        object: z.literal("customer"),
        created: z.number().int().positive(),
        livemode: z.literal(live),
        name: z.string().min(1).max(240),
        metadata: z.object({ kxra_intent_id: z.string().uuid() }).passthrough(),
      })
      .passthrough(),
  };
}

function configuration() {
  if (process.env.KXRA_BILLING_ENABLED !== "true")
    throw Error("STRIPE_BILLING_DISABLED");
  const secret = process.env.STRIPE_SECRET_KEY || "";
  const mode = assertStripeSecret(secret);
  const origin = process.env.KXRA_ORIGIN || "";
  const parsed = new URL(origin);
  if (
    parsed.origin !== origin ||
    (parsed.protocol !== "https:" && parsed.hostname !== "127.0.0.1")
  )
    throw Error("STRIPE_RETURN_ORIGIN_INVALID");
  const portalConfiguration = process.env.STRIPE_PORTAL_CONFIGURATION_ID || "";
  if (!/^bpc_[A-Za-z0-9_]{6,}$/.test(portalConfiguration))
    throw Error("STRIPE_PORTAL_CONFIGURATION_UNAVAILABLE");
  return { secret, origin, portalConfiguration, mode };
}

async function stripePost(
  path:
    "/v1/customers" | "/v1/checkout/sessions" | "/v1/billing_portal/sessions",
  values: URLSearchParams,
  idempotencyKey: string,
  transport: StripeTransport,
) {
  const { secret } = configuration();
  const response = await transport(`https://api.stripe.com${path}`, {
    method: "POST",
    redirect: "error",
    headers: {
      Authorization: `Bearer ${secret}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "Idempotency-Key": idempotencyKey,
      "Stripe-Version": "2025-07-30.basil",
    },
    body: values,
    signal: AbortSignal.timeout(15_000),
  });
  const declared = response.headers.get("content-length");
  if (declared && (!/^\d+$/.test(declared) || Number(declared) > 100_000))
    throw Error("STRIPE_RESPONSE_INVALID");
  if (!response.body) throw Error("STRIPE_RESPONSE_INVALID");
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const part = await reader.read();
    if (part.done) break;
    total += part.value.byteLength;
    if (total > 100_000) {
      await reader.cancel();
      throw Error("STRIPE_RESPONSE_INVALID");
    }
    chunks.push(part.value);
  }
  const bytes = Buffer.concat(chunks, total);
  if (!response.ok) throw Error("STRIPE_REQUEST_REJECTED");
  try {
    return JSON.parse(bytes.toString("utf8")) as unknown;
  } catch {
    throw Error("STRIPE_RESPONSE_INVALID");
  }
}

export async function createStripeBillingCustomer(
  intent: BillingCustomerIntent,
  transport: StripeTransport = fetch,
): Promise<StripeBillingCustomer> {
  const { mode } = configuration();
  const response = hostedResponses(mode).customer.parse(
    await stripePost(
      "/v1/customers",
      new URLSearchParams({
        name: intent.organisation_name,
        "metadata[kxra_intent_id]": intent.intent_id,
      }),
      intent.idempotency_key,
      transport,
    ),
  );
  if (
    response.name !== intent.organisation_name ||
    response.metadata.kxra_intent_id !== intent.intent_id
  )
    throw Error("STRIPE_CUSTOMER_MISMATCH");
  return {
    intentId: intent.intent_id,
    providerCustomerId: response.id,
    providerCreatedAt: new Date(response.created * 1000).toISOString(),
    livemode: response.livemode,
  };
}

export async function createStripeCheckoutSession(
  intent: BillingSessionIntent,
  transport: StripeTransport = fetch,
): Promise<StripeHostedSession> {
  const { origin, mode } = configuration();
  if (!intent.provider_price_id) throw Error("STRIPE_PRICE_UNAVAILABLE");
  const response = hostedResponses(mode).checkout.parse(
    await stripePost(
      "/v1/checkout/sessions",
      new URLSearchParams({
        customer: intent.provider_customer_id,
        mode: "subscription",
        "line_items[0][price]": intent.provider_price_id,
        "line_items[0][quantity]": "1",
        client_reference_id: intent.intent_id,
        success_url: `${origin}/os/tools?billing=success`,
        cancel_url: `${origin}/os/tools?billing=cancelled`,
      }),
      intent.idempotency_key,
      transport,
    ),
  );
  if (response.customer !== intent.provider_customer_id)
    throw Error("STRIPE_CUSTOMER_MISMATCH");
  return {
    intentId: intent.intent_id,
    sessionKind: "CHECKOUT",
    providerSessionId: response.id,
    customerId: response.customer,
    redirectUrl: response.url,
    expiresAt: new Date(response.expires_at * 1000).toISOString(),
    livemode: response.livemode,
  };
}

export async function createStripePortalSession(
  intent: BillingSessionIntent,
  transport: StripeTransport = fetch,
): Promise<StripeHostedSession> {
  const { origin, portalConfiguration, mode } = configuration();
  const response = hostedResponses(mode).portal.parse(
    await stripePost(
      "/v1/billing_portal/sessions",
      new URLSearchParams({
        customer: intent.provider_customer_id,
        configuration: portalConfiguration,
        return_url: `${origin}/os/tools?billing=returned`,
      }),
      intent.idempotency_key,
      transport,
    ),
  );
  if (response.customer !== intent.provider_customer_id)
    throw Error("STRIPE_CUSTOMER_MISMATCH");
  return {
    intentId: intent.intent_id,
    sessionKind: "PORTAL",
    providerSessionId: response.id,
    customerId: response.customer,
    redirectUrl: response.url,
    expiresAt: new Date((response.created + 30 * 60) * 1000).toISOString(),
    livemode: response.livemode,
  };
}
