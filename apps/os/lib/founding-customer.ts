import crypto from "node:crypto";
import { query, type Principal } from "../../../packages/db";

export type FoundingCustomerGate = {
  installed: boolean;
  businessName: string | null;
  businessAddress: string | null;
  businessCountry: string | null;
  termsRequired: boolean;
  termsAccepted: boolean;
};

export type FoundingSubscription = {
  state: string;
  currentPeriodEnd: Date | string | null;
};

export type OutstandingTerms = {
  presentationId: string;
  title: string;
  body: string;
  acceptanceWording: string;
};

const emptyGate: FoundingCustomerGate = {
  installed: false,
  businessName: null,
  businessAddress: null,
  businessCountry: null,
  termsRequired: false,
  termsAccepted: false,
};

export function foundingPurchaseReady(gate: FoundingCustomerGate) {
  return Boolean(
    gate.installed &&
    gate.businessName &&
    gate.businessAddress &&
    gate.businessCountry &&
    gate.termsRequired &&
    gate.termsAccepted,
  );
}

export function postgresCode(error: unknown) {
  if (!error || typeof error !== "object") return "";
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? code : "";
}

function text(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

export async function loadFoundingCustomerGate(
  actor: Principal,
): Promise<FoundingCustomerGate> {
  try {
    const row = (
      await query<{
        business_name: string | null;
        business_address: string | null;
        business_country: string | null;
        terms_required: boolean;
        terms_accepted: boolean;
      }>(actor, "select * from kxra.founding_customer_gate()")
    )[0];
    if (!row) return emptyGate;
    return {
      installed: true,
      businessName: text(row.business_name),
      businessAddress: text(row.business_address),
      businessCountry: text(row.business_country),
      termsRequired: row.terms_required === true,
      termsAccepted: row.terms_accepted === true,
    };
  } catch (error) {
    if (postgresCode(error) === "42883") return emptyGate;
    throw error;
  }
}

export async function loadFoundingSubscription(
  actor: Principal,
): Promise<FoundingSubscription | null> {
  const row = (
    await query<{ state: string; current_period_end: Date | string | null }>(
      actor,
      `select state, current_period_end
       from kxra.billing_subscriptions
       order by case when state='ACTIVE' then 0 else 1 end, updated_at desc
       limit 1`,
    )
  )[0];
  if (!row) return null;
  return { state: row.state, currentPeriodEnd: row.current_period_end };
}

function digest(value: string | null) {
  return value
    ? crypto.createHash("sha256").update(value.slice(0, 2000)).digest("hex")
    : null;
}

export async function loadOutstandingTerms(
  actor: Principal,
  userAgent: string | null,
  forwardedFor: string | null,
): Promise<OutstandingTerms[]> {
  const rows = await query<{
    presentation_id: string;
    title: string;
    rendered_content: string;
    acceptance_wording: string;
  }>(actor, "select * from kxra.present_required_legal_documents($1,$2)", [
    digest(userAgent),
    digest(forwardedFor),
  ]);
  return rows.map((row) => ({
    presentationId: row.presentation_id,
    title: row.title,
    body: row.rendered_content,
    acceptanceWording: row.acceptance_wording,
  }));
}
