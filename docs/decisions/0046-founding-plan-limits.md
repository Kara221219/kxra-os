# ADR 0046 — Founding plan limits

Date: 1 October 2026, revised 2 December 2026  
Status: Accepted for the founding workspace offer

## Decision

KXRA's paid plan is **£29 per customer organisation per month** or **£290 per year**, in GBP, with no VAT added. Both intervals include the same workspace access:

- `workspace.access`
- `workspace.rooms`
- `workspace.agents`
- `workspace.files`

Each allowance is unlimited for the organisation and does not reset. The commercial summary is "KXRA group workspace". Ask KXRA, custom projects, generated media and integrations stay outside the subscription unless a separate order includes them.

Brand Studio and Video Studio are not part of the product. Their historical database rows are not dropped by this decision.

## Activation boundary

Staging apply of a new founding plan inserts these feature rows with no tool version. A database that already has the Brand Studio feature rows is left unchanged by that apply and is reported as `FOUNDING_PLAN_TAKEOVER_REJECTED`. `scripts/staging-founding-workspace-entitlements.sql` is the reviewed one-off update and is not run automatically.

Production uses the same feature keys with `LIVE` price references. Checkout stays closed until the owner enables production billing.
