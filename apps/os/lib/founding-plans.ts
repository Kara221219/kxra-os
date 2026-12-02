import { query, type Principal } from "../../../packages/db";

const priceId = /^price_[A-Za-z0-9]{8,}$/;

const billingProfiles = new Set([
  "subscription-billing",
  "transactional-email-and-billing",
]);

export type FoundingPlanOffer = {
  id: string;
  name: string;
  amount_minor: string;
  currency: string;
  billing_interval: string;
  commercial_copy: string;
};

/** Billing stays off unless the environment flag is on. A declared staging
 * capability profile must be a billing profile. Production does not require
 * that profile. */
export function foundingCheckoutPrices(
  environment: Record<string, string | undefined> = process.env,
) {
  const production = environment.KXRA_ENVIRONMENT === "production";
  const profile = environment.KXRA_STAGING_CAPABILITY_PROFILE;
  if (!production && profile && !billingProfiles.has(profile)) return null;
  if (environment.KXRA_BILLING_ENABLED !== "true") return null;
  const monthly = environment.KXRA_STRIPE_MONTHLY_PRICE_ID || "";
  const annual = environment.KXRA_STRIPE_ANNUAL_PRICE_ID || "";
  if (!priceId.test(monthly) || !priceId.test(annual) || monthly === annual)
    return null;
  return { monthly, annual };
}

export function foundingPriceAllowed(
  price: string | null | undefined,
  environment: Record<string, string | undefined> = process.env,
) {
  const prices = foundingCheckoutPrices(environment);
  return Boolean(
    prices && (price === prices.monthly || price === prices.annual),
  );
}

function offerCopy(interval: string) {
  if (interval === "YEAR")
    return "KXRA Founding for one organisation, billed yearly. Custom work is quoted separately.";
  return "KXRA Founding for one organisation, billed monthly. Custom work is quoted separately.";
}

// Customer organisation admins can read plan versions. price_references is
// platform-owner only, so the same Stripe price ID is matched on the version.
export const foundingPlanListSql = `select v.id::text as id, p.name, v.amount_minor::text as amount_minor,
            v.currency, v.billing_interval
       from kxra.plan_versions v
       join kxra.plans p on p.id = v.plan_id
      where p.plan_key = 'founding' and p.state = 'ACTIVE' and v.state = 'ACTIVE'
        and v.provider_price_reference = any($1::text[])
      order by v.version`;

export async function listFoundingPlanOffers(
  actor: Principal,
  environment: Record<string, string | undefined> = process.env,
) {
  const prices = foundingCheckoutPrices(environment);
  if (!prices) return [];
  const rows = await query<{
    id: string;
    name: string;
    amount_minor: string;
    currency: string;
    billing_interval: string;
  }>(actor, foundingPlanListSql, [[prices.monthly, prices.annual]]);
  return rows.map((row): FoundingPlanOffer => ({
    ...row,
    commercial_copy: offerCopy(row.billing_interval),
  }));
}
