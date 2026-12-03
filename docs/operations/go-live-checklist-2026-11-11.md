# Go-live checklist for Husain Kara

11 November 2026. Only you can complete these steps. Nothing here was marked done from this workspace. No live charge, refund or customer email was sent.

## Design

The site and the public app use the cream and stone reference: sage buttons, the headline “Your team. Amplified.”, and the existing team illustration. That reference replaces every earlier dark obsidian or champagne-gold plan. Do not commission a dark moving background. Higgsfield is not part of this release.

## How you open the owner admin

1. After this branch is the one Vercel is serving, open `https://app.kxra-group.com/login`.
2. Sign in with the owner email you created in Supabase Authentication.
3. Enter the code from your authenticator app. Admin refuses you if that second step is more than 15 minutes old.
4. Open `https://app.kxra-group.com/admin`.
5. If you are sent back to the authenticator page, complete it and return to `/admin`.

Do not run the production owner command until someone has checked, read-only, what the production database already contains. The old bootstrap command refuses a database that already has tables.

A local `npm run dev` practice sign-in is not your live owner account.

## What admin can and cannot do

It reads accounts, organisations, subscriptions already stored from Stripe, website enquiries, support requests and Decision Review requests. Suspending or reactivating an account asks you to confirm, then creates an approval. It does not charge a card or issue a refund. Those stay in the Stripe dashboard.

## Prices that checkout must use

The current checkout offer is KXRA Founding only: £29 a month or £290 a year for one organisation. No VAT. Team and Business are not checkout plans.
- Decision Review: £250. The customer requests it, pays, and tracks it. You scope it and deliver it.
- Business Improvement Sprint: £750.
- Implementation: quoted. There is no buy button.

Reasoning is in ADR 0057. Kylon starts at $50 a month and includes model credits. KXRA does not include those credits, so £29 is the founding software price.

## Accounts and keys you must set

Set these on the Vercel project for the private app (`kxra-os`), not in Git.

| What you want | What to set |
| --- | --- |
| Customers create their own account | `KXRA_HOSTED_SELF_SERVICE_ENABLED=true`, plus `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `DATABASE_URL` |
| Verification, invitation and password emails send | `KXRA_EMAIL_ENABLED=true`, `RESEND_API_KEY`, `KXRA_EMAIL_FROM` at `mail.kxra-group.com`, `KXRA_EMAIL_SECRET_KEY`, and on the email worker: `KXRA_EMAIL_WORKER_DATABASE_URL`, `KXRA_EMAIL_WORKER_ORIGIN`, `KXRA_EMAIL_WORKER_TRIGGER_SECRET`, `RESEND_WEBHOOK_SECRET` |
| Test cards only | Stripe test secret, test publishable key, test webhook secret, `KXRA_MODERN_BILLING_DISPATCH_ENABLED=true`, `KXRA_CHECKOUT_RESULT_ENABLED=true`, `KXRA_PORTAL_DELIVERY_ENABLED=true`. Leave every `KXRA_LIVE_*` flag off |
| Real founding charges | Follow the ordered steps below. `KXRA_ENVIRONMENT=production`, `KXRA_BILLING_ENABLED=true`, live `STRIPE_SECRET_KEY` (`sk_live_` or `rk_live_`), live webhook secret, live portal configuration, and the two live `price_` IDs. Do not set `KXRA_STAGING_CAPABILITY_PROFILE` |
| A maintenance message | `KXRA_MAINTENANCE_BANNER` |

Marketing needs `KXRA_MARKETING_ORIGIN`, `KXRA_PRIVATE_APP_URL`, `KXRA_PUBLIC_DATABASE_URL` and `KXRA_PUBLIC_INGRESS_SECRET`. It must not hold Stripe or Resend secrets.

## Still blocked without you

- This workspace cannot log in to GitHub or Vercel, so it cannot attach preview URLs or deploy `app.kxra-group.com`.
- The production database must be inspected read-only before any migration. Do not treat it as empty.
- Keep the existing email MX records when you set the web DNS.
- Homepage and Let’s connect messages record the real page. The database column cannot yet store `/` or `/lets-connect`. The exact lock, and the three files an owner review would have to approve together, are in `docs/operations/enquiry-source-path-lock.md`.

## Founding checkout, in this order

Do not run these against staging. Do not create keys in this repository. Do not print secret values into logs or Git.

1. Inspect the production database read-only. Do not assume it is empty.
2. Apply the production migration set with `npm run production:db:plan`, then the confirmed `apply`. That set is the 126-file application cohort plus `0127_founding_price_environment.sql`. It does not apply `supabase/migrations/0118_fixture_paired_agents.sql` or `0119_paired_transport_confinement.sql`. The decision is in `docs/operations/production-migration-set.md`.
3. Apply `scripts/production-founding-legal.sql`, then `scripts/production-founding-legal-v2.sql`. The second file installs the owner-approved terms version 2. Do not run either from CI or an agent.
4. Apply `scripts/production-founding-customer-gate.sql`.
5. Create the live £29 and £290 prices in Stripe live mode. Apply `scripts/production-founding-plan.sql` with those two price IDs as `monthly_price` and `annual_price`. The file stores them as `LIVE`.
6. Point the Stripe live webhook at `https://<production-origin>/api/webhooks/stripe` for the subscription events already used in staging.
7. Set the production environment below. Leave `KXRA_BILLING_ENABLED` false until steps 1–6 are done, then set it to `true`.

Production environment variables for the private app and billing worker:

- `KXRA_ENVIRONMENT=production`
- `KXRA_BILLING_ENABLED=true` only after the steps above
- `KXRA_ORIGIN` the https production origin
- `KXRA_STRIPE_MONTHLY_PRICE_ID` and `KXRA_STRIPE_ANNUAL_PRICE_ID` the two live price IDs
- `STRIPE_SECRET_KEY` an `sk_live_` or `rk_live_` key
- `STRIPE_WEBHOOK_SECRET` the live webhook secret
- `STRIPE_PORTAL_CONFIGURATION_ID` the live `bpc_` configuration
- `KXRA_BILLING_WORKER_DATABASE_URL` the restricted billing worker login
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `DATABASE_URL` for the production project

`KXRA_STAGING_CAPABILITY_PROFILE` is not required and must stay unset. A preview or staging deployment rejects live keys even if `KXRA_ENVIRONMENT` is copied as `production`.
