export function foundingLiveBillingAllowed(
  environment: Record<string, string | undefined> = process.env,
) {
  return (
    environment.KXRA_ENVIRONMENT === "production" &&
    environment.KXRA_BILLING_ENABLED === "true" &&
    environment.VERCEL_ENV !== "preview" &&
    environment.VERCEL_ENV !== "staging"
  );
}

export function billingModeName(
  environment: Record<string, string | undefined> = process.env,
) {
  return foundingLiveBillingAllowed(environment) ? "live" : "test";
}

const liveKey = /^(?:sk|rk)_live_[A-Za-z0-9_]{20,}$/;
const testKey = /^(?:sk|rk)_test_[A-Za-z0-9_]{20,}$/;

/** Live keys are accepted only for production billing. Every other environment
 * stays on test keys, including staging and Vercel preview. */
export function assertStripeSecret(
  secret: string,
  environment: Record<string, string | undefined> = process.env,
) {
  const live = foundingLiveBillingAllowed(environment);
  if (live) {
    if (testKey.test(secret)) throw Error("STRIPE_TEST_KEY_PROHIBITED");
    if (!liveKey.test(secret)) throw Error("STRIPE_LIVE_KEY_UNAVAILABLE");
    return "live" as const;
  }
  if (liveKey.test(secret)) throw Error("STRIPE_LIVE_KEY_PROHIBITED");
  if (!testKey.test(secret)) throw Error("STRIPE_TEST_KEY_UNAVAILABLE");
  return "test" as const;
}

export function assertBillingLivemode(
  livemode: boolean,
  environment: Record<string, string | undefined> = process.env,
) {
  const live = foundingLiveBillingAllowed(environment);
  if (livemode && !live) throw Error("Live billing is prohibited");
  if (!livemode && live) throw Error("Test billing is prohibited");
  return live;
}
