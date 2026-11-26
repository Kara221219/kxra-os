import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import BillingActions from "../apps/os/components/BillingActions";
import {
  billingConnectedHref,
  foundingActiveLabel,
  foundingConnectedMessage,
  foundingSuccessNotice,
} from "../apps/os/lib/founding-billing-presentation";
import {
  foundingPurchaseReady,
  type FoundingCustomerGate,
} from "../apps/os/lib/founding-customer";

const plan = {
  id: "version",
  name: "KXRA Founding",
  amount_minor: "2900",
  currency: "GBP",
  billing_interval: "MONTH",
  commercial_copy: "One organisation.",
};

const ready: FoundingCustomerGate = {
  installed: true,
  businessName: "Acme Ltd",
  businessAddress: "1 High Street, London",
  businessCountry: "GB",
  termsRequired: true,
  termsAccepted: true,
};

function billing(props: Partial<Parameters<typeof BillingActions>[0]> = {}) {
  return renderToStaticMarkup(
    createElement(BillingActions, {
      enabled: true,
      customerReady: true,
      plans: [plan, { ...plan, id: "year", billing_interval: "YEAR" }],
      purchaseReady: true,
      subscription: null,
      connected: false,
      ...props,
    }),
  );
}

test("connecting test billing survives the reload on the return query", () => {
  assert.equal(
    billingConnectedHref("https://os.example/os/tools?billing=success"),
    "/os/tools?billing=connected",
  );
  assert.match(
    billing({ connected: true }),
    new RegExp(foundingConnectedMessage),
  );
  assert.doesNotMatch(
    billing({ connected: true, customerReady: false }),
    new RegExp(foundingConnectedMessage),
  );
  assert.doesNotMatch(
    fs.readFileSync("apps/os/components/BillingActions.tsx", "utf8"),
    /location\.reload\(/,
  );
});

test("an active founding subscription replaces plan selection", () => {
  const html = billing({
    subscription: {
      state: "ACTIVE",
      currentPeriodEnd: "2026-12-26T12:00:00.000Z",
    },
  });
  assert.match(html, /Founding plan · Active until 26 December 2026/);
  assert.match(html, /Manage billing/);
  assert.doesNotMatch(html, /Choose plan/);
  assert.equal(
    foundingActiveLabel("2026-07-01T23:30:00.000Z"),
    "Founding plan · Active until 2 July 2026",
  );
  assert.equal(foundingActiveLabel(null), "Founding plan · Active");
});

test("checkout return says confirmed only after the subscription is active", () => {
  assert.equal(foundingSuccessNotice(true), "Your subscription is confirmed.");
  assert.equal(
    foundingSuccessNotice(false),
    "Your subscription is pending until Stripe confirms it.",
  );
  const waiting = billing({ purchaseReady: false });
  assert.doesNotMatch(waiting, /Choose plan/);
  assert.match(waiting, /before choosing a plan/);
  assert.match(billing(), /Choose plan/);
});

test("vacuous legal satisfaction cannot buy a plan", () => {
  assert.equal(foundingPurchaseReady(ready), true);
  assert.equal(
    foundingPurchaseReady({
      ...ready,
      termsRequired: false,
      termsAccepted: true,
    }),
    false,
  );
  assert.equal(
    foundingPurchaseReady({ ...ready, termsAccepted: false }),
    false,
  );
  assert.equal(
    foundingPurchaseReady({ ...ready, businessAddress: null }),
    false,
  );
  assert.equal(foundingPurchaseReady({ ...ready, installed: false }), false);
  const route = fs.readFileSync("apps/os/app/api/[...path]/route.ts", "utf8");
  const checkout = route.indexOf(
    'p[1] === "checkout" && input.plan_version_id',
  );
  const session = route.indexOf("request_checkout_session", checkout);
  assert.ok(checkout > 0 && session > checkout);
  assert.match(route.slice(checkout, session), /foundingPurchaseReady/);
  const sql = fs.readFileSync(
    "scripts/staging-founding-customer-gate.sql",
    "utf8",
  );
  assert.match(sql, /c0470000-0000-4000-8000-000000000001/);
  assert.match(sql, /attach_founding_customer_terms\(o\)/);
  assert.match(sql, /attach_founding_customer_terms\(existing\.org_id\)/);
  assert.match(sql, /save_founding_business_details/);
  assert.match(sql, /not \(business_country=any/);
  assert.match(sql, /Do not apply this to production/);
  assert.doesNotMatch(sql, /business_country<>any/);
});
