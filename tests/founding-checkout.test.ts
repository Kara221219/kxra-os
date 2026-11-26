import test from "node:test";
import assert from "node:assert/strict";
import {
  foundingCheckoutPrices,
  foundingPriceAllowed,
} from "../apps/os/lib/founding-plans";

const prices = {
  KXRA_BILLING_ENABLED: "true",
  KXRA_STRIPE_MONTHLY_PRICE_ID: "price_1ULYzlC84VkhhIRziFf99Grl",
  KXRA_STRIPE_ANNUAL_PRICE_ID: "price_1ULYyIC84VkhhIRza8JkYHz5",
};

test("founding checkout stays closed when billing is off or the profile is not billing", () => {
  assert.equal(foundingCheckoutPrices({}), null);
  assert.equal(
    foundingCheckoutPrices({ ...prices, KXRA_BILLING_ENABLED: "false" }),
    null,
  );
  assert.equal(
    foundingCheckoutPrices({
      ...prices,
      KXRA_STAGING_CAPABILITY_PROFILE: "transactional-email",
    }),
    null,
  );
});

test("production founding checkout does not require a staging capability profile", () => {
  assert.deepEqual(
    foundingCheckoutPrices({
      ...prices,
      KXRA_ENVIRONMENT: "production",
    }),
    {
      monthly: prices.KXRA_STRIPE_MONTHLY_PRICE_ID,
      annual: prices.KXRA_STRIPE_ANNUAL_PRICE_ID,
    },
  );
  assert.equal(
    foundingCheckoutPrices({
      ...prices,
      KXRA_ENVIRONMENT: "production",
      KXRA_STAGING_CAPABILITY_PROFILE: "transactional-email",
    })?.monthly,
    prices.KXRA_STRIPE_MONTHLY_PRICE_ID,
  );
});

test("founding checkout accepts only the two distinct configured test prices", () => {
  assert.deepEqual(foundingCheckoutPrices(prices), {
    monthly: prices.KXRA_STRIPE_MONTHLY_PRICE_ID,
    annual: prices.KXRA_STRIPE_ANNUAL_PRICE_ID,
  });
  assert.equal(
    foundingCheckoutPrices({
      ...prices,
      KXRA_STAGING_CAPABILITY_PROFILE: "subscription-billing",
    })?.monthly,
    prices.KXRA_STRIPE_MONTHLY_PRICE_ID,
  );
  assert.equal(
    foundingCheckoutPrices({
      ...prices,
      KXRA_STRIPE_ANNUAL_PRICE_ID: prices.KXRA_STRIPE_MONTHLY_PRICE_ID,
    }),
    null,
  );
  assert.equal(
    foundingCheckoutPrices({
      ...prices,
      KXRA_STRIPE_MONTHLY_PRICE_ID: "price_live_secret",
    }),
    null,
  );
  assert.equal(
    foundingPriceAllowed(prices.KXRA_STRIPE_MONTHLY_PRICE_ID, prices),
    true,
  );
  assert.equal(
    foundingPriceAllowed("price_1OtherPriceNotConfigured", prices),
    false,
  );
  assert.equal(
    foundingPriceAllowed(prices.KXRA_STRIPE_MONTHLY_PRICE_ID),
    false,
  );
});
