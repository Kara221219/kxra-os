# Stripe billing staging activation

This playbook activates test-mode hosted billing sessions and subscription reconciliation after core staging passes. It does not authorize live charges, production products or customer onboarding.

On 26 November 2026 the owner selected Option A: sell only KXRA Founding, at £29 a month (`price_1ULYzlC84VkhhIRziFf99Grl`, lookup `kxra_founding_monthly_gbp`) and £290 a year (`price_1ULYyIC84VkhhIRza8JkYHz5`, lookup `kxra_founding_annual_gbp`). Business Tools lists those two database plan versions when `KXRA_BILLING_ENABLED=true` and, if set, `KXRA_STAGING_CAPABILITY_PROFILE` is `subscription-billing` or `transactional-email-and-billing`. The price IDs must be `KXRA_STRIPE_MONTHLY_PRICE_ID` and `KXRA_STRIPE_ANNUAL_PRICE_ID`. Checkout returns to `/os/tools?billing=success` and does not grant access by itself. Production keeps billing disabled. The Starter, Team and Business catalogue is not the checkout offer.

1. Complete the owner-approved plan, price, feature limits, VAT/tax treatment, trial, cancellation, refund, failed-payment and grace policy. Keep unapproved plans inactive.
2. In Stripe test mode, create one **KXRA Founding** product with recurring GBP prices of £29 monthly and £290 yearly. Copy only the two `price_…` identifiers. Do not place the Stripe secret key in a browser variable.
3. Run `npm run staging:founding-plan:plan`, then the separately confirmed `apply` command, with the two price IDs supplied as `KXRA_STRIPE_MONTHLY_PRICE_ID` and `KXRA_STRIPE_ANNUAL_PRICE_ID`. The operator must verify the exact ADR 0046 limits and reject any existing mismatch before activation.
4. Configure a test Customer Portal policy that exposes only the owner-approved cancellation, payment-method and invoice functions. Record its `bpc_…` identifier as `STRIPE_PORTAL_CONFIGURATION_ID`.
5. Create a restricted database login that may assume only `kxra_billing_worker`. Use `staging:billing-role:plan`, the separately confirmed `apply`, and `verify`; the guarded operator creates `kxra_billing_runner` with no ownership, direct object grants, bypass, inheritance or administrative role membership.
6. Create a least-privilege Stripe restricted **test** key (`rk_test_…`) limited to Customer creation, Checkout Session creation and Billing Portal Session creation. Use a standard test secret (`sk_test_…`) only if Stripe cannot express those permissions with a restricted key. Store `KXRA_BILLING_WORKER_DATABASE_URL`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_SECRET_KEY` and Portal configuration only in the private OS server environment. Marketing must receive none.
7. Register `https://<private-staging-origin>/api/webhooks/stripe` for `customer.subscription.created`, `updated`, `deleted`, `paused` and `resumed` only, using the pinned API version in ADR 0030.
8. As the synthetic customer administrator, use **Connect secure test billing** once. Verify KXRA sends only the database-held organization name and non-authoritative intent correlation, records one `cus_…` mapping and reuses the same operation under concurrent/repeated requests. Never derive organization authority from Stripe metadata.
9. Keep `KXRA_BILLING_ENABLED=false` during core staging preflight. For the reviewed billing Preview, use capability profile `subscription-billing`; if invitation email is also required, use `transactional-email-and-billing`. The preflight then requires test-only Stripe credentials, the exact bounded billing login and billing enabled while every unrelated capability remains disabled.
10. Open Checkout and Portal from Business Tools. Verify the request contains no browser-selected customer, price, amount, organization or redirect authority; duplicate clicks reuse one intent; ordinary members and another tenant cannot bootstrap a customer or receive a session.
11. Complete one test Checkout and verify the return URL itself grants nothing. Exercise signed `trialing`, `active`, `past_due`, `paused`, `unpaid`, `incomplete`, `incomplete_expired` and `canceled` events. Verify only trialing/active grant exact plan features and every other state removes access on the next action.
12. Exercise exact replay, altered replay, out-of-order delivery, unknown customer, unknown/inactive price, wrong environment, multiple items, invalid signature, old timestamp and oversized bodies/responses. Repair an unknown test price, replay the exact event and verify deterministic recovery.
13. Inspect owner-visible customer/session intents, provider receipts and normalized subscription state. Confirm no raw webhook body, card/payment data, secret, authoritative organization ID in metadata or cross-tenant record is exposed.
14. Rotate the webhook secret using Stripe's documented overlap procedure and rerun signature/replay checks. Record redacted session/event IDs, states, commit, environment and reviewer in acceptance evidence.

Live mode, invoices/refunds, provider cancellation execution and accounting reconciliation remain disabled after this playbook. Accept them separately before any live-mode decision.

## Staging signup, not a production change

Self-service signup code is already present. Enabling it on staging is data and Auth configuration, not a new migration. Do not run this on production.

```sql
update kxra.hosted_self_service_config
set enabled = true,
    revision = revision + 1,
    auth_settings_review = 'Staging review 2026-11-26: email confirmation is required before a workspace is created.',
    updated_at = now()
where singleton;
```

`auth_settings_review` must be 10 to 200 characters. The application also needs `KXRA_HOSTED_SELF_SERVICE_ENABLED=true`, `KXRA_ENVIRONMENT=staging`, and the staging Supabase project URL. In the Supabase dashboard, require email confirmation, and point the Before User Created hook at `kxra_private.before_user_created_with_self_service`. That function still sends invitation signups through `kxra_private.before_user_created`.

## Customer terms and business details

Checkout does not treat an empty legal-requirement list as acceptance. A plan can be bought only after the organisation has an active mandatory approved terms requirement, that requirement is accepted, and the customer administrator has recorded a business name, address and country. The hosted review migration set is closed, so this is a staging function change rather than a new numbered migration. Do not apply it to production.

After `npm run staging:legal:apply`, apply `scripts/staging-founding-customer-gate.sql` on the staging database. It copies the approved KXRA Business Subscription Terms onto each self-service organisation, replaces hosted provisioning so later signups do the same, and adds `kxra.save_founding_business_details` plus `kxra.founding_customer_gate`. Onboarding step 2 and Business Tools collect the three business fields. Terms are accepted through the existing presentation and `kxra.record_legal_response` path. Until this SQL is applied, Choose plan stays closed.
