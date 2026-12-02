import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import { test } from "node:test";
import { normalizeStripeSubscriptionEvent } from "../packages/integrations/billing";
import {
  assertBillingLivemode,
  assertStripeSecret,
  billingModeName,
} from "../packages/integrations/stripe-mode";
import { productionMigrationManifest } from "../scripts/production-migration-set.mjs";

const suffix = crypto.randomBytes(16).toString("hex");
const liveKey = `sk_live_${suffix}`;
const testKey = `sk_test_${suffix}`;
const production = {
  KXRA_ENVIRONMENT: "production",
  KXRA_BILLING_ENABLED: "true",
};

test("live Stripe keys and livemode are rejected outside production", () => {
  for (const environment of [
    { KXRA_BILLING_ENABLED: "true" },
    { KXRA_ENVIRONMENT: "staging", KXRA_BILLING_ENABLED: "true" },
    {
      KXRA_ENVIRONMENT: "production",
      KXRA_BILLING_ENABLED: "true",
      VERCEL_ENV: "preview",
    },
    {
      KXRA_ENVIRONMENT: "production",
      KXRA_BILLING_ENABLED: "true",
      VERCEL_ENV: "staging",
    },
  ]) {
    assert.throws(
      () => assertStripeSecret(liveKey, environment),
      /STRIPE_LIVE_KEY_PROHIBITED/,
    );
    assert.equal(assertStripeSecret(testKey, environment), "test");
    assert.throws(
      () => assertBillingLivemode(true, environment),
      /Live billing is prohibited/,
    );
    assert.equal(billingModeName(environment), "test");
  }
});

test("a test key or test event is rejected in production when live billing is on", () => {
  assert.throws(
    () => assertStripeSecret(testKey, production),
    /STRIPE_TEST_KEY_PROHIBITED/,
  );
  assert.equal(assertStripeSecret(liveKey, production), "live");
  assert.throws(
    () => assertBillingLivemode(false, production),
    /Test billing is prohibited/,
  );
  assert.doesNotThrow(() => assertBillingLivemode(true, production));
  assert.equal(billingModeName(production), "live");
});

test("subscription normalisation keeps the event livemode with the environment", () => {
  const verified = {
    id: "evt_synthetic123",
    type: "customer.subscription.updated",
    created: 1_700_000_000,
    rawSha256: "a".repeat(64),
    payload: {
      id: "evt_synthetic123",
      object: "event",
      type: "customer.subscription.updated",
      created: 1_700_000_000,
      livemode: true,
      data: {
        object: {
          id: "sub_synthetic123",
          object: "subscription",
          customer: "cus_synthetic123",
          status: "canceled",
          cancel_at_period_end: false,
          items: {
            data: [
              {
                id: "si_synthetic123",
                quantity: 1,
                price: { id: "price_synthetic123" },
              },
            ],
          },
        },
      },
    },
  };
  assert.throws(
    () =>
      normalizeStripeSubscriptionEvent(verified, {
        KXRA_BILLING_ENABLED: "true",
      }),
    /BILLING_LIVE_EVENT_PROHIBITED/,
  );
  const live = normalizeStripeSubscriptionEvent(verified, production);
  assert.equal(live.livemode, true);
  assert.throws(
    () =>
      normalizeStripeSubscriptionEvent(
        { ...verified, payload: { ...verified.payload, livemode: false } },
        production,
      ),
    /BILLING_TEST_EVENT_PROHIBITED/,
  );
});

test("production migrations follow the application cohort and exclude fixture files", () => {
  const manifest = productionMigrationManifest(process.cwd());
  assert.equal(manifest.length, 127);
  assert.equal(manifest[117].name, "0118_ai_connection_admission.sql");
  assert.equal(manifest.at(-1)?.name, "0127_founding_price_environment.sql");
  assert.equal(
    manifest.some((item) =>
      [
        "0118_fixture_paired_agents.sql",
        "0119_paired_transport_confinement.sql",
      ].includes(item.name),
    ),
    false,
  );
  const priceMode = fs.readFileSync(
    "database/production/founding-price-environment-v1.sql",
    "utf8",
  );
  assert.match(priceMode, /price_environment/);
  assert.match(priceMode, /cs_live_/);
  assert.match(priceMode, /billing_mode', true\) = 'live'/);
  for (const file of [
    "scripts/production-founding-plan.sql",
    "scripts/production-founding-legal.sql",
    "scripts/production-founding-customer-gate.sql",
  ]) {
    const sql = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(sql, /sk_test_|sk_live_|rk_test_|rk_live_|price_1UL/);
    assert.match(sql, /Do not run this/);
  }
  assert.match(
    fs.readFileSync("scripts/production-founding-plan.sql", "utf8"),
    /'LIVE'/,
  );
});
