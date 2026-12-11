## 3 November — dedicated custom-app restart/restore accepted

Closed the explicitly remaining graceful-restart and fresh-database restore gap for the five installed custom-app tables. Receipt `.runtime/cr-e82522/receipt.json` is PASS: exact data/catalog preservation, schema pins, immutable record history, publication/rollback state, idempotent interrupted-save recovery, tenant isolation and Chromium rendering after restart and restore. Source/target retained stopped; shared lease released. Final guard11/11 and existing custom-app aggregate16/16 pass. No canonical checks, application code or proposal SQL were changed. [Exact scope, evidence and portable integration handoff](custom-app-recovery-local-2026-11-03.md). Same-cluster fresh-database recovery is proved; crash, independent-cluster/role, hosted and combined-lane recovery remain separate gaps.

## 3 November — persistent local custom-app records

Added typed room-scoped customer records and a customer form UI on the isolated custom-app branch, continuing `3e14d4113a28ff560442b56fd279d7c5274dfe34`. Records pin immutable schema versions, append immutable revisions, use idempotent operation receipts, and preserve original data through publication/rollback. Preview data remains separate. SQL stays in an additive local proposal; release migration discovery, other worktrees and hosted capabilities remain unchanged. Final checks passed: 16/16 focused lifecycle/data/browser tests, 1,246/1,246 canonical service tests, root lint, OS build/budget (203,258/204,800), migrations/RLS and canonical restart/restore. Independent review has no remaining concrete high/medium findings. Shared native lease was respected. See [current scope and verification](custom-app-records-local-2026-11-03.md). This is functional local synthetic form/data behavior, not full app-builder or hosted parity.

## 3 November — isolated synthetic custom-app lifecycle

Implemented a constrained declarative form lifecycle on `codex/custom-app-local-lifecycle`, based exactly on `43e3906859b58e69370a1069a44e6dc1cefc6d03`. Room-scoped schema registration, isolated native-control previews, immutable PostgreSQL JSON artifacts/digests, local publication and revision-checked historical rollback work with synthetic fixtures. The fixture extension is unnumbered and local-only; no release migration, hosted enablement, external publishing, credentials or payments are changed. Independent security findings were fixed. Final verification passed: 8/8 isolated lifecycle/security tests, 1,244/1,244 canonical service tests, migrations/RLS, restart/restore, root lint, OS build and bundle budget (203,226/204,800 bytes). See [scope, operation, validation and remaining gaps](custom-app-local-lifecycle-2026-11-03.md). This is a usable local vertical slice, not Kylon parity or launch readiness.

## 31 October — unmatched-event quarantine and read-only operator handoff

Prepared a narrow correction for the legacy customer-only unmatched resolver. The unnumbered `supabase/proposals/billing-unmatched-quarantine.sql` refuses new customer assignment, confirms only an existing association supported by stored verified customer/subscription references, guards queue state changes and quarantines unproven legacy associations without deleting receipts or rewriting bindings/paid authority. Unresolved `HELD` rows remain non-claimable. Metadata and an operator-supplied customer ID are not ownership proof. No automatic Stripe/provider call or financial/policy change was added.

A separately default-off operator CLI reports finite scoped counts/age, not event/customer/account IDs or readiness. It uses the existing TLS genuine runner in `BEGIN READ ONLY`; a diagnostic-only immutable-scope-digest helper avoids the original attestation's FOR SHARE lock. Billing dispatch/refresh flags stay off. Nine new unit cases plus16 webhook cases pass25/25, root types/formatting and integration-patch checks pass, and the disabled CLI exits before profile/SQL/provider use. These synthetic client tests do NOT execute the new SQL.

Native verification is pending the explicitly release-owned window: apply the reviewed proposal as an allocated migration plus `integration/webhook-unmatched-quarantine-tests.patch`, then run the prepared `billing-webhook-reconciliation.db.test.ts`, adapted webhook suite and combined lifecycle in both modes. The patch is unapplied and `git apply --check` passes. No native fixture was started, no hosted/financial operation was attempted, and no security/tool denial was bypassed. This is prepared source, not a deployed fix or a new490-check receipt.

[Morning handoff](billing-morning-handoff-2026-10-31.md) distinguishes settled prices/seats/BYOK/business intent from unapproved age/grace/current-terms choices and exact activation dependencies. It corrects the coarse Stripe flag name to `charges_enabled`; actual charges/payout readiness remains UNOBSERVED. The24-hour age and7/30-day grace/recovery proposals remain unapproved. All default safeguards and the no-spending/no-paid-activation instruction persist. Further trustworthy unmatched association needs a separately reviewed proof path, not arbitrary customer IDs or automatic provider lookups. This lane is ready to hand off at the native/policy/hosted authorization gates.

## 30 October — overnight owner hold and non-blocking cancellation fix

Latest owner instruction cancels marketing/video/visual redesign and prohibits payments, purchases, credit spending and paid activation without explicit permission. The24-hour evidence age and current-workspace7/30-day grace/recovery proposals are NOT approved; recommendations are held for morning. Existing production proof expiry, zero-grace defaults, disabled flags and financial/provider settings remain unchanged. No new customer feature, native server start, hosted action, credential or financial operation was performed in this follow-up.

Fixed a concrete bounded-reader failure: error paths must request cancellation without awaiting an uncooperative underlying `cancel()` promise. All affected billing response/webhook readers now return their existing fail-closed result promptly, and the shadow deadline rejects0/negative/nonfinite/>45-second overrides. Adversarial tests cover hanging cancellation after429, size/chunk overflow and preflight rejection.289 focused billing checks pass, followed by a16-case webhook rerun including two new LIVE/sandbox unmatched-refund metadata-denial cases; these overlap and are not summed. Root types and OS production build pass. The new tests prove that a refund without reliable customer/subscription association does not guess identity from metadata; automatic canonical-resource resolution remains a separate pre-activation gate, not silently solved.

Earlier490-check fresh native-backed composition remains the receipt for the preceding candidate; it was not rerun or recounted for this TypeScript error-path follow-up. Both earlier owned clusters remain stopped and the native lease is released. Production migration/integration, authenticated provider delivery, current workspace terms/policy and actual account readiness remain release-owner gates. Source and recommendations are preserved for morning review.

## 30 October — implemented reduced-read shadow path; fresh490-check acceptance

The reduced-read candidate is implemented and native-tested, beyond the earlier reference model. Successful LIVE/sandbox paths measure7 physical GETs instead of20, using existing money validators plus one bounded per-attempt snapshot and immutable hash-verified historical consent. A separate default-off CLI, empty/private SQL config, RLS-protected consent/job/observation tables, coalesced durable inbox trigger, genuine-worker claim/current/finish CAS, seven-permit shared read reservations, four-starts/second local pacing and three-job cap are supplied. It cannot write paid authority, extend expiry, ACK the original queue or clear production reconciliation. Current proof TTL and all customer/provider settings remain unchanged. [Implementation, costs and owner decision](reduced-billing-shadow-acceptance-2026-10-30.md).

Fresh combined command `node scripts/billing-lifecycle-acceptance.mjs --synthetic --shadow` passed490 checks:464 services plus13 native cases per mode, with admission and the full unnumbered shadow SQL actually installed in each fixture. Both113-migration/RLS checks and owned stops passed. Receipt `/private/tmp/kxra-billing-acceptance-mKH4dh/receipt.json` records stopped servers, no provider acceptance and no activation authority; test-source SHA256 `7c9b92bd020fdbe9b732cf2d2e29476240d9367f873ce9ffd562db5edeec9a21`. Final serial lease released and IPC28→28; no unrelated IPC/service was changed. Earlier baseline475-check acceptance is retained separately. Root types, targeted63 checks, source secret scan and OS build/budget also pass; OS15 pages, largest204618/204800 bytes. Later root type results cover the new shadow files; no hosted build/latency/bill is thereby established.

Native assertions cover commit failure before webhook ACK, duplicate/reordered event replay, immutable consent, one claim across independent connections, foreign-token denial, admin suspension, superseding revisions, Retry-After/backoff, five-crash DEAD state, cross-mode/table privilege denial and exact preservation of production paid-proof fields. Unit tests explicitly demonstrate the remaining missed-provider-change risk of a single observation. Synthetic fixture issues and an owned client cleanup hang were corrected before the fresh combined pass; the one identified hung test child was stopped and its wrapper cleaned its server. A retry harness reused one diagnostic filename; that overwritten raw failure is only retained in the tool transcript, not misrepresented as a preserved original log. Source full-run failure receipts remain intact.

For16 workspaces, proposed15m/1h/6h/24h ages imply322560/80640/13440/3360 periodic GETs per30 days at the measured7-read path. These ages are NOT activated. Review a24-hour maximum only for routine already-paid work if the owner accepts up to one day of missed-event exposure; new purchases/seats and designated consequential actions need stricter current verification. Known event and local suspension checks are distinct from missed-event exposure. Hosted dispatch/result reauthorization, exact maximum running-work duration, current terms/grace, migration allocation, provider sandbox acceptance and actual account traffic/budget remain integration gates. No exceptional allocation purchase or always-on daemon is recommended merely to preserve the old loop.

## 30 October — serial native acceptance passed; reader and claim-delay corrections

Coordinated serial acceptance passed475 checks:451 service checks,12 LIVE native cases and12 STAGING_SANDBOX native cases, with the pinned admission proposal actually installed in both generated fixtures. Both113-migration/RLS checks passed. Receipt `/private/tmp/kxra-billing-acceptance-QOsh6S/receipt.json` records `fixture_servers_stopped:true`; shared-memory count returned27→27 and `/tmp/kxra-native-serial.lock` was released. No unrelated service/IPC was touched. Earlier failure receipts are retained: the CJS setup script, extra synthetic policy SQL value and second legal-document version conflict were corrected before this clean pass. These are local synthetic results, not provider/hosted acceptance.

Bounded billing readers now copy into a fixed-capacity buffer, retain no input views/per-chunk arrays and reject more than4096 chunks (plus the existing64-empty bound). Adversarial one-byte floods, oversized backing-buffer views and signed-byte preservation are covered. Capacity now includes first durable-claim fanout delay; unknown delay consumes55seconds. Scheduler configuration requires an explicit maximum claim delay, and an overrun pauses new fanout while existing work drains. Exact-boundary and delayed-first-claim tests pass. The default-off example's1second claim bound is an assumption needing measurement, not guaranteed database latency.

## 30 October — admission fixture adaptation and lower-read design review

All seven identified native billing suites now seed legitimate synthetic terms/paid policy/business evidence before CHECKOUT insertion, including historical rows and the second Team tenant. Ledger/concurrency fixtures receive explicit shared canonical synthetic policy setup. Existing policy-unavailable negatives remain via savepoints; an own-admin request without review is denied before setup. The lifecycle command now includes ledger and checkout-presentation suites. These are source adaptations requiring admission's separately owned migration; no default-allow, migration numbering or trigger bypass was added. Native composition remains pending the release-coordinated shared-memory window, and no cluster restart was attempted.

The [architecture review](billing-refresh-architecture-review-2026-10-30.md) supersedes any recommendation to buy an always-on host or obtain excessive reads just to preserve the current loop. It maps all20 GETs, distinguishes actual scope/payment/consent/revocation invariants from inherited120/300-second financial age, proposes durable event-led/coalesced reconciliation and quantifies1h/6h/24h stale-access/read trade-offs. Four/eight-GET graph targets are unimplemented and explicitly labelled. A test-only, non-authoritative reference model exercises deadline, replay, crash, cross-tenant, concurrent revocation, failed-read, persistence-before-ack and cache-revision semantics;11 focused checks plus root types pass. Production expiry, SQL, transport, entitlements and provider settings are unchanged. The owner decision is an explicit maximum financial-age threat model, not approval of millions of GETs.

## 30 October — admission composition checkpoint

Static review of admission tip `2efac7c8d8d6df32c36aac4596ae899fc523036c` confirms existing billing RPC signatures survive via wrappers; scheduler transports need no replacement. Preserve the wrappers and insertion/claim trigger during release integration. A guarded synthetic review fixture helper now requires the installed admission schema, exact canonical approved synthetic terms/paid policy, generated private local socket and original fixture administrator. It binds four evidence classes to the tenant/customer/scope/mapping/terms/tax tuple; it is test infrastructure, never real clearance. Offline validation and root types pass; native helper execution remains unverified.

Seven existing billing DB suites need setup ordering adaptations before they can pass with the admission trigger installed. These adaptations are **not complete**; see [exact composition map](checkout-admission-interface-2026-10-30.md). No new migration number, Auth edit, provider call, shared UI patch or hosted setting was introduced. No further PostgreSQL start was attempted while release coordinates exhausted shared-memory capacity. The complete two-mode lifecycle and new budget migration native tests remain pending, not denied and not passed.

## 30 October — owner-confirmed BYOK disclosure and secret boundary

The separate follow-up carries the owner's customer-owned/provider-paid direction into plan selection and real connection setup, with a required authorised-account/cost acknowledgement. Existing encrypted per-tenant/connection keys remain the sole model credential source; no platform fallback or new provider credential is introduced. Exact key echoes are rejected and unknown raw provider/decryption/schema errors become finite safe errors. Telemetry categorical values are closed, rejecting unknown-format keys in otherwise allowed fields. Nine focused checks, root types and OS production build pass; largest OS bundle204618/204800 bytes. Moving public disclosure text to server props repaired the initial93-byte budget excess without relaxing the limit. No shipping grace policy changes or current terms publication occurred. Worldwide admission is separately owned and not implicitly cleared by BYOK; native/browser acceptance remains blocked on the existing fixture resource gate. See [BYOK follow-up](byok-billing-disclosure-2026-10-30.md).

## 30 October — bounded billing scheduler/lifecycle follow-up (native gate pending)

Following `d2ee06b`, the local candidate adds a default-off bounded persistent scheduler: one idle probe/tick, canonical-claim fanout up to16, paced GET-only provider reads, run/invocation/read ceilings,120-second failure pause and55-second job drain. Each job retains the original scope/TLS/genuine-role/payment/consent/CAS checks and short proof expiry. Corrected capacity accounting charges a full receipt duration for every queued wave. Migration0113 prepares private default-empty budget/day counters and one bounded worker RPC;32-permit reservations expire and stay charged after crash, with conservative31-day rolling totals across month/reset boundaries. No budget/credential/provider configuration is seeded or enabled.

The strict proof path measures20 GETs/successful refresh. Even one workspace at the maximum300-second proof TTL needs at least172,780 reads/30 days; the standard Stripe minimum allocation is10,000, while the actual account exception remains unverified. The read-only plan command rejects the standard-allocation example despite timing headroom. It does not solve this provider constraint by weakening freshness. The owner packet includes exact host/capacity/read-allocation/cost decisions and no blanket global-readiness claim.

Scheduler/billing focus318/318 and latest19 scheduler/policy follow-up checks pass, as do root types, OS production build, dependency policy and source secret checks. The new full local lifecycle command is implemented, but its fresh native startup FAILED before migrations because all32 macOS shared-memory IDs were occupied (`shmget` ENOSPC for56 bytes). Owned cleanup passed; both earlier owned clusters remain stopped. The local Docker engine is unavailable. New0113 native concurrency/RLS/month-boundary proof and the combined lifecycle receipt remain pending; no native pass for0113 or full aggregate/hosted acceptance is claimed.

Grace applicability is unresolved. QA recovered exact founding wording: seven-day grace and recovery at most30 days from the first failed payment, not37 days. A test-side review model and exact SQL/access integration proposal preserve immutable first-failure deadlines without altering shipping zero-grace authorization. BYOK/customer-paid provider accounts and worldwide business intent are now owner-resolved, subject to actual legal/payment/provider/tax restrictions. Separate admission owns its eligibility gate; the billing checkout interface is documented and not yet wired. No Auth/recovery edits, push/deploy, account mutation, real charge or customer/Support message occurred.

## 30 October — billing customer acceptance (isolated local candidate)

Based on `b4ea429bc30864f93b17e88bb17104b2b727d188`, this candidate bounds synchronous empty-chunk floods before modern live/sandbox webhook HMAC/database work, with exact-byte success and both-mode rejection tests. Missing modern environment example names are now default-off/empty. A pure non-secret capacity planner exposes the one-subject/55-second HTTP receipt budget against migration0110's60-second due-discovery window and30-second cooldown; it cannot schedule, enable billing or claim hosted acceptance.

All424 focused checks pass:289 billing service,112 signup/admission/portal/scope,9 native LIVE,9 native STAGING_SANDBOX and5 capacity checks, zero skips. Native modes used separate fresh PG17 Unix-socket clusters; both stopped. Root typecheck, changed-file formatting, OS production build, locked dependency policy, disabled public snapshot and913-file secret scan pass. The initial signup database batch lacked fixture context and correctly failed closed; its complete fixture rerun passed. No Auth/recovery edits, shared-checkout changes, provider calls, credentials, public push/deploy, alias/settings changes, emails or real charges.

[Billing launch acceptance](billing-launch-acceptance-2026-10-30.md) records the approved £29/£79/£199 workspace prices,1/5/15 seats and no-added-VAT instruction; exact configuration inventory; synthetic/hosted acceptance split; owner terms and worker-budget decisions; and protection/scheduler/provider gates. Deployed key mode remains uninspected. Checkout remains disabled and paying-customer readiness is not established. Release owner must integrate the exact local commit, run aggregate CI/CodeQL and prove provider sandbox lifecycle, webhook reachability and timely continuous proof refresh before any activation.

## 30 October — existing hosted room operations candidate (local only)

An isolated candidate on `d2ee06b` adds a default-off bounded hosted wakeup, target-bound expiring execution grants, authenticated stop controls independent of admissions, and an executable fresh-fixture suite. It reuses the existing requester/tenant/room claims, leases, pinned inputs, retry limits, cancellation and uncertain-outcome semantics; it does not create a new agent product. Billing refresh scheduling is untouched.

The combined local suite passed 20/20, the final native refinement passed 4/4, and the OS build passed. The additive SQL remains a review proposal outside the frozen 112-migration sequence. No hosted schema, role, credential, trigger, scheduler, provider or deployment was created or changed. Shared `team-workspace.ts` and DB transaction changes require integration review; genuine protected delivery, provider acceptance, monitoring and independent QA/security remain launch gates. See [the candidate and approval inventory](hosted-room-operations-candidate-2026-10-30.md).

## 29 October — private recovery-confirmation diagnostics (local only)

Source base is exact deployed `09c2f14abba1a3b5e1de06eb1acd4c4ad72adc2d`. The isolated candidate adds one finite private confirmation-result event: fixed stage/reason/provider category, bounded numeric status, and credential state (`NOT_ATTEMPTED`, `ATTEMPTED_UNCONFIRMED`, or `PROVIDER_CONFIRMED_CHANGED`). No request/response bodies, identities, URLs, password/token/secret values, digests, arbitrary provider text or stack traces are emitted. Logger throws, rejected promises and hostile thenables are contained. Public statuses/bodies, existing guards, provider/database call order and local fixture behavior are preserved. Request-email logging and normal-login behavior are unchanged.

Actual baseline and candidate handlers execute with identical synthetic dependencies in differential tests. They cover guards, all four reauthentication/MFA-related mocked 401 codes at verification/claims/session/update stages, eligibility, update rejection/transport/identity ambiguity, post-update audit/sign-out errors, local fixture paths, default logging, planted-secret exclusion and writer failure isolation. The affected recovery/Auth transport/MFA tests pass **89/89**, with zero skips/failures; full root typechecking and formatting pass. The OS production build passes under a network-denied macOS profile with writes confined to this checkout and temporary directories. OS bundle budget passes: 15 pages, largest 204074 gzip bytes of 204800; the existing 21 fixture markers have zero hits across 297 OS artifact files. Source publication/secret scan passes 910 candidates. These are focused local results, not the complete database/browser/three-app CI suite or hosted acceptance. The initial two synthetic failures and nested-sandbox startup failure were retained outside source; the corrected harness and supported restricted build completed.

A definite existing behavior defect was exposed: after successful `PASSWORD_CHANGED` audit write, `auditRecorded` is never set true. Existing profiled users therefore receive `Password changed; sign-in is required` even when update/audit/sign-out succeed. This diagnostic slice deliberately preserves that public behavior and records `AUDIT_RESULT_UNACKNOWLEDGED`, distinct from a failed audit write. A separate repair should set the acknowledgement after successful write and verify both success/failure paths, but is not included here. This defect does not establish the cause of the owner's different `Reset unavailable` report.

The approved metadata aggregate had nine Auth events, all operation `OTHER`; one 401 matched the combined reauthentication/MFA category. It cannot be tied to a specific handler stage, identity or password-update outcome. The normal-login message also remains ambiguous: production `credentials` maps provider `invalid_credentials` or `user_not_found` to the same text. It does not establish account absence or unchanged password. No live retry, identity lookup, reset email, additional hosted query, MFA/reauthentication weakening or settings change occurred. The independent source review found no must-fix; hosted log transport/retention remains unverified.

Next gate: review exact local commit for one public CI-only fast-forward on `codex/release-e37ce73-ci` (normal ancestry/holds checks; no phase/production ref move). Complete exact-source CI/CodeQL and actual-alert review before preparing a fresh unique-ID protected prebuilt staging artifact. A later upload/branch-binding/alias gate must disclose existing credential bindings and fresh framework material, keep all feature flags/protections/holds intact and retain current deployment for rollback. Only after that separate approval and deployment verification should a specifically authorized owner-private recovery attempt be observed through finite diagnostic output. No blanket hosted/provider/credential permission is implied. A normal login attempted privately by the owner was reported rejected; this does not prove the prior reset failed or succeeded.

## 25 October — separate marketing journey and route inventory (local proposal)

Base `310886b267afb1b9f769c13f058a429a779e3562` remote CI 40204222793 retains its failure: the mobile reference-baseline case exceeded 30 seconds. All 44 fixed phase begin/pass records were emitted, including the final page-error assertion at 31,984ms. Ten catalogue full-page navigations accounted for 20,799ms; screenshot 5,150ms; integrations 3,935ms. This establishes recorded cumulative duration, not a proven product/control defect or memory-exhaustion cause.

The proposal separates the UI/sample/responsive/screenshot/integration journey from the independent ten-route HTTP200 inventory. Every original assertion, default full-load navigation and route order remains. Both cases check page errors; the catalogue starts at 1440×950 (the original responsive loop's final size), retaining each project's inherited desktop/mobile device semantics. No runtime, migration, workflow, retry or timeout configuration changes.

**The allowed aggregate time grows from 30 to 60 seconds per viewport:** each of two independent cases retains 30 seconds. The fresh catalogue context resets prior navigation/history, cookies, storage and browser-context cache; it no longer verifies navigation immediately after the same page's mutated sample/integration journey. That state continuity was not asserted explicitly before, but the split changes the coverage boundary and must be disclosed. No application repair, remote success, hosted acceptance or production readiness is claimed. Local test/review receipts live outside the source under the sibling checkout's `diagnosis/` directory; exact results remain separate from the frozen failed base.

## 23 October — remote browser result and case proposal contract

Approved candidate `2aca673ed2ddab914ab30e0e8e3d8d82f025c46e` was published normally to the public CI branch. CI 40038820358 failed: all 341 services and 98-migration/206-table checks passed; private browsers 91 passed, one mobile recruiting failure, six existing skips. All repaired desktop/mobile workspace and knowledge cases passed. Later gates and both dependency audits were skipped. CodeQL 40038820457 passed with no new alerts; 21 older alerts remain open and 24–28 remain fixed, none dismissed. Three staging build records were cancelled under the preserved exit0 holds. No phase/production ref, hosted schema, deployment or checkout changes occurred.

The remaining failure was the initial proposed recruiting review card absent within the original five-second assertion. No trace artifacts were uploaded by that workflow, so the exact remote application/environment cause is not established. The test did not observe proposal completion before asserting committed UI. A separate local test-only repair now requires 201 and a returned action ID within a five-second response budget, then retains the original five-second UI assertion. This adds a separate request phase and therefore increases the possible aggregate wait; no existing UI assertion, case 90-second budget, retry, approval/execution/reload or tenant/security assertion is removed or relaxed. The first recruiting proposal is held deterministically to verify Working state and absence of a review before request delivery, then released. No sleep, retry or simulated external success is added.

Focused acceptance passes all six remodeling/recruiting/travel desktop/mobile cases in 56.1 seconds, with type/format checks; owned servers and PostgreSQL stopped. Published 2aca673 remains clean and immutable in its checkout. This is focused local contract/synchronization evidence, not a confirmed application defect fix, full CI pass or remote acceptance. Any different public revision requires exact review. Logs/receipts are under task release-artifacts/ci-publication-e37ce73: browser-repair-failed-ci.log, browser-repair-ci-terminal-receipt.json and case-proposal-focused.log. No new application, SQL, dependency, provider, credential or live billing change is included.

## 23 October — browser acceptance repair (local, unpublished)

Remote dependency candidate `f673fd6` CI40027397145 remains a retained failure: two workspace whole-test 30-second timeouts and the knowledge detach empty-list assertion at five seconds. The workflow uploaded no failure traces, so the exact remote application/environment cause is unconfirmed. Unchanged-source local diagnostic passed six cases; a local pass is not evidence that remote CI is resolved.

The confirmed test-design gap is that a click does not acknowledge a committed detach. The test now deterministically holds the actual POST, verifies Working state plus file access while pending, releases it, requires 201, and retains the original five-second empty-list and 404 checks. The long workspace script is divided into three independent journeys with unique records and verified-API setup for unrelated prerequisites. Every original assertion remains, with two additional workspace and four knowledge assertions. Each journey keeps 30 seconds: this explicitly increases the possible aggregate budget across the three independent journeys. History/knowledge 120-second, assertion five-second, zero retries, workflow 35-minute and performance limits are unchanged. No application/SQL/dependency change is added beyond billing base `c076404`.

Focused 10-case acceptance passed. The full local invocation passed 341 service checks, 98-migration/206-table RLS checks, 92 private browsers/six existing skips, 61 development public browsers/one existing skip and restart. It then failed because PATH selected pg_dump 14 against the isolated PG 17 server. That failure and its artifacts remain retained. A segmented continuation with PG 17 selected only for its subprocess passed the same fixture's empty-target restore (206 tables, 10,484 synthetic rows, 75 objects), all three builds, 93-route CSP/SRI, size/artifact/733-file secret checks, 61 production public browsers/one existing skip and unchanged Lighthouse budgets (mobile 0.98 / accessibility 1.00 / LCP 2405ms; desktop 1.00 / 1.00 / LCP 429ms). Both fresh dependency audits report zero vulnerabilities. This is segmented local acceptance, not a green single CI invocation or new remote run. All owned servers/PG stopped; generated configs restored only within this disposable checkout.

Evidence is under task `release-artifacts/ci-publication-e37ce73`: `browser-acceptance-full-ci.log` (retained failure), `browser-acceptance-continuation.log`, `browser-acceptance-focused.log`, `browser-assertion-coverage.md` and the final review receipt. No public push, hosted mutation, deployment, provider call, credential creation, checkout activation or staging-hold change occurred. Original checkout's generated tsconfig edit and clean unpublished billing commit remain preserved. Publishing a new exact revision requires review; real provider and hosted migration gates remain separate.

## 23 October — approved catalogue sandbox adapter (local only)

Independent of dependency-only release `f673fd6`. New migration `0098_approved_catalogue_sandbox_billing.sql` contains an **empty**, RLS-protected, operator-reviewed sandbox price mapping; it creates no Stripe resources, credentials, enabled configuration, charges or legacy plan conversions. First 97 migrations remain unchanged. Expected local inventory is 98 migrations, 206 protected tables, 201 exposed KXRA functions; staging operator guards retain exact clean phase/pushed-HEAD requirements.

The version2 adapter derives £29/1, £79/5 and £199/15 from the approved catalogue, validates test-mode objects/account/price/product/currency/monthly interval, and binds immutable mapping revisions to authenticated fresh-MFA requests. PostgreSQL rechecks mappings, seats and signed-event provenance, and denies access on conflicting or mismatched bound subscriptions. Existing legacy bindings retain their contract; new legacy assignments are closed. A checkout/return never grants access. Sandbox UI recovers the recorded request/plan without adding a setup offer. Live checkout remains disabled.

Focused local contract/DB/HTTP acceptance: 28 passed. The initial HTTP test selected no organisation in a multi-tenant fixture and correctly received428; fixture context selection was corrected without weakening authorization. Failure evidence is retained outside source, including the four schema-inventory assertions and the desktop/mobile self-service regression caught and repaired before publication. The self-service unpaid-workspace fence is explicitly preserved and tested. Full local regression passed 341 service tests, 17 selected desktop/mobile browser journeys with three intentional skips, all three production builds, CSP/SRI, build budgets and artifact/secret checks. The final narrow orphaned-legacy replay guard was then rechecked with all 341 service tests and migration/RLS verification on another fresh database. Browser/build results precede only that guard; no browser/runtime TypeScript changed afterward. This is not hosted or genuine Stripe acceptance.

Before real sandbox configuration: independently verify account/sandbox and test price IDs, separately approve narrowly scoped test credentials and webhook destination/events, and settle the relevant terms. Do not infer test/live mode from ID prefixes or reuse the recorded catalogue IDs without mode verification. No hosted migration, publishing, deployment, persistent credentials, email or payment activation is authorized by this local slice.

# KXRA OS implementation progress

> Latest local update: 16 October 2026 — team-and-agent workspace rebuild. See the final checkpoint, [ADR 0056](../decisions/0056-team-and-agent-workspace.md) and [completion matrix](../workspace/completion-matrix.md). Earlier dated entries are historical, not current launch claims.

Updated: 6 October 2026. Status: **The production database foundation and three same-commit Vercel services are deployed behind Vercel Authentication. Production owner enrollment, custom-domain cutover, public acceptance, live commerce and customer onboarding remain closed. The phase branch has not been merged to `main`.**

## Production deployment and owner-gate checkpoint — 6 October 2026

- Supabase Production `lhbgeucifxxcdoyrnesf` now has the verified 82-migration KXRA schema, 174 RLS-protected tables, canonical twelve-project/register state, approved customer documents and four separate least-privilege runtime logins. SSL enforcement and production Auth redirect restrictions are enabled.
- Exact commit `bd7268fe2d60c6d76cbee7708a3fe97ea74c52e8` passed GitHub CI `37392427505` and CodeQL `37392427696`. Same-commit production deployments for OS, marketing and email worker are `READY` behind Vercel Authentication. No KXRA custom domain is attached and no customer traffic is enabled.
- A hosted marketing build initially failed because query-decorated asset URLs did not resolve to the immutable SRI manifest. The build now normalizes static asset paths. Vercel's production toolbar was also disabled because its post-build injection changed the Webpack runtime after SRI generation. The final marketing deployment has seven of seven exact script-integrity hashes, correct CSP/security headers and the expected production-origin guard.
- Anonymous OS, crafted-project, direct-context, disabled Stripe-webhook and unsigned email-worker probes fail closed. Marketing home, pricing, legal documents and origin/schema rejection paths behave as designed. A valid public enquiry remains intentionally untested because Vercel Authentication blocks all public traffic until cutover.
- Added a production-only owner operator with plan/apply/verify modes, exact production-project and source-commit binding, clean/pushed-branch guard, confirmed Supabase Auth identity requirement, singleton-owner takeover rejection, separate production audit labels and mandatory verified MFA for final success. Shared owner persistence remains database-tested for both staging and production labels.
- Production Auth currently has no users. The next account action is the intended owner invitation, followed by guarded identity preparation, owner sign-in, MFA enrollment and final operator verification. This must precede customer invitations and public application access.
- Billing, email delivery, AI, WhatsApp, Storage and telemetry remain disabled. Existing Stripe objects are test-mode only; the billing implementation still rejects live mode. KXRA is therefore not yet charging customers and must not be represented as customer-live.

## Production infrastructure reservation

- After reviewing the expected costs, the owner explicitly approved Supabase's approximately $10 monthly charge for a second active Micro project. Supabase created **KXRA Production** as project `lhbgeucifxxcdoyrnesf` in `eu-west-2` and reports it healthy.
- Data API is enabled. Automatic exposure of new tables is disabled, and automatic RLS is enabled for new public tables.
- Project creation did not copy staging. Production currently has no KXRA migration ledger, schema, runtime roles, owner membership, canonical seeds, legal/customer records, plans, provider credentials or application traffic.
- ADR 0051 and the production bootstrap playbook fix the environment boundary and launch order. Existing staging operators remain prohibited from targeting Production.
- The owner completed Vercel billing setup and activated Pro. Dashboard evidence reports an active 5 October–5 November billing period, $20 monthly included usage credit, zero infrastructure usage and a $20 upcoming invoice. ADR 0052 records the production boundary and cost controls; activation did not deploy Production or authorize customer traffic.
- The owner-approved Vercel spend-management budget is now $50 with alerts at 50%, 75% and 100%; pausing and the webhook remain off. Observability Plus was disabled before paid renewal. Other paid add-ons, AI Gateway auto-reload and Vercel Agent usage billing remain off. The upcoming invoice remains $20.
- Current expected fixed platform cost is approximately $55 monthly before tax and overages: $35 Supabase for Pro plus two active Micro projects after the included compute credit, and $20 Vercel Pro. This estimate excludes optional and usage-based services.
- Supabase's 5 October changelog was reviewed. KXRA does not use the deprecated `@supabase/server` framework adapters. The new project's disabled automatic table exposure matches the announced Data API default change. The PostgreSQL 15.19/17.11 extension/index warning must be checked against the production extension inventory before initialization.
- Added a production-only database migration operator and negative guard tests. It is fixed to project `lhbgeucifxxcdoyrnesf`, requires a clean pushed exact source commit and verified TLS, inspects the empty target and extension inventory during `plan`, and refuses `apply` without an exact project-and-commit confirmation. No credential was supplied and the operator has not connected to or modified Production. The complete clean hermetic contract passed 244/244 service and security tests, 82 migrations, 174 protected tables, 43 applicable private browser journeys with five intentional skips, both 18-journey public runs, restart persistence, a 3,037-row/15-object empty-target restore, all three optimized builds, CSP/SRI and build budgets, a 483-file publication/secret scan, and Lighthouse 1.00 performance/accessibility budgets. Two final TLS cases expand the suite to 246 tests; implementation commit `35cf94fe1af2435998b40bb2626e4b6c08fd2038` passes full GitHub CI run `37376403077` and SHA-matched CodeQL run `37376403228`.

## Hosted release candidate and governed human reviews

- Applied migration `0082_release_finalization_evidence.sql` to authorized Supabase staging and ledgered it at SHA-256 `057a0c58c736cf76acd04bf4ca464cb26cd4926b970fe9113a2dfdcb45b93b0d` against commit `8f23b12da10ea5b74507ce5882a162fed6d76c23`. The atomic finalization bound the two owner attestations and hosted recovery evidence to the exact `founding-private-launch-v1` candidate and changed only that manifest from `BLOCKED` to evidence-only `READY`.
- Supabase Pro is active for the staging organisation at the owner-approved base price of $25 per month. The provider Backups surface identifies the organisation as Pro and exposes six completed physical daily backups from 28 September through 3 October 2026; the newest is `03 Oct 2026 06:38:46 (+0000)`. This establishes hosted backup availability, but not restoration success.
- Supabase completed the isolated `Restore to new project` rehearsal against the 3 October backup at 18:42:32 UTC. The separate `eu-west-2` recovery project contains 80 migrations through 0080, 172 RLS-protected KXRA tables, 12 project records and the blocked `founding-private-launch-v1` manifest. The expected absence of migration 0081 proves the selected backup's point-in-time boundary. The source staging database was not overwritten. Storage objects/settings, Edge Functions, Auth settings/API keys, database extensions/settings and replicas remain separate recovery concerns.
- Added hash-bound hosted recovery evidence, ADR 0050, migration 0082's immutable finalization record and a clean/pushed-branch staging finalization operator. Hosted verification returns 82 migrations, latest migration 0082, 174 KXRA tables, 174 RLS-protected tables, one finalization, recovery digest `5d093c3bde37b164084de31f30657ec327cfb61347dd722bec3de4e34bcc290c`, `ready=true` and an empty blocker array. Owner Admin independently presents `READY` and 174/174 RLS tables. Its signed-review cards now describe the completed evidence binding instead of retaining the pre-finalization waiting message. The operator cannot deploy, publish, enable live billing, grant access or merge `main`.
- Added immutable owner accessibility and security attestations in migration `0081_release_review_attestations.sql`. Both the application and database require recent owner MFA; the database derives identity from the authenticated session and rejects partners, direct inserts, AAL1, incomplete checklists, changed candidates and replay.
- Each review binds the exact base-candidate SHA-256 and versioned review-packet SHA-256. Recording a review cannot change release state, deploy, publish, enable live billing, grant access or merge `main`.
- The current complete hermetic contract passes 241/241 database/domain/HTTP/security tests, 82 migrations, 174 protected tables, 148 exposed `kxra` functions, 43 applicable private browser journeys with five intentional skips, both 18-journey public runs in development and optimized-production modes, restart persistence, a 3,037-row/15-object empty-target restore, all three optimized builds, 64 exact CSP hashes, 101 SRI references, a 476-file publication/secret scan, and Lighthouse 1.00 performance/accessibility on both measured routes.
- Migration 0081 is applied to authorized Supabase staging and independently ledger-verified at SHA-256 `e919efce4f033c2f5b36eeee4670056f70d65196f3a78847c7313b90c46a446a` against commit `d388964ec674364cf671fdffe25ff4f851a2ea2d`. Husain Kara recorded the accessibility review at 10:05:50 and security review at 10:07:44 on 3 October 2026 after a fresh AAL2 challenge. Commit `8f23b12da10ea5b74507ce5882a162fed6d76c23` passed GitHub full CI run `37148158100` and CodeQL run `37148158092`; migration 0082 and the guarded hosted finalization are now applied and independently verified.
- Commit `f5db9b66f0f9fdfc01908b421878b3c8210f6679` records the hosted finalization and corrects the stale Admin review wording. GitHub full CI run `37156264236` and CodeQL run `37156264228` both pass. After explicit owner confirmation, temporary recovery project `sslsbcilxcbrbglenygg` was permanently deleted; the Supabase organisation project list now contains only KXRA Staging.
- Owner Admin now derives its backup control from the immutable finalization row instead of presenting a hard-coded missing-evidence warning. A finalized ready candidate displays the finalization time, a bounded recovery-evidence digest and `Production authority: NOT GRANTED`; an unfinalized candidate continues to fail closed. A Preview runtime-log check then found and removed concurrent `query()` calls on the single transaction client used by Admin, avoiding the PostgreSQL driver's pg@9 deprecation path while preserving one authenticated RLS transaction. The complete hermetic contract passes unchanged at 241/241 tests, 82 migrations, 174 protected tables, 43 private browser journeys, both 18-journey public runs, restart and 3,038-row/15-object restore, all builds, security scans and Lighthouse budgets.

## Guarded customer release candidate

- Added one immutable private-launch candidate source that binds the owner-approved customer-document pack, £29 KXRA Founding monthly plan, approved usage/policy terms, public-copy hash, `info@kxra-group.com` support route and four completed staging evidence classes.
- Added a clean-branch, exact-target, TLS-verified staging operator with plan/apply/verify modes. Existing drift causes takeover rejection; apply has its own exact confirmation phrase and creates no deployment, publication, charge or access grant.
- The candidate is intentionally `BLOCKED`. It omits provider-backed hosted backup/restore evidence and records no accessibility or security reviewer. The database must return exactly those three remaining checks; any broader or narrower result fails verification.
- Replaced opaque release codes in Owner Admin with an actionable checklist that separates engineering work from named owner sign-off. The approved retention policy is now represented accurately in Admin controls.
- The preceding guarded-candidate implementation passed 237/237 database/domain/HTTP/security tests. The current 239-test result and migration/table counts are recorded in the hosted release-candidate section above.

## Preview enquiry WAF observation checkpoint

- Published Vercel rule `KXRA enquiry observation` (`rule_kxra_enquiry_observation_Zlx5Sp`) on the `kxra-marketing-staging` project.
- The match is exact: request path equals `/api/enquiries`, method equals `POST`, and environment equals `Preview`. The action is `Log` only.
- Ordinary protected-browser traffic produced 12 logged requests for `/api/enquiries`; Vercel attributed all 12 to this exact rule, host and request path. The rule remained non-blocking. The 12 repeated synthetic attempts are observation evidence, not a representative customer traffic baseline, so no rate limit was inferred from them.
- The canonical accepted synthetic request remains receipt `46d33e37-7a02-4b2b-bc13-29a130cbf069`. A database query found no duplicate `KXRA WAF Observation Test%` records, confirming the rejected/repeated browser attempts did not create extra inbox items.
- No production firewall rule, blocking action, production deployment or `main` merge was created.

## Complete Stripe Sandbox lifecycle and security checkpoint

- Completed one owner-authorized synthetic monthly Checkout in Stripe test mode. The signed `customer.subscription.created` event produced the hosted subscription and three effective feature entitlements; KXRA showed Brand Studio as included.
- Exercised the customer portal end-to-end. End-of-period cancellation produced a signed update, set `cancel_at_period_end=true` and correctly retained access through the paid test period. Immediate test cancellation then produced a signed delete, set the hosted subscription to `CANCELLED` and removed all effective entitlements; KXRA showed Brand Studio as not included.
- Replayed the original create event after cancellation. The endpoint returned `200` with the existing processed state, while PostgreSQL remained `CANCELLED` with three signed lifecycle events, three processed provider-event records, zero effective entitlements and zero overlapping periods. This proves exact-event replay and out-of-order lifecycle handling are idempotent for the tested path.
- The lifecycle exposed an entitlement-ledger defect: subscription updates inserted another future-ended effective period without closing the prior period. Migration `0079_fix_subscription_entitlement_periods.sql` closes existing periods before inserting the current provider state and repairs hosted overlaps without granting access. Hosted migration count is now 79 and the overlap count is zero.
- Updated Stripe's Basil reconciliation to read item-level billing periods. The focused worker suite passes 7/7 for create, update, replay, stale events, delete and overlap regression. Commit `f6bc87cfb6c8ac8396e65dbf0895ec05ee4fc773` subsequently passed the complete 233-test GitHub CI contract and SHA-matched CodeQL; it also passed 79-migration/172-protected-table verification.
- Rotated the previously exposed Preview automation-bypass secret, replaced it on the Stripe test webhook and resent a signed event. Stripe recorded a recovered `200` delivery with `{"received":true,"state":"PROCESSED"}`. Temporary local environment exports were removed after verification.
- Changed Stripe's account name and customer-facing trading name from `FP&A` to `KXRA Group`, and changed the customer bank-statement descriptor from `FP&AA` to `KXRA GROUP`. Stripe Business details visibly show both saved values. Existing Portal and fresh Checkout sessions visibly use KXRA Group; the annual Checkout shows KXRA Founding at £290 per year and no purchase was submitted.
- The visual recheck found that an unexpired `READY` Checkout intent could be reused after its subscription was cancelled, replaying a completed Checkout URL or conflicting with another plan. Migration `0080_allow_checkout_after_cancelled_subscription.sql` now reuses an intent only for the same plan and only until no later subscription proves it was consumed. The focused migration/Stripe suite passes 16/16, type checking and formatting pass, and a disposable database verifies 80 migrations and 172 protected tables.
- Hosted migration 0080 is ledgered at SHA-256 `afdba48c71591cf9354ea59b122ecd4bb8af306a57fe0a384ce218bf7a93fc50` against commit `c38f0e3b3f9ab3a7b5f11b0a9b5013db169477ad`; a read-only verification confirmed the new guard. A fresh annual test Checkout then opened successfully from the cancelled state. Production/live-mode Stripe remains disabled.
- The exact implementation commit passed GitHub CI run `37063068727`: 233/233 core tests, 80 migrations, 172 protected tables, 43 private browser journeys, 18 public journeys in each runtime mode, restart persistence, a 3,037-row/15-object empty-target restore, all three builds, CSP/SRI, size, publication/secret and Lighthouse gates. CodeQL run `37063068597` and all three Vercel Preview deployments pass at the same SHA.

## Hosted Stripe staging configuration checkpoint

- Created the restricted Stripe Sandbox key `KXRA OS staging billing` with write access limited to Customers, Checkout Sessions and Customer Portal Sessions. No live key was created or stored.
- Saved customer portal configuration `bpc_1ULqnpC84VkhhIRzEh19PWjz` with invoice history, payment-method updates, end-of-period cancellation and cancellation-reason collection. Plan and quantity switching remain disabled.
- Activated webhook destination `we_1ULqtcC84VkhhIRzUqInZXf1` on the stable phase-branch Preview endpoint for exactly `customer.subscription.created`, `updated`, `deleted`, `paused` and `resumed`, using Stripe API version `2025-07-30.basil`.
- Stored `KXRA_BILLING_WORKER_DATABASE_URL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` and `STRIPE_PORTAL_CONFIGURATION_ID` as branch-scoped Preview values only. Updated `KXRA_BILLING_ENABLED=true` and the combined `transactional-email-and-billing` profile. Production received none of these values.
- Preview deployment `dpl_8iUshgA3Ao6e2Vpgi26tJB3DbFhh` reached Ready at the stable phase-branch alias. Authenticated probes returned 200 for `/login` and 400 with the bounded invalid-webhook response for a deliberately invalid Stripe signature, proving the deployed route is enabled and fails closed.
- This configuration checkpoint is superseded by the completed 2 October lifecycle above. Merchant naming, statement descriptor and repeat visual acceptance are complete. Live-mode activation still requires the remaining release evidence and a separate explicit production decision.

## Founding-price and owner-document checkpoint

- Researched current official prices from Canva, Adobe Express, Buffer, Gamma, Zapier, Copy.ai and Jasper. ADR 0045 sets the KXRA launch candidate at £29 per organisation per month or £290 per year. Custom projects, generated media, high-cost research and integrations remain separately priced unless an exact plan includes them.
- The reviewed public pricing snapshot states the launch price, annual option, tax boundary, separate-work boundary and private-preview status. Checkout remains disabled and the snapshot remains hash-bound with publication disabled.
- Migration `0075_owner_approved_legal_documents.sql` makes explicit owner approval evidence authoritative for an `APPROVED` legal document. Independent review is optional evidence. The legacy reviewer field is populated only with a compatibility marker and no longer supplies approval authority.
- A negative database test proves a document cannot become approved without the owner reference and timestamp. Existing presentation and acceptance evidence remains immutable.
- The complete hermetic contract passes 219 core tests, 75 migrations, 172 protected tables, 43 applicable private browser journeys with five intentional skips, both 18-journey marketing runs, restart persistence, a 3,014-row/15-object empty-target restore, all three optimized builds, CSP/SRI, build budgets, artifact/secret scans and Lighthouse performance/accessibility scores of 1.00 on both measured routes.
- No Higgsfield request, provider charge, external send, production deployment or `main` merge occurred.

## Governed improvement and commercial-positioning checkpoint

- Reviewed the actual repository and product paths rather than the briefs. The platform already contained the necessary evidence, experiment, decision, approval, run and commercial records, but they were fragmented across separate registers.
- Added an owner-only Improvement Loop that deterministically ranks failed AI/routine runs, experiment results awaiting decisions, experiments awaiting measurement, current ideas awaiting tests and unverified enquiries. It creates no mutation and performs zero automatic consequential actions.
- The endpoint requires the verified KXRA owner before database access. Partner navigation omits it and partner/direct API requests return 403. Every signal links to the existing governed workflow that owns the next action.
- Reworked public product positioning around practical value, target users and the understand → prove → test → decide → improve operating loop. Added a `/pricing` route that presents the reviewed £29 monthly and £290 annual launch candidates, preserves separately scoped custom projects and explains auditable free partner access while checkout remains disabled.
- Updated the depth journey’s final chapter from a general controlled-AI claim to measured, governed learning. No generated assets, unsupported proof, customer claim or billable Higgsfield request was used.
- Added ADR 0043 and the actual [platform review](platform-review-2026-09-30.md). The final hermetic run passes 219 core tests, 74 migrations, 172 protected tables, 43 applicable private browser journeys with five intentional skips, both 16-journey public runs, restart/restore, three builds, CSP/SRI, artifact/secret and Lighthouse gates.

## Hosted owner and partner isolation checkpoint

- The controlled `h***@icloud.com` identity completed invitation redemption and all onboarding steps with no mandatory NDA. Its only project grant is PROJECT-002 as viewer; the owner remains the only KXRA owner and uses hosted password plus TOTP assurance.
- Live private UI checks in an isolated Safari partner session showed one partner project, read-only PROJECT-002 access, generic denial for direct PROJECT-003 and crafted UUID routes, no owner Admin access, and an Ask KXRA selector containing only PROJECT-002.
- The owner executed an exact current-state approval changing PROJECT-002 from active to revoked. Under the real hosted `authenticated` role and the partner's exact subject/organisation context, PostgreSQL RLS then returned zero visible projects, zero target-project records, zero target-project files and zero target-project knowledge chunks.
- The owner executed a second exact approval restoring the same PROJECT-002 viewer grant. Hosted RLS then returned exactly one visible project: PROJECT-002. PROJECT-003 and a crafted UUID remained invisible. The accidental no-op approval created during UI preparation was rejected and cannot execute.
- The deployed OS runtime database password had become invalid (`28P01`). Only the restricted `kxra_app` credential was rotated through a local non-echoing helper, verified through the transaction pooler and replaced in the OS Preview branch secret. The resulting Preview is Ready and invalid credentials now reach the correct bounded authentication failure instead of a configuration error. No secret was retained or printed.
- The isolated partner session remained signed in while the owner executed an exact revocation approval. Without logout, `/os/projects` fell to zero projects, PROJECT-002 evidence search changed to the generic `{"error":"Not found"}` response and Ask KXRA exposed no project option. This proves current membership is rechecked on each hosted request rather than cached in the browser session.
- After a fresh owner AAL2 challenge, the already approved restoration executed. The same partner session immediately regained exactly PROJECT-002. Direct `GET /api/projects` returned only PROJECT-002; direct PROJECT-003 and PROJECT-003 search returned generic `{"error":"Not found"}`; PROJECT-002 search returned only PROJECT-002 evidence; and Ask KXRA exposed exactly `PROJECT-002 · US Vehicle Seat Covers`.
- Hosted staging currently contains zero file rows, so a real cross-project object/download attempt cannot be exercised without introducing a safe staged file. The Files UI and `/api/files` returned no files, while the hermetic SQL/HTTP/browser suite continues to cover cross-project file isolation. This is an explicit evidence limitation, not a claimed hosted file pass.

## Hosted twelve-project staging checkpoint

- Guarded staging migration plan/apply/verify completed against Supabase project `jlebgsxcvhvpueuibekd`; migration 0074 is present and the hosted schema verifies 74 migrations, 172 protected tables and 146 exposed `kxra` functions. Migration 0074 also adds two internal `kxra_private` functions, which are deliberately excluded from the exposed-function count.
- The seed operator found the exact immutable seven-project `KXRA-CANONICAL-SEEDS-V1` history. Commit `dd892636d78d7df3c747fdc8c198bd9177487b55` introduced `KXRA-CANONICAL-SEEDS-V2`, verifies the exact V1 predecessor hash, rejects altered or unknown history and records V2 separately rather than rewriting V1.
- The guarded seed plan/apply/verify completed and proved the canonical twelve-project portfolio plus exact classified records, modules and gates. Fixture identities, active legal documents, products, entitlements, billing and provider authority remain excluded.
- The exact pushed commit passed local hermetic CI: 219 core tests, 74-migration/172-table verification, 43 applicable private browser journeys with five intentional skips, 14 public journeys in both runs, restart persistence, a 3,014-row/15-object empty-target restore, all three optimized builds, CSP/SRI, budgets, artifact and 426-file secret scans, and Lighthouse 1.00 performance/accessibility for both measured routes.
- GitHub CodeQL run `36768006957` and full CI run `36768007053` passed at the exact V2 commit. The matching OS, marketing and isolated email-worker Vercel Preview deployments are all Ready at their stable phase-branch aliases. Production and `main` remain untouched.

## Five-venture intake and immersive-site completion brief

- Added PROJECT-008 KXRA Wall Printing, PROJECT-009 KXRA Signature Stays Manchester, PROJECT-010 KXRA Clear Aligner Dental Venture, PROJECT-011 KXRA Online Product Commerce and PROJECT-012 KXRA Auto AI Sales Assistant. The wall-printing idea is preserved as the owner described it; no earlier canonical project record or project number was found, so it receives PROJECT-008 without overwriting another venture.
- Every venture has an evidence-labelled source set, assumption, blocker, qualitative risk, demand/feasibility experiment, 18 common modules, eight specialist modules and one project-specific gate. Scores and budgets remain unknown. No partner is assigned and no venture is live or public.
- Migration `0074_add_venture_intake_projects.sql` provisions the specialist workspaces and gates during the canonical seed transaction. It adds no purchasing, property-listing, booking, clinical, commerce, dealer-message, financial or publication executor.
- Added ADR 0042 and the self-contained `KXRA-VENTURES-AND-IMMERSIVE-WEBSITE-COMPLETION-BRIEF.md`. The brief replaces the supplied AI Builders wording with KXRA's own journey through Portfolio, Property, Health, Commerce, Mobility, Media/Technology and the governed operating core. It requires real evidence, progressive enhancement, reduced motion, accessible HTML, strict performance budgets and no invented metrics, testimonials or client claims.
- Added the official `@higgsfield/client` and a server-only Seedance 2.5 text-to-video example using the required prompt, five-second duration, 720p and 16:9. Missing credentials and missing exact billable confirmation both fail before network access. No key was read or stored and no billable generation was made.
- The implementation loop corrected stale seven-project counts and the Portfolio acceptance journey now verifies ten rows on page one, two on page two and the four-venture VALIDATION filter.
- The final disposable run passes 219 database/domain/HTTP/security tests, 74 migrations, 172 protected-table checks, 43 applicable private browser journeys with five intentional skips, both 14-journey marketing runs, restart persistence, a 3,014-row/15-object empty-target restore, all three optimized builds, CSP/SRI, build budgets, artifact exclusion, a 426-file publication/secret scan and optimized Lighthouse budgets.
- Hosted staging remains on migration 0073 and its earlier seven-project seed until migration 0074 and the revised canonical seed are applied through the guarded operator. Production and main remain untouched.

## Mandatory NDA parked

- The owner decided that signup, onboarding and current private access do not require an NDA. The legal-document and immutable evidence capability remains available for a later approved agreement.
- Migration `0073_park_mandatory_nda.sql` retires active NDA requirements, makes the legacy NDA optional, ignores unapproved placeholders and permits onboarding when there are zero active approved agreements.
- The Access Review UI states that no agreement is required. It continues to require exact acceptance if KXRA later activates an approved required agreement.
- The release manifest now requires approved Terms, Privacy, Cookie, Data Processing and Custom Project documents. NDA is parked rather than deleted.
- Project membership, PostgreSQL RLS, tenant isolation, MFA and retrieval authorization are unchanged.
- The clean hermetic contract passes 219 database/domain/HTTP/security tests, 73 migrations, 172 protected-table checks, 43 applicable private browser journeys with five intentional skips, all 14 marketing journeys in development and production, restart/restore, all three optimized builds, CSP/SRI, build budgets, artifact exclusion, a 417-file publication/secret scan and optimized Lighthouse budgets.
- Commit `3d7d10e0889809ac3c371cd5f272297320971b5a` is pushed and deployed Ready on the private Preview. GitHub CI run `36640690948` and CodeQL run `36640690992` pass at that exact SHA. Supabase records migration 0073 with hash prefix `f9b5798e4f4e` and source-commit prefix `3d7d10e08898`; the owner workspace loads successfully against the migrated database.

## Invited identity continuation recovery

- Added migration `0072_resume_invited_identity.sql` and a `/join/finish` fallback for a verified invited identity whose short browser join intent expires during email verification or password recovery.
- The fallback requires no existing KXRA profile, exactly one active unredeemed invitation for the verified provider email and a consumed one-use Auth signup challenge for that invitation. It reuses the existing audited profile registration and invitation redemption functions; it cannot select roles or projects and is unavailable to anonymous users.
- Focused tests prove denial for anonymous, unverified and wrong-email identities, denial on replay, successful recovery after invitation delivery-token rotation, and exact single-project scope. Type checking, migration manifest checks, formatting and the optimized OS build pass. Hosted migration 0072 is hash-bound to commit `8140b70`; its authenticated-only grant and anonymous/public denial verify. The invited staging identity resumed successfully into onboarding with one active PARTNER/ORG_MEMBER organisation membership and exactly PROJECT-002 viewer access.
- The real onboarding journey reached Step 8 and confirmed that hosted staging contains zero approved required agreements. ADR 0041 supersedes the earlier hard stop: after migration 0073, the user may complete Access Review without an NDA.

## Invitation-only hosted registration repair

- Confirmed from the hosted Auth event and application path that the invitation was current and the account form worked, but Supabase rejected `/signup` because provider signup was disabled.
- Added a five-minute one-use challenge bound to the active invitation email and current token digest. The browser receives no database or privileged Auth credential; only the challenge digest is stored.
- Added a `security invoker` Before User Created hook with narrow `supabase_auth_admin` grants. Missing, wrong-email, replayed, expired, revoked and token-rotated challenges fail with the same generic response.
- Kept profile, organisation, role and project authority in the existing PostgreSQL invitation redemption path. Signup metadata cannot grant KXRA access.
- Added complete RLS-matrix coverage for the signup challenge table and clean-schema verification for 71 migrations, 172 protected tables and 146 public-schema functions.
- The final hermetic contract passes 215 database/domain/HTTP/security tests, 43 applicable private browser journeys with five intentional skips, all 14 marketing journeys in development and optimized production, restart/restore, all three builds, CSP/SRI, build budgets, artifact exclusion, a 412-file publication/secret scan and optimized Lighthouse budgets.
- Hosted activation must occur in this order: apply migration 0070, configure `kxra_private.before_user_created`, enable email signup, prove direct signup denial, then retry the existing controlled invitation.

## Transactional email staging checkpoint

- `mail.kxra-group.com` is verified in Resend. DNS was added without changing the existing root mail service or optional DMARC policy. A sending-only Resend key is restricted to that domain and stored only in the email-worker Vercel Preview environment.
- Vercel project `kxra-email-worker-staging` is connected to `apps/email-worker`. Its database URL, email encryption key, trigger secret, Supabase CA and Resend key are stored as secrets only for `codex/phase-2-completion`; its staging profile, origin, sender and enablement settings use the same branch-only scope. The OS Preview holds only the shared email encryption key and email capability settings. Marketing has none of these values.
- Supabase role `kxra_email_runner` verifies with `LOGIN`, `NOINHERIT`, `NOBYPASSRLS`, connection limit three, only the no-login `kxra_email_worker` membership, no admin option, no ownership and no direct grants. The operator event table has RLS enabled and all seven hosted verification checks passed.
- Commit `49ddc9e31ec3671823deffdbb6b87a9093460118` deployed Ready Preview builds for both `kxra-email-worker-staging` and `kxra-os-staging`. The Resend webhook now terminates in the isolated email worker; the OS retains invitation encryption authority but has no Resend sending or webhook credential.
- Resend webhook `455effca-0df1-444f-aff7-84c164237fb0` is registered for delivered, delayed, bounced, complained, failed and suppressed events. Its signing secret exists only in the worker's branch-scoped Preview environment. The worker-specific Vercel automation bypass permits this third-party callback while Preview protection remains enabled; KXRA's raw-body provider signature verification is still mandatory.
- Sanitized live probes reached the deployed KXRA worker and failed closed as designed: `GET /api/webhooks/resend` returned `405`, an unsigned webhook `POST` returned `400`, and an unauthenticated bodyless `POST /api/process` returned `401`.
- One explicitly authorized controlled PROJECT-002 viewer invitation to `h***@icloud.com` completed through the restricted worker. The first diagnostic calls failed before claim while exposing only bounded codes; the root cause was `pg` allowing URL `sslmode` to override the verified CA object. Commit `7a1ec10` strips connection-string SSL options and retains full CA/hostname verification. The final invocation returned `200` with one `SENT` result; the signed Resend webhook then moved the row to `DELIVERED`. PostgreSQL records exactly one attempt, one provider message identifier, one provider event and no delivery error.
- Earlier unencrypted pending delivery was cancelled when the owner created delivery version 2. The active version had an encrypted secret, an unexpired invitation, matching delivery versions and a token digest matching the encrypted-secret digest before dispatch. Replay denial, invitation revocation and post-acceptance trigger/key rotation evidence remain pending.

## Hosted staging connection checkpoint

- Supabase project `KXRA Staging` (`jlebgsxcvhvpueuibekd`) is active and healthy in `eu-west-2` on PostgreSQL 17. All 69 reviewed migrations verify, including 171 protected tables and 146 KXRA functions. The canonical profile verifies exactly seven projects and 126 classified source records with no local fixture identities, legal activation, product, entitlement, billing or provider state.
- Exact `LOGIN`, `NOINHERIT`, `NOBYPASSRLS` roles `kxra_app` and `kxra_public_ingress` verify with only their bounded memberships, no object ownership and no direct grants. Distinct generated passwords were written directly to their matching Vercel Preview projects and discarded; no credential entered source, documentation or chat.
- Vercel projects `kxra-os-staging` (`apps/os`) and `kxra-marketing-staging` (`apps/marketing`) use the exact fail-closed preflight/build command, include required monorepo source and deploy only the phase branch as Preview. Both commit-`93c116e` deployments are Ready behind Vercel deployment protection.
- Hosted smoke evidence: private `/login` returns 200; anonymous `/api/context` returns 401 with `AUTH_REQUIRED`; marketing `/` returns 200 and contains the approved KXRA identity and public email. The official Supabase CA is transported as Base64, decoded and validated at runtime, and every database connection retains full certificate and hostname verification.
- Supabase Auth uses the exact private phase-branch origin, disables public signup, keeps email confirmation on, enables TOTP and limits initial AAL1 sessions to 15 minutes. The owner Auth identity and matching guarded KXRA owner record exist. The exact `/reset-password` redirect is saved; obsolete callback/verify entries remain until deletion is separately confirmed.
- The validated Base64 CA secret is now the only database CA setting in either Vercel Preview project. Temporary local setup files were removed after verification.
- Browser-independent recovery commit `f46d2a3`, documented and deployed through `ea3372e`, replaces browser-bound PKCE recovery with an implicit recovery link whose tokens stay in the fragment until an explicit password submission. The server verifies the token, subject and newest recent `recovery` AMR before changing the password, checks KXRA account state, records the event and globally signs out. The general Auth callback can no longer grant reset authority.
- The deployed page was verified at the stable Preview alias. Requests at 23:45:15 and 23:52:09 reached `/auth/v1/recover`; both received `429: email rate limit exceeded`. Supabase confirms its default service allows two emails per hour; the successful earlier sends were at 23:15 and 23:20. That rate-limit checkpoint was cleared by the later accepted request; the older callback emails remain invalid and must not be used.
- The authorized retry at 00:22:57 returned `200` and `Mail.send`, and its email used the exact `/reset-password` redirect. The first password submission returned `Invalid reset request` before any provider password change because KXRA required a refresh token of at least 20 characters while Supabase Auth supports 12-character legacy refresh tokens. The route now accepts only Supabase-compatible shapes, still delegates cryptographic verification to Supabase, and the form reports password mismatch locally. The regression test, type check and optimized OS build pass; Preview verification is pending deployment.
- After the token-shape correction deployed, the retained recovery session returned `Reset unavailable` without a corresponding Supabase password-update call. Its authentication was then more than ten minutes old, exposing an extra KXRA cutoff shorter than the provider's valid recovery session. That time-only correction was superseded once the provider's actual implicit-recovery AMR behavior was confirmed.
- A further hosted retry confirmed that Supabase implicit recovery uses AMR `otp`, matching its Auth source, rather than a JWT-bound `recovery` method. Accepting any OTP session would weaken the reset boundary. KXRA now seals a server-only HMAC recovery intent containing a digest of the requested email and an exact one-hour lifetime, includes it only in the provider's emailed redirect, removes it and the provider fragment from browser history, and requires its email and time window to match the verified provider user and latest `otp`/`recovery` AMR. Tampered, expired, wrong-email, early, late, malformed and password-session cases fail closed.
- At 01:45 the deployed signed-intent flow completed end to end: `/recover` returned 200 and sent the email, `/verify` completed the provider login, `PUT /user` returned 200 for the owner-performed password change, global `/logout` returned 204 and a fresh password grant at 01:46 returned 200. The authenticated KXRA owner workspace loaded successfully. No password, provider token or recovery secret was inspected or retained.
- Owner password establishment, hosted sign-in, TOTP enrollment and guarded final owner verification are complete. The database password was rotated by the owner and the documented Supavisor credential-cache delay cleared on a fresh connection. Hosted owner/partner/RLS and exact Preview WAF acceptance now pass; the isolated-cookie HTTP revocation sequence and remaining release evidence remain pending.

Current branch: `codex/phase-2-completion`. Recovery implementation is deployed on the private Preview and verified with the real owner recovery/sign-in sequence. MFA compatibility commit `7e137d8` accepts the provider's bounded inline SVG QR representation and passed GitHub CI run 36505929242 and CodeQL run 36505929235. Operator TLS commit `340ffc7` removes URL SSL overrides and applies the validated Supabase CA plus Node trust roots to all staging database operators; focused tests, type checking, full CI run 36507607574 and CodeQL run 36507607508 pass. The branch is not merged. No default-branch change, production deployment, provider activation, charge, candidate-code execution or publication occurred.

The cumulative contract remains [Phase Completion Brief 02](CODEX-PHASE-COMPLETION-BRIEF-02.md), the earlier [Phase Completion Brief](CODEX-PHASE-COMPLETION-BRIEF.md), the [Final Completion Brief](../../KXRA-FINAL-COMPLETION-BRIEF.md) and the private Genesis source. Later requirements supplement earlier requirements. Executable status is recorded in [acceptance evidence](acceptance-evidence.md).

## Completed in Slice 37

- Reproduced the hosted reset failure and identified the browser-bound PKCE verifier as the reason links opened from email returned to sign-in.
- Added a browser-independent implicit recovery flow. Recovery credentials remain in the browser fragment, are removed from browser history immediately and are submitted only with the new password over the same-origin private API.
- Added fail-closed server verification of the Supabase user, signed JWT subject and newest recent `recovery` AMR before KXRA account-state validation and provider password change.
- Removed password-reset authority from the general Auth callback and retained the exact join-only callback allowlist.
- Passed 198 database/domain/HTTP/security tests, 69 migrations and 171 protected-table checks, 48 private browser scenarios, both 14-scenario marketing runs, restart/restore, both builds, CSP/SRI, artifact and 390-file secret scans, and optimized Lighthouse budgets in one hermetic run.

## Completed in Slice 36

- Replaced the permissive release-manifest check with an exact six-document legal set and immutable approved-version/hash verification. ADR 0041 later reduced the current required set to five by parking NDA.
- Added typed commercial checks for plan/price/usage, separate custom projects, cancellation/refund/grace/tax policies, retention, subprocessors and public-copy integrity.
- Required five named staging evidence classes plus named human accessibility and security reviews before readiness can pass.
- Added validated support, privacy and security contacts and exact owner/review requirements.
- Exposed the latest release state and blocker codes in the owner-only redacted Admin view without adding deployment, publication or provider authority.

## Completed in Slice 35

- Added plan/run staging acceptance commands that require a clean, pushed phase branch, exact deployed SHA, two distinct staging/Preview HTTPS origins and an exact confirmation phrase.
- Added 18 no-redirect anonymous probes covering the private login/API boundary, required public pages, public-to-private login redirect and absence of private APIs on marketing.
- Added fail-closed status/type, CSP, HSTS, frame/referrer/permissions, private no-store, staging no-index, CORS and known fixture/private-marker checks.
- Added redacted durable JSON evidence containing only origins, commit, timestamps, bounded status/byte/hash outcomes and generic findings. Bodies, cookies, tokens and the optional Vercel bypass value are never retained.
- Added focused positive and adversarial tests plus ADR 0038 and exact staging operator instructions.

## Completed in Slice 34

- Added append-only, exact-version score assessments for all ten weighted Genesis factors, with accepted project evidence, rationale and optional four-part confidence evidence per factor.
- Added deterministic database calculation of coverage and lower/upper bounds. Venture Score remains null below full coverage; Confidence Score also requires complete confidence evidence and is explicitly not a probability.
- Added complete hash-bound owner approval, recent-AAL2 decision/execution, stale project/evidence rejection, replay denial and superseded assessment history.
- Added owner assessment controls and project score history. Assigned partners can read applied project results without access to requested assessments or owner approval envelopes.
- Added SQL, HTTP and browser tests for partial/full calculation, isolation, crafted evidence, malformed confidence, stale state, direct DML denial and honest unknown-score presentation.

## Completed in Slice 33

- Added a server-derived Supabase assurance gate after hosted password sign-in and an independent application-actor AAL2 gate for enrolled hosted identities.
- Added a dedicated hosted TOTP challenge page and server action. The browser supplies only the six-digit code; exact factor selection, user identity and authorization remain server/provider derived.
- Added exact callback destinations and a signed HttpOnly ten-minute recovery intent bound to the verified Supabase subject.
- Completed hosted password change, KXRA account-state check, intent consumption, auditable partial-failure handling and provider global sign-out.
- Added direct policy/tamper/expiry/identity/factor tests, ADR 0036, threat-model controls and a staging sign-in/recovery acceptance sequence.

## Completed in Slice 8

- Added independent `apps/marketing` and separate production build with every current and preserved public route.
- Added an exact SHA-256-bound `REVIEW_REQUIRED` public snapshot. Publication, indexing and legal activation remain disabled.
- Added original semantic layered storytelling with desktop depth, mobile recomposition, reduced-motion, 320 px, 200% text and no-JavaScript fallbacks.
- Added contact, enquiry and custom-project forms with exact-origin/schema/body checks, honeypot discard, HMAC request digests, idempotency, daily duplicate suppression and transactional hourly rate limiting.
- Added owner-only `UNVERIFIED` public enquiry records, audit events and a private Idea Inbox view. Anonymous and partner reads remain empty under RLS.
- Added public/private source and artifact scanners, ADR 0015, a public-site threat model and staging/release playbook.

## Cumulative verified implementation

- Next.js 15 / React 19 / TypeScript with PostgreSQL as authorization and state authority.
- 71 ordered additive migrations, 172 RLS-protected tables with explicit policies and 146 audited public functions.
- 198 database/domain/HTTP/security tests, 48 private-OS browser scenarios (43 passes/five intentional skips) and 14 public-site browser scenarios under both development and optimized production.
- Database/private-object restart and 2,710-row/15-object empty-target recovery, both optimized production builds, exact-hash/SRI CSP, compressed page-asset and Lighthouse budgets, exact snapshot/source-boundary checks, 21-marker artifact exclusion and a 390-file publication/secret scan pass.
- Invitation/account lifecycle, selected-tenant legal gate, owner control plane, seven venture workspaces, file/knowledge lifecycle, permission-safe local Ask/AI execution, deterministic commercial/custom-project foundations and Brand Studio remain green in one hermetic run.

Definitions, schemas, disabled controls and local provider doubles are not counted as connected capabilities.

## Acceptance status for this slice

- **AT-47 PASS locally:** exact current accepted evidence, deterministic partial bounds, complete-score calculation, owner recent-AAL2 approval/execution, supersession and owner/partner/viewer/revoked/anonymous isolation pass at SQL, HTTP and browser layers.
- **AT-17 PASS locally:** applications build independently; required routes use one exact snapshot; private-source/marker scans pass; publication remains disabled.
- **AT-26 PASS locally:** all three forms validate, bot-check, deduplicate, rate-limit and store one owner-only unverified audited row; `/login` targets the private app.
- **AT-44 PASS locally:** desktop/mobile, reduced motion, 320 px, 200% text, keyboard, no-JavaScript, representative browser accessibility-tree and optimized local Lighthouse scenarios pass. Real-user field vitals and human assistive-technology review remain release checks.
- **AT-45 PARTIAL / local boundary PASS:** source and both build artifacts exclude planted private markers. Hosted RSC/prefetch/cache/error isolation remains unverified.

## Remaining work

### Partial

- Brand Studio: local address-pinned source refresh, append-only correction and stale-lineage gates are implemented; hosted worker/egress evidence, media generation, sector claim policies and publication remain absent.
- Identity/legal: the real Supabase owner recovery, sign-in, TOTP enrollment and guarded database verification pass. Hosted owner/partner isolation acceptance and approved release legal content remain unverified. NDA is not currently mandatory.
- Commercial: test-mode customer bootstrap, Checkout, Portal and subscription reconciliation are staging-ready but disabled; Stripe products/prices, live mode and approved billing policies remain disconnected.
- Customer operations: private support, cancellation/withdrawal and data-request intake/handling works locally; approved response periods, provider cancellation, identity verification, disclosure/erasure and notification delivery remain disconnected.
- Custom projects: the local request-to-delivery evidence path includes bilateral exact change approval, versioned delivery evidence, customer milestone acceptance, invoices, immutable voids and component-bounded credit notes. Approved legal text and connected accounting/payment reconciliation remain incomplete.
- AI/files: external OpenAI dispatch, production Storage/scanning/extraction, paid budgets and distributed recovery remain incomplete.
- Projects 006/007: provider/scanner adapters remain intentionally disabled.
- Routines: no always-on scheduler, Trigger.dev task, hosted worker or notification delivery adapter is connected.
- WhatsApp: no registered Meta webhook, credential/token custody, provider media fetch, production scan/transcription, model call or outbound send is connected.

### Missing

- Connected staging providers, hosted telemetry/backup evidence, production performance/accessibility evidence, approved public/legal content, release evidence and first-customer rehearsal.

## Active owner and external inputs

- Exact owner-approved Terms, Privacy, Cookie, AI/data-processing and Custom Project documents. Independent legal review is optional and risk-based under ADR 0044; NDA/confidentiality is parked for later reconsideration.
- Customer discovery decisions for the initial segment, exact plan limits, free-partner policy and custom-project terms. The launch-candidate price is decided under ADR 0045.
- Entity/public contact details, retention/recovery targets, support/privacy mailboxes and approved public copy/brand assets.
- Later staging credentials and budgets through provider secret stores, never chat or Git.
- When the YouTube slice is connected: a Google Cloud project, YouTube Data API, OAuth consent configuration and the exact Finance Unfolded channel-authorized account.
- When repository analysis is connected: approved archive source, production scanner/SBOM/SAST services and an isolated no-network sandbox design.

These inputs do not block continued local work with synthetic fixtures and disabled adapters.

## Next safe action

Apply and verify migration 0075 through the guarded hosted-staging operator. Then approve exact plan limits and customer documents, configure Stripe test products at £29/month and £290/year, and rerun the deterministic release check. Keep production charging and unrestricted customer access disabled until every release blocker is cleared.

## Slice 9 local evidence

- A closed, bounded telemetry envelope rejects non-allowlisted, identity, content, secret, nested and unbounded data before a sink can receive it. Provider capture remains disabled.
- npm run test:restore dumps the synthetic database and private objects, restores into an empty isolated target, verifies all table counts, migration/RLS/policy and critical state plus object hashes, records RPO/RTO/discrepancies, and destroys the target.
- The clean hermetic proof restored 153 tables, 2,461 synthetic rows and 15 private objects with zero discrepancies in 2 seconds.
- CI readiness is bound to a fresh opaque run ID; a decoy stale service must fail before either application starts.

## Slice 10 local security hardening

- Dynamic OS responses now receive a unique nonce CSP with strict-dynamic and no script unsafe-inline. Development-only unsafe-eval remains for framework tooling.
- A disconnected public-source acquisition contract validates public HTTPS, every DNS answer and redirect, requires address-pinned transport, and bounds timeout, content type and bytes.
- Five focused security tests and the complete hermetic contract pass. The nonce policy preserves hydration and all tested mutations on desktop/mobile.
- The cumulative suite now passes 129 database/domain/HTTP/security tests, 38 applicable private browser scenarios, 10 public scenarios, both optimized builds, empty-target recovery and the 294-file publication scan.

## Slice 11 local supply-chain gates

- The lockfile gate requires exact versions, npm-registry HTTPS sources, integrity hashes and one of nine reviewed license expressions for all 118 external packages.
- Only exact reviewed esbuild and optional fsevents versions may run install scripts; any new script or version fails closed.
- A separate CodeQL v4.38.2 workflow is pinned to its immutable commit and uses the security-extended JavaScript/TypeScript suite.
- Full GitHub CI run 36251106024 and CodeQL run 36251106098 passed for commit `1b256e0`.

## Slice 12 local accessibility and performance gates

- A representative Chromium accessibility-tree test validates the public banner, named navigation, main/content-info landmarks, page heading and labelled contact controls on desktop and mobile.
- The first run exposed a mobile breakpoint that removed the primary navigation. The header now keeps the full navigation available in a horizontally scrollable row; focused and full retests pass.
- A deterministic post-build gate measures the unique JavaScript/CSS required by every page. Marketing pages are limited to 140 KiB gzip and private OS pages to 200 KiB; the current clean run measured 107.3 KiB and 163.6 KiB respectively at the largest routes.
- The complete hermetic contract passes 12 public scenarios and the 295-file publication scan. Production-like Lighthouse/Core Web Vitals and human assistive-technology review still require staging.
- Full GitHub CI run 36252532435 and CodeQL run 36252532467 passed for Slice 12 commit `ae52e0d`.

## Slice 13 local public-ingress concurrency evidence

- Twenty simultaneous HTTP submissions from one HMAC-digested source exercise separate application database connections against one transactional rate window.
- Exactly five requests receive `202`, fifteen receive `429`, no unexpected status occurs and exactly five submissions persist.
- The complete hermetic contract passes 130 tests, 54 browser scenarios, restart and a 2,477-row empty-target restore, both production builds, page-asset budgets and the 295-file publication scan.
- This proves the PostgreSQL application boundary under the tested local race. Cloudflare/Vercel edge limits, abuse telemetry and a production-like distributed load exercise remain staging work.
- Full GitHub CI run 36253210907 and CodeQL run 36253210903 passed for Slice 13 commit `a10a4bd`.

## Slice 14 local static marketing CSP and SRI

- The two-pass marketing build binds both passes to one opaque build ID, collects every inline script hash, rebuilds with the closed hash policy and fails if the final scripts drift.
- The final static pages contain 62 exact SHA-256 inline hashes and 122 SRI-protected script references. The 3,609-character CSP removes production script `unsafe-inline`/`unsafe-eval` and disables script attributes.
- The complete 12-scenario public browser suite runs against development and again against the optimized production server. All 24 executions pass, including hydration-dependent form submission on desktop/mobile.
- The complete hermetic contract passes 130 tests, 42 private browser runs, 24 public browser runs, recovery, builds, CSP/SRI, page budgets, artifact checks and the 296-file scan before this documentation update. The final publication scan covers 297 files.
- Full GitHub CI run 36254260566 and CodeQL run 36254260569 passed for Slice 14 commit `54af5dc`.

## Slice 15 local trusted-edge identity

- Hosted public ingress now accepts client identity only from one syntactically valid `x-vercel-forwarded-for` address when `VERCEL=1`; conflicting caller forwarding headers are ignored and missing/list/malformed values fail closed.
- Loopback fixtures have an explicit separate path and use valid synthetic network addresses. There is no generic hosted proxy-header fallback.
- The complete hermetic contract passes 131 tests, including strict edge selection and the 20-request race, 42 private runs, 24 public runs, recovery, builds, CSP/SRI, budgets and the 297-file scan before this ADR. The final publication scan covers 298 files.
- Vercel WAF rule activation and ordinary edge observation pass in Preview. Cloudflare stays DNS-only unless Vercel Trusted Proxy is purchased and verified.
- Full GitHub CI run 36255785726 and CodeQL run 36255785732 passed for Slice 15 commit `0720360`.

## Slice 16 local optimized performance and accessibility evidence

- Exact Lighthouse 13.5.0 is locked as a development-only audit tool. The gate can target only an optimized loopback server and audits mobile home plus desktop contact profiles.
- Release budgets require performance at least 0.90, accessibility exactly 1.00, LCP no more than 2.5 seconds, CLS no more than 0.1 and TBT no more than 200 ms as the documented laboratory proxy for INP.
- The first audit identified low-contrast text in the dark layered section and a brand-link accessible-name mismatch. Both were corrected before acceptance.
- The final clean run measured mobile home at performance 1.00, accessibility 1.00, LCP 1,899 ms, CLS 0.000 and TBT 41 ms; desktop contact measured 1.00, 1.00, 427 ms, 0.000 and 0 ms. Laboratory results do not replace field data or human assistive-technology review.
- The cumulative contract covers 228 locked packages and a 299-file scan before this ADR. The final publication scan covers 300 files.
- Full GitHub CI run 36257634481 and CodeQL run 36257634461 passed for Slice 16 commit `b222b57`.

## Slice 17 local public failure-state evidence

- A new desktop/mobile journey holds the enquiry response to prove the visible loading message and disabled submit control.
- A synthetic `503` proves the safe public error, preserved typed input and enabled retry path without creating a misleading success state.
- Removing the synthetic outage and retrying reaches the real local PostgreSQL ingress, records the enquiry and clears the form only after success.
- The final complete contract passes all 131 tests, 42 private browser runs and 14 public scenarios in both development and optimized production, plus recovery, builds, CSP/SRI, asset/Lighthouse budgets and the 300-file publication scan.
- Full GitHub CI run 36258437614 and CodeQL run 36258437518 passed for Slice 17 commit `5fcba23`.

## Slice 18 local staging-safety evidence

- Added separate private-OS and public-marketing staging profiles plus a build-time preflight that emits no values and rejects production targets, fixture state, legacy Supabase keys, privileged database identities, absent TLS, weak or reused secrets, public secret names, copied private credentials and prematurely enabled providers.
- Added one bounded owner playbook for a non-production Supabase project and two Vercel projects, including exact root directories, environment allowlists, disabled capability sequence and hosted acceptance/rollback gates. ADR 0021 records the boundary.
- The first complete run exposed concurrent Next.js cache corruption when a normal development server and CI used the same `.next-dev` directory. CI now uses a random per-run directory, excludes it from publication/format scans, restores Next-generated tracked configuration and removes the directory after every ordinary pass/failure.
- The corrected complete run remained green with the normal development server active: 136 tests, 153-table RLS audit, 42 private browser runs, 14 public scenarios in development and optimized production, 2,483-row/15-object recovery, both builds, CSP/SRI, budgets and a 305-file scan. Lighthouse measured mobile 1.00/1.00 with 1,856 ms LCP and desktop 1.00/1.00 with 416 ms LCP.
- Hosted Supabase/Vercel behavior and provider permissions remain unverified until the owner completes the bounded connection checkpoint. Full GitHub CI run 36260468489 and CodeQL run 36260468520 passed for Slice 18 commit `a69bfa2`.

## Slice 19 local custom-project commercial control

- Same-organization ordinary users now see only requests they submitted and their linked proposal, acceptance and payment totals. Organization administrators retain oversight; internal KXRA triage requires `custom_project.manage` and is absent from customer result sets.
- The private OS now supports bounded manager triage, approved-terms proposal issue, exact customer acceptance, integer payment/refund evidence and payment-gated delivery-workspace activation. Subscription access cannot create custom delivery work.
- Project activation now subtracts refunds from received funds and requires current management authority. Payment evidence is idempotent and does not duplicate its audit event.
- SQL and HTTP tests cover same-tenant privacy, hidden triage, forged customer payment calls, wrong currency, refund-reduced gates, exact acceptance and controlled project creation. A desktop/mobile browser journey proves customer intake remains separate from subscription tools.
- The first complete browser run exposed a client event-lifetime error after successful request creation; the form no longer dereferences the submitted event after its asynchronous boundary. A separate HTTP fixture cleanup now revokes temporary management membership even when an earlier assertion fails.
- Versioned change requests, milestone delivery/acceptance, invoices, approved legal text and connected payment-provider evidence remain outside this slice. ADR 0022 records the commercial authority boundary.
- The final hermetic run passed 136 tests, 58 migrations, 153-table RLS verification, 40 applicable private browser journeys with four intentional skips, all 14 public journeys in development and optimized production, 2,526-row/15-object empty-target recovery, both builds, CSP/SRI, budgets and the 307-file publication scan. Lighthouse measured mobile 1.00/1.00 with 1,854 ms LCP and desktop 1.00/1.00 with 417 ms LCP.
- Full GitHub CI run 36263000293 and CodeQL run 36263000298 independently passed Slice 19 implementation commit `3d1bfe2`.

## Slice 20 local delivery-control evidence

- The accepted proposal now records its generated delivery project, removing inference from project names or caller input.
- Change requests are versioned and hash-bound. KXRA and the customer must separately accept the exact hash; relationship and capability are derived from current database authority.
- KXRA can submit versioned evidence only for a milestone key in the accepted proposal. The authorized customer can accept only the exact latest delivery hash.
- Customer-visible invoice records use deterministic integer arithmetic and remain explicitly separate from payment evidence. Customers cannot issue them.
- Five bounded APIs and a responsive delivery-lifecycle workspace expose change, decision, delivery, acceptance and invoice actions without broad table mutation rights.
- SQL and HTTP tests cover idempotency, dual-party state, wrong hashes, customer invoice forgery, milestone authority and cross-project RLS.
- The complete local run passed 136 tests, 59 migrations, 156-table RLS verification, 40 applicable private browser journeys with four intentional skips, all 14 public journeys in development and optimized production, 2,544-row/15-object empty-target recovery, both builds, CSP/SRI, budgets and the 309-file publication scan. Lighthouse measured mobile 1.00/1.00 with 1,857 ms LCP and desktop 1.00/1.00 with 417 ms LCP.
- Full GitHub CI run 36265534409 and CodeQL run 36265534451 independently passed Slice 20 implementation commit `1f37e51`.
- ADR 0023 records the exact bilateral evidence boundary. Accounting-provider reconciliation, invoice void/credit-note operations and approved customer terms remain release work.

## Slice 21 local invoice-adjustment evidence

- Issued invoices now carry an immutable hash over their exact commercial evidence.
- Owner-only void records preserve the original invoice and require its exact hash, an idempotency key, a reason and a controlled accounting reference. Credited invoices cannot be voided.
- Immutable credit notes serialize on the invoice and independently bound cumulative subtotal, tax and total. State becomes `PARTIALLY_CREDITED` or `CREDITED` without asserting a provider refund.
- Customer project members can read the adjustments through current project RLS; customers and unassigned users cannot create or discover them.
- Two bounded APIs and responsive owner controls expose void and credit actions while customers receive read-only evidence.
- SQL and HTTP tests cover wrong hashes, customer forgery, idempotent replay, tax/total over-credit, full credit, void-after-credit, credit-after-void and cross-project visibility.
- The complete local run passed 136 tests, 60 migrations, 158-table RLS verification, 40 applicable private browser journeys with four intentional skips, all 14 public journeys in development and optimized production, 2,553-row/15-object empty-target recovery, both builds, CSP/SRI, budgets and the 311-file publication scan. Lighthouse measured mobile 1.00/1.00 with 1,856 ms LCP and desktop 1.00/1.00 with 416 ms LCP.
- Full GitHub CI run 36267637479 and CodeQL run 36267637472 independently passed Slice 21 implementation commit `79c0de6`.
- ADR 0024 records the immutable adjustment boundary. Connected accounting/payment reconciliation, approved tax policy and approved customer terms remain release work.

## Slice 22 local customer-operations evidence

- Added one private Support & Privacy workspace for support, subscription cancellation/withdrawal and personal-data access, erasure or correction requests.
- Intake derives account and selected tenant from the verified database session and binds an immutable request hash plus client idempotency key. Subscription requests must reference a current subscription in the same tenant.
- Personal-data requests are visible only to their submitter and an authorized KXRA handler. Shared support/subscription cases may also be seen by a current organization administrator. Internal handling notes have a separate manager-only RLS policy.
- Owner transitions, customer replies and customer cancellation bind exact hash/version evidence. Exact retries return the first result; stale, conflicting, forged and crafted-ID actions fail closed.
- Request state never mutates Stripe, exports/deletes data or asserts a legal outcome. Those actions remain provider, identity-verification and counsel-controlled release work.
- Direct SQL, HTTP and browser tests cover anonymous denial, personal-request isolation, private notes, wrong hashes, stale versions, crafted IDs, exact replays, customer/manager boundaries and unchanged billing state.
- The complete local run passed 140 tests, 61 migrations, 161-table RLS verification, 41 applicable private browser journeys with five intentional skips, all 14 public journeys in development and optimized production, 2,573-row/15-object empty-target recovery, both builds, CSP/SRI and budgets; the final documentation-inclusive publication scan covers 317 files. Lighthouse measured mobile 1.00/1.00 with 1,856 ms LCP and desktop 1.00/1.00 with 416 ms LCP.
- The same run found and fixed an existing Brand Studio native-submit race by holding its first action until client hydration.
- Full GitHub CI run 36270668918 and CodeQL run 36270668932 independently passed Slice 22 implementation commit `154cc33`.
- ADR 0025 records the customer-service and privacy authority boundary. Approved legal/service policies, connected provider actions and external notifications remain release work.

## Slice 23 local Brand-source acquisition evidence

- Added one project-scoped RLS queue and a dedicated `NOLOGIN`, `NOINHERIT`, `NOBYPASSRLS` Brand-source worker role with claim/complete-only grants.
- Scheduling derives tenant, project, account, entitlement, website locator and exact current version from PostgreSQL. Exact retries reuse one request; forged, viewer, revoked, cross-project and stale targets fail closed.
- The worker validates every DNS answer and redirect, pins transport to a validated global address while preserving hostname TLS verification, requests identity encoding and bounds time, redirects, content type and streamed bytes.
- HTML active elements and markup are removed before bounded text enters a new immutable `EXTERNAL RESEARCH` source version. Existing approved profile evidence is never overwritten.
- Source changes cancel stale jobs. Leases, capped attempts, bounded failure codes and exact completion replay prevent silent duplicate evidence.
- SQL, HTTP, contract and desktop/mobile browser evidence covers the schedule, isolation, private-DNS denial, streaming limit, extraction and visible queue state. Hosted egress, worker secret custody and real-site behavior remain staging gates.
- The complete local run passed 144 tests, 62 migrations, 162-table RLS verification, 41 applicable private browser journeys with five intentional skips, all 14 public journeys in development and optimized production, 2,600-row/15-object recovery, both builds, CSP/SRI and size/Lighthouse budgets; the publication scan covers 324 files. Lighthouse measured mobile 1.00/1.00 with 1,856 ms LCP and desktop 1.00/1.00 with 417 ms LCP.
- GitHub full CI run 36272984825 and SHA-pinned CodeQL run 36272984827 passed Slice 23 implementation commit `650f69b83ffc38ba9102edea4f29b6fd6a66d36b`.
- ADR 0026, a threat model and a staging activation playbook record the boundary. The worker remains disabled and no external website was contacted.

## Slice 24 local Brand evidence-correction evidence

- Added one project-scoped RLS table that binds every human correction to the new immutable source version, exact predecessor, reason and idempotency key.
- An exact correction replay returns the same version; a different source, predecessor, reason or content hash conflicts. Viewer, revoked, anonymous and crafted cross-project writes fail.
- PostgreSQL computes source-lineage freshness. It rejects stale profile approval, campaign creation/approval, generation start/output and export creation without trusting browser or model state.
- Final download authorization repeats the lineage check. A prepared export is withheld with `SOURCE_EVIDENCE_CHANGED` and no content after its source changes.
- Desktop and mobile show current evidence text, provenance and correction reason, save corrections as new versions, mark affected profiles and remove stale profiles/campaigns from new consequential controls.
- The complete local run passed 146 tests, 63 migrations, 163-table RLS verification, 41 applicable private browser journeys with five intentional skips, all 14 public journeys in development and optimized production, 2,610-row/15-object recovery, both builds, CSP/SRI and size/Lighthouse budgets; the publication scan covers 327 files. Lighthouse measured mobile 1.00/1.00 with 1,856 ms LCP and desktop 1.00/1.00 with 416 ms LCP.
- GitHub full CI run 36275125302 and SHA-pinned CodeQL run 36275125295 passed Slice 24 implementation commit `acad98d6f5015ea1411a83e62196332d8a1ee2e3`.
- ADR 0027 and the updated Brand Studio threat model record the correction and stale-evidence boundary. No external website, credential, model, message, deployment or publication was used.

## Slice 25 local transactional-email evidence

- Production invitation and resend paths seal one-time links with AES-256-GCM under a worker-only key; the database stores ciphertext, nonce, authentication tag and the exact token digest, never the plaintext link.
- `kxra_email_worker` is no-login, no-inherit and no-bypass. Browser, authenticated and anonymous roles cannot claim, authorize, complete or reconcile email delivery.
- Claim and final authorization recheck invitation state, expiry, delivery version and digest. Revocation after claim cancels before provider delivery.
- Resend requests use the immutable outbox operation key for provider idempotency. Retries are bounded; permanent outcomes stop; uncertain transport enters `RECONCILIATION_REQUIRED` without blind resend.
- Raw-body webhook verification binds event ID, timestamp, signature and bytes before parsing. Provider event IDs replay exactly and provider message IDs are unique; delivery, delay, bounce, complaint, failure and suppression remain durable.
- The acceptance loop found and fixed a provider-message uniqueness gap, blocked token replacement while delivery is uncertain and removed fixture-detection code from the production webhook artifact. The final clean run passed 153 tests, the 64-migration/165-table audit, 41 applicable private browser journeys with five intentional skips, all 14 public journeys in development and optimized production, 2,633-row/15-object recovery, both builds, CSP/SRI and size/Lighthouse budgets; the publication scan covers 335 files.
- Implementation commit `3f226b9dfacbb7c05cb8496278e75f96c3db72f2` passed GitHub full CI run 36277965380 and SHA-pinned CodeQL run 36277965401.
- ADR 0028, the threat model and staging playbook retain `KXRA_EMAIL_ENABLED=false`. No provider credential, real recipient, external send, deployment or publication was used.

## Slice 26 local Stripe reconciliation evidence

- Raw-body Stripe HMAC verification runs before parsing. Only the five subscription lifecycle event types are normalized; unsupported signed events are acknowledged without mutation.
- A dedicated `kxra_billing_worker` is no-login, no-inherit and no-bypass and may execute one private reconciliation function. Browser, authenticated, anonymous and model roles cannot apply provider state.
- Tenant and plan authority come only from existing provider-customer and active TEST price-reference mappings. Stripe metadata, client bodies and model output cannot choose an organization, plan or entitlement.
- All eight documented subscription states are normalized. Only `ACTIVE` and `TRIALING` create effective entitlement periods; past-due, incomplete, expired, paused, cancelled and unpaid states close access because no grace policy is approved.
- Exact replay is stable, changed replay fails, older events are ignored and missing customer/price references fail durably without access. An exact failed event can recover after its missing mapping is reviewed and installed.
- The acceptance loop found and fixed the administrative protected-table count after migration `0065`. The final clean run passed 159 tests, the 65-migration/166-table audit, 41 applicable private browser journeys with five intentional skips, all 14 public journeys in development and optimized production, 2,697-row/15-object recovery, both builds, CSP/SRI and size/Lighthouse budgets; the publication scan covers 342 files.
- ADR 0029, the Stripe threat model and staging playbook retain `KXRA_BILLING_ENABLED=false`. No Stripe credential, provider call, checkout, portal, charge, refund, cancellation, deployment or publication was used.

## Slice 27 local hosted billing evidence

- Customer administrators can request Stripe-hosted test Checkout and Portal sessions from Business Tools only after current identity, selected-tenant, onboarding, legal and organization-admin checks pass.
- PostgreSQL derives the existing Stripe customer and active TEST price. Browser/model input cannot choose customer, tenant, amount, currency, redirect URL or entitlement.
- An organization advisory lock and durable intent reuse one open provider operation and idempotency key. Unresolved requests older than 23 hours require reconciliation.
- The adapter uses fixed Stripe endpoints, rejects redirects/live keys/live responses, pins API version, streams at most 100 KB and validates exact Checkout/Portal response types and hosts.
- The restricted billing worker records the session before its short-lived URL is delivered. A Checkout return grants no access; signed subscription reconciliation remains the only paid-entitlement authority.
- The clean hermetic run passed 162 tests, 66 migrations, the 167-table RLS audit, 41 applicable private browser journeys, all public journeys in both runtime modes, 2,697-row/15-object recovery, both builds, CSP/SRI, size and Lighthouse budgets.
- Implementation commit `dbbe921e87e157cd637edba40089abbdf3fd7e3c` passed GitHub full CI run 36282404005 and SHA-matched CodeQL run 36282404016.
- Billing remains disabled. No real Stripe credential, provider request, session, charge, refund, cancellation, deployment or publication was used.

## Slice 28 local Stripe customer-bootstrap evidence

- A current customer-organization administrator can create the organization's one test billing customer from Business Tools after identity, selected-tenant, onboarding and legal checks pass.
- The request body carries only a UUID. PostgreSQL derives organization, requester and organization name, serializes attempts and persists one provider idempotency key before network activity.
- The adapter calls only Stripe's fixed Customer endpoint with the test key and pinned API version. It sends no email, address, payment method, plan, price or browser-selected authority and strictly validates the returned test customer and correlation metadata.
- The no-login/no-bypass billing worker records the provider ID and unique organization mapping before Checkout is enabled. Ordinary members, anonymous users, another tenant and direct table writes remain denied.
- Final inspection found and fixed a lost-response replay defect: after the worker records the customer, an exact or new client retry now returns the completed intent instead of reporting a conflicting existing customer.
- The clean hermetic run passed 164 tests, 67 migrations, the 168-table RLS audit, 41 applicable private browser journeys, all 14 public journeys in both runtime modes, 2,697-row/15-object recovery, both builds, CSP/SRI, size and Lighthouse budgets; the publication scan covers 349 files.
- Implementation commit `4be3b23f9b816f11c52bcd84f83746e1795b7bce` passed GitHub full CI run 36284168922 and SHA-matched CodeQL run 36284168938.
- Billing remains disabled. No real Stripe credential, provider request, customer, charge, subscription, deployment or publication was used.

## Slice 29 local staging-migration evidence

- Added `plan`, `apply` and `verify` operator commands for the first separately authorized Supabase staging database. The tool accepts only the declared 20-character project, direct or session-pooler port 5432, the `postgres` operator identity and certificate-verified TLS.
- Every one of the 69 ordered migrations is SHA-256 bound. Unknown history, a changed historical file, an unmanaged existing `kxra` schema, source-count drift, a dirty/unpushed branch, Vercel execution or the wrong confirmation phrase fails before mutation.
- Apply uses a session advisory lock, recalculates pending work after acquiring it, commits each migration with its tracking row and resumes from the exact recorded prefix. Anonymous and authenticated application roles receive no access to migration history.
- Verification requires all hashes plus exactly 172 RLS-protected tables with policies and 146 `kxra` functions. Operator-only values are rejected from hosted application profiles.
- The clean hermetic run passed 168 tests, 67 migrations, the 168-table RLS audit, 41 applicable private browser journeys, all 14 public journeys in both runtime modes, 2,697-row/15-object recovery, both builds, CSP/SRI, size and Lighthouse budgets; the publication scan covers 354 files.
- Implementation commit `eeb446ad352891a75f32b0cf42511f287fdedcc5` passed GitHub full CI run 36286028336 and SHA-matched CodeQL run 36286028353.
- ADR 0032, a staging-migration threat model and the exact operator playbook record the boundary. No credential was stored and no hosted database, provider, deployment or publication was touched.

## Slice 30 local canonical-seed evidence

- Added a separate `KXRA-CANONICAL-SEEDS-V1` staging profile bound to every included register file and the clean, pushed phase branch. It runs only after all 67 migration hashes pass.
- The profile imports the fixed KXRA organization, seven source-backed project records, generated project gates/modules and classified operating records. It returns before local fixture identities, legal placeholders, AI/model/budget approvals, routine services, entitlements, active products, billing or provider state.
- Plan/apply/verify use a separate exact confirmation, reject unmanaged data, changed or unknown profiles and content/provenance drift, recalculate state under an advisory lock and commit the import with its tracking row atomically.
- A fresh-database integration test applies the profile twice and proves seven projects plus records exist while 13 sensitive fixture/executable tables remain empty.
- The clean hermetic run passed 172 tests, 67 migrations, the 168-table RLS audit, 41 applicable private browser journeys, all 14 public journeys in both runtime modes, 2,697-row/15-object recovery, both builds, CSP/SRI, size and Lighthouse budgets; the publication scan covers 359 files.
- Implementation commit `12e7704d08cdedd2990efa0112f560e270933b98` passed GitHub full CI run 36287286378 and SHA-matched CodeQL run 36287286351.
- ADR 0033 and the staging seed threat model preserve owner bootstrap, runtime roles, legal approval, product activation and providers as separate steps. No hosted database or credential was used.

## Slice 31 local restricted-runtime-role evidence

- Added a guarded `KXRA-RUNTIME-ROLES-V1` operator after exact canonical-seed verification. It requires the clean pushed phase branch, exact Supabase target, distinct 48–128-character apply-only secrets and a separate confirmation phrase.
- `kxra_app` is an exact `LOGIN`, `NOINHERIT`, `NOBYPASSRLS` role with only `anon` and `authenticated` membership and a 20-connection limit. `kxra_public_ingress` has only `anon` membership and a five-connection limit.
- Apply forces SCRAM-SHA-256 passwords, removes stale bounded memberships before granting them without admin option, clears role settings and refuses takeover if either role owns objects, has direct grants or carries an unknown membership.
- Hosted application preflight now requires the exact login for each application and rejects every operator-only value. Public ingress explicitly selects `anon` inside every transaction in local and hosted execution.
- The clean hermetic run passed 175 tests, 67 migrations, the 168-table RLS audit, 41 applicable private browser journeys, all 14 public journeys in both runtime modes, 2,697-row/15-object recovery, both builds, CSP/SRI, size and Lighthouse budgets; the publication scan covers 364 files.
- Implementation commit `3204078d4dd1d9114e464900c1d4b835866d0c58` passed GitHub full CI run 36289096748 and SHA-matched CodeQL run 36289096738.
- ADR 0034 and the staging runtime-role threat model record the boundary. No runtime credential was generated, stored or used against a hosted database.

## Slice 32 local guarded-owner and hosted-MFA evidence

- Replaced the legacy manual owner SQL with a fail-closed pointer to a guarded `plan`/`apply`/`verify` operator. It requires the exact Supabase project/operator, clean pushed phase branch, canonical seed hash, restricted runtime roles, confirmed Auth UUID/email and an apply-only confirmation.
- Preparation creates one exact active KXRA owner and a non-secret tracking event, rejects any other owner plus partial/conflicting state, and records MFA truthfully as absent or verified. Final verification requires the exact verified provider factor and matching normalized/legacy owner state.
- Hosted Profile controls now use Supabase TOTP enrollment, factor listing, challenge-and-verify and unenrollment. Interrupted KXRA factors can be restarted without accumulating stale factors; QR/manual secrets remain transient and owner factor removal is blocked pending a reviewed recovery process.
- Recent owner authority derives from the signed `aal2` TOTP authentication-method timestamp. Initial password time, absent AMR and malformed provider responses fail closed. Global sign-out must succeed at Supabase before KXRA records provider-confirmed revocation.
- The clean hermetic run passed 184 tests, 67 migrations, the 168-table RLS audit, 41 applicable private browser journeys, all 14 public journeys in both runtime modes, 2,697-row/15-object recovery, both builds, CSP/SRI, size and Lighthouse budgets; the publication scan covers 371 files.
- Implementation commit `f55edff5f2f3151f55ebe75d28e9935a5979f5d7` passed GitHub full CI run 36291392558 and SHA-matched CodeQL run 36291392562.
- ADR 0035, the owner/Auth threat model and exact staging playbook record the bounded pre-MFA preparation window and final verification requirement. No real identity, credential, factor, hosted database, deployment or publication was used.

## Hosted owner preparation and sign-in TLS repair

- Hosted recovery now checks the Supabase `resetPasswordForEmail` result instead of treating every provider response as queued. Provider failures return one non-enumerating temporary-unavailability response; server diagnostics retain only a bounded failure class and numeric provider status, never the submitted email or provider message.
- The staging Supabase allowlist now includes the exact-origin `/reset-password**` pattern required for the signed recovery intent query. A fresh request at 00:49 reached `/recover` and returned the documented project-wide `429: email rate limit exceeded`; the locked built-in provider quota is two authentication emails per hour. No second request was sent after this diagnosis.
- After the rolling provider quota cleared, the owner completed one fresh hosted recovery. Supabase Auth logs show the bounded success sequence at 01:45–01:46: recovery request and mail send, link verification, password update, global sign-out and a successful fresh password login. The authenticated owner workspace then loaded at the stable Preview alias.

- The single staging Supabase Auth identity for `husainkara@hotmail.co.uk` is confirmed as UUID `0d7ff2e1-3d1d-4063-a278-7213a672385c`. The guarded owner bootstrap prepared the matching active KXRA owner record; real password sign-in succeeds. The owner completed KXRA TOTP enrollment, Supabase reports one verified factor and the KXRA Profile reports `ENROLLED`.
- Staging sign-in initially failed before Supabase Auth because the PostgreSQL client parsed `sslmode=require` from `DATABASE_URL` after the explicit TLS options and silently replaced the verified CA configuration.
- Hosted TLS now removes URL-level SSL controls before constructing the pool and supplies the current Supabase project CA plus Node trust roots with `rejectUnauthorized: true`. Credentials and non-SSL connection options remain unchanged.
- A regression test proves a connection URL cannot override the verified certificate object. Safe failure diagnostics expose only host, port, certificate size, hash, subject and fingerprint on the exact TLS-chain error; they never expose connection credentials, certificate content or sign-in input.
- The same verified TLS configuration now protects migration, seed, runtime-role and owner operator commands. The focused database/TLS/configuration suite passes 11 tests and TypeScript checking passes.
- After the owner rotated the database password, Supavisor briefly returned its documented cached-credential failure. A fresh session-pooler connection after the refresh interval passed. Guarded owner verification then confirmed Auth identity, verified MFA, the exact singleton KXRA owner state and the matching non-secret bootstrap event. The password was used once locally and was not retained.
- A fresh hosted account-password sign-in subsequently opened the owner-only operating overview under the server-side MFA gate and rendered all seven canonical project gates. The database password remains separate from the KXRA account password and is not a Vercel runtime credential.
- The first exact 18-probe anonymous acceptance run against commit `b37d30f` failed closed before reaching either application: Vercel Authentication returned only protection-layer 302/401 responses. The redacted FAIL artifact is retained. Both projects already have distinct automation-bypass credentials. The harness now accepts one credential per project without storing either value; a shared cross-project bypass is rejected.
- After both Vercel projects reported Ready for `0472b61`, the corrected protected run passed all 18 probes. It verified OS login and anonymous API boundaries, all required marketing and legal routes, marketing-to-private login separation, absent private APIs on marketing, secure headers, private `no-store`, staging `noindex`, absent permissive CORS and no known fixture/private markers. The PASS artifact contains status, byte count and hashes only; neither bypass appears in it.
- Vercel Preview commit `54168e3` is Ready at the stable phase-branch alias. A disposable invalid identity passed the database rate-limit boundary and reached Supabase Auth, which returned `invalid_credentials`; this proves the previous secure-service failure is repaired without using the owner's password. Commit `4c71384` also makes every invalid-password, suspended and revoked sign-in return the same non-disclosing credentials result.
- The final clean hermetic run passes all 199 database/domain/HTTP/security tests, the 69-migration/171-table RLS audit, 43 applicable private browser journeys with five intentional skips, all 14 public journeys in development and optimized production, database/private-object restart, a 2,710-row/15-object empty-target restore, both builds, CSP/SRI, build budgets, artifact exclusion, a 389-file publication/secret scan and optimized Lighthouse budgets. Real owner recovery, password login, TOTP enrollment and guarded final verification now pass; hosted owner/partner isolation acceptance is the next checkpoint.

## Hosted legal-gate and connection-pool checkpoint

- The invited PROJECT-002 partner completed onboarding steps 1–7. Step 8 found zero active approved agreements and recorded no acceptance. ADR 0041 supersedes the earlier requirement to block in this state.
- Migration 0073 and the Access Review UI now permit continuation with zero active approved agreements. A future explicitly approved required agreement still closes access until exact-version acceptance.
- Live verification exposed one transient `EMAXCONNSESSION` failure because the Vercel application was using Supavisor session mode with a 15-client pool while each serverless instance could retain ten clients. The Vercel runtime pool is now bounded to one client with five-second connection and idle limits.
- Supabase's transaction pooler on port 6543 is the selected serverless runtime endpoint. Operator and migration connections remain on direct/session mode.
- The branch-scoped OS Preview `DATABASE_URL` now uses the same restricted `kxra_app` role through Supabase's transaction pooler on port 6543 with `sslmode=verify-full`. No Production environment variable was changed.
- Reviewed commit `4ef52ea447d0ef094cc8942a29cc9efe743549ea` passed GitHub CI run `36633056144` and SHA-matched CodeQL run `36633056141`, then redeployed as Preview deployment `Ba8ijYpKGA2EW3roAGUYYvUstMLk` and reached `Ready`. Three consecutive stable-alias onboarding reloads completed without an application error or `EMAXCONNSESSION`; access remained fail closed because the controlled identity was no longer eligible to repeat onboarding. The deployment log reported zero warning, error or fatal events during the check.
- Approved release documents and policies remain release blockers, but NDA is not currently required. No placeholder may be activated to complete onboarding or release.

## Publication boundary

Only application code, engineering documentation and minimum classified seed records required by the platform may enter the repository. Original Word/text sources, private Genesis research, the private business pack, archives, `.runtime`, credentials, screenshots, traces, databases/object backups and generated test artifacts remain excluded.

## Production domain and exact-commit release — 6 October 2026

- Namecheap now preserves the existing mail records and routes web traffic with `A @ -> 216.150.1.1`, `CNAME www -> 9615c6c50afd3064.vercel-dns-016.com.` and `CNAME app -> 6300ef1703722cdf.vercel-dns-016.com.`. Cloudflare and Google public DNS return the expected records.
- The previously verified production artifacts were first promoted to establish current production aliases. Commit `395a1509d37159916050638e75925e0437d607f5` then passed GitHub CI run `37399310301` and CodeQL run `37399310235`; both dependency audits report no vulnerability.
- Exact-commit production deployments are OS `dpl_GGxucawiGLuBX6WYmCjMDhM4ujxK`, marketing `dpl_BZSuJJKDTkuDfhgg3Ncvdg4GKQnN` and email worker `dpl_8NBG1fSCA65PV87mYJhHsWGgFR3D`. All three reached `READY`. The local Vercel link was restored byte-for-byte to `kxra-os-staging`, and the Git working tree remained clean before this documentation update.
- `https://app.kxra-group.com/login`, `https://kxra-group.com` and `https://www.kxra-group.com` return `200` with HTTPS and the expected security headers. Anonymous `/api/context` returns `401`; anonymous `/os` returns `307` to `/login`.
- Production marketing rejects a wrong-origin enquiry with `403` and a malformed correct-origin request with `400`. A valid synthetic production contact returned `202` with receipt `8e37b4d2-43b4-48a6-9dce-9e399319f807`; it is explicitly test evidence and requires no response.
- The private email-worker root remains unavailable and returns a no-indexed `404`; provider delivery stays disabled. Billing, email, AI, WhatsApp, Storage and telemetry are not live.
- Production Supabase Auth still has no users. The invitation dialog is prepared for the intended owner identity, but no account or email has been created without the required action-time owner confirmation. After invitation acceptance, use the guarded production owner operator and complete MFA before authenticated production acceptance.

## Preview public-ingress acceptance checkpoint — 3 October 2026

- The Preview-only Vercel rule `KXRA enquiry observation` is active in log mode for exact `POST /api/enquiries` traffic. It cannot block requests and does not target Production.
- The public form now has a safe native `POST /api/enquiries` action with hidden route fields, preventing an unhydrated browser from placing enquiry fields in a URL query. The enhanced JavaScript path retains JSON submission, idempotency and visible success/failure states.
- Bounded runtime diagnostics classify configuration, connection and transaction failures without logging a connection string, password, certificate body, enquiry content or client address. The diagnostic contract is covered by a disclosure regression.
- Preview initially failed at TLS verification even though it received the official Supabase Root 2021 certificate, the expected session pooler, the custom pooler username and `verify-full`. The route had passed URL-level `sslmode` alongside an explicit CA object; node-postgres URL parsing replaced the verified CA settings. Public ingress now removes URL-level SSL controls before supplying the certificate-verifying SSL object, matching the private OS connection path.
- The corrected deployment `dpl_3YtRnnXwEZokXchG6n3LX2foYySX` is Ready. An owner-approved synthetic request returned `202 Accepted` with receipt `46d33e37-7a02-4b2b-bc13-29a130cbf069`. Independent Supabase inspection found exactly that `CONTACT` record with `UNVERIFIED` status and `/contact` source path.
- The complete final hermetic contract passes 234 core tests, 80 migrations, 172 protected-table checks, 43 applicable private browser journeys with five intentional skips, both 18-journey marketing runs, restart and empty-target restore, all three builds, CSP/SRI, budgets, artifact/secret scans and Lighthouse performance/accessibility 1.00.
- Vercel CLI requests use deployment-protection automation bypass and therefore were not used as edge-rule evidence. Ordinary protected-browser attempts produced 12 `Log` observations under the exact Preview rule and host; none were blocked. This checkpoint is complete. Production and `main` remain untouched.

## Hosted staging partner-invitation checkpoint

- On 29 September 2026 the verified owner used a fresh password-plus-TOTP session to create one 24-hour staging invitation for the owner-controlled `h***@icloud.com` acceptance identity.
- The invitation grants viewer access to PROJECT-002 only. No other project grant or partner account exists.
- PostgreSQL recorded the invitation as `PENDING`. `KXRA_EMAIL_ENABLED=false`, so no external email was sent and the partner cannot redeem this delivery version. After the reviewed Resend worker is connected, the owner must use **Resend with new link** to rotate the delivery token and send the controlled invitation.

## Isolated transactional-email worker checkpoint

- Added a third independently built Next.js application at `apps/email-worker`. Its operational routes are a bodyless `POST /api/process`, protected by a 64–128 character base64url bearer secret and timing-safe digest comparison, and a raw-body `POST /api/webhooks/resend`, protected by the Resend signature. The public root remains unavailable.
- Added a `transactional-email` staging capability profile. It requires certificate-verified TLS, the exact private worker/OS origins, restricted login `kxra_email_runner`, email encryption, trigger and Resend webhook secrets, a Resend sending key and a sender under `mail.kxra-group.com`. It rejects OS, public-ingress, billing, AI, telemetry and unrelated provider authority. The OS profile rejects the Resend sending and webhook secrets.
- Added guarded `staging:email-role:*` operators for the exact no-inherit/no-bypass/no-ownership worker login and capability membership, plus HTTP, configuration and role-state attack tests. OS and marketing preflights explicitly reject worker authority and the Resend credential.
- The clean hermetic contract passes 209 database/domain/HTTP/security tests, the 69-migration/171-table RLS audit, 43 applicable private browser journeys with five intentional device-specific skips, all 14 public journeys in development and optimized production, restart persistence, a 2,710-row/15-object empty-target restore, all three builds, CSP/SRI and size/Lighthouse budgets, artifact exclusion and the 407-file publication/secret scan. Remote CI remains to be recorded for the implementation commit.
- Vercel project `kxra-email-worker-staging` is connected to `apps/email-worker`. Its commit `49ddc9e31ec3671823deffdbb6b87a9093460118` Preview is Ready with branch-only restricted database, encryption, trigger, Resend sending and Resend webhook credentials. The corresponding OS Preview is also Ready and has no worker database, trigger, sending or webhook authority.
- The first attempt after an older owner session failed closed with `RECENT_MFA_REQUIRED` and created no invitation. A fresh password-plus-TOTP sign-in satisfied the 15-minute owner step-up boundary.
- The hosted Partners screen incorrectly described all environments as using the local fake outbox. The UI now derives and displays the actual delivery mode: local fake capture, configured provider queue or disabled hosted delivery.
- Partner redemption, first-private-access legal denial, PROJECT-002 visibility, crafted/cross-project denial and revocation remain unproved. Exact customer documents remain incomplete and placeholders cannot be activated; solicitor approval is no longer a universal blocker under ADR 0044.

2026-10-01 — Recorded the owner's decision that solicitor approval is not a universal release dependency for customer documents. ADR 0044 requires exact, versioned and owner-approved Terms, Privacy, Cookie, applicable data-processing and Custom Project documents that match implemented product and data flows. Independent legal review is optional and risk-based; regulated project-specific hard stops remain unchanged. Updated public legal/pricing copy, current playbooks, the platform review and handover, and marked conflicting requirements in the historical Phase Completion Brief as superseded. Added a browser regression preventing the generic solicitor gate from returning. The complete hermetic contract passes 219 core tests, 74 migrations, 172 protected-table checks, 43 applicable private browser journeys with five intentional skips, both 18-journey marketing runs, restart/restore, all three builds, CSP/SRI, artifact/secret scans, budgets and Lighthouse. No placeholder was activated and no production release was authorized.

2026-10-01 — Researched comparable official product pricing and accepted ADR 0045: £29 per organisation per month or £290 per year for the founding KXRA subscription, with custom projects and high-cost usage separate. Updated the disabled reviewed public snapshot and pricing route. Added migration 0075 so owner approval, rather than a legal-review field, is authoritative for approved customer documents while preserving immutable historical evidence. The clean hermetic contract passes 219 core tests, 75 migrations, 172 protected-table checks, 43 applicable private browser journeys with five intentional skips, both 18-journey marketing runs, restart/restore, all three builds, CSP/SRI, budgets, artifact/secret scans and Lighthouse. Hosted migration, exact plan limits, tax/commercial policy, production Stripe and release evidence remain open.

2026-10-01 — Applied migration 0075 to the authorized Supabase staging project through the authenticated SQL Editor after the credential-based operator path was rejected. The migration transaction returned `Success. No rows returned.` A separate guarded transaction verified all three owner-approval columns, the validated owner-evidence constraint, normalization trigger and function, and zero incomplete approved records before inserting the exact migration ledger entry. The ledger binds `0075_owner_approved_legal_documents.sql` to SHA-256 `85e103d36858161c632db520547f836abb9aa31a081eac806719f9cba5ab5ef7` and source commit `bc6120ca6fa5c2d2aa57f64fcb8f3e6cae95f33c`; that transaction also returned success. No production database was touched and no database credential was stored in Codex, Git or an application environment.

2026-10-01 — Accepted ADR 0046 and implemented the exact founding-plan contract: £29 monthly or £290 yearly, Brand Studio access, 120 generated creative variants and 120 reviewed exports per month, with no rollover. Added a guarded staging operator that accepts only two distinct Stripe TEST price IDs, the exact staging project, a clean pushed phase branch and an apply-only confirmation; it rejects existing mismatches and activates both intervals plus deterministic feature limits in one transaction. The disabled public pricing snapshot now states the exact limits and still excludes Ask KXRA, generated media, high-cost research, integrations and custom delivery. The complete hermetic contract passes 222 core tests, 75 migrations, 172 protected-table checks, 43 applicable private browser journeys with five intentional skips, both 18-journey marketing runs, restart and 3,014-row/15-object empty-target restore, all three builds, CSP/SRI, budgets, artifact/secret scans and 1.00 tested Lighthouse performance/accessibility. Stripe products, tax/cancellation/refund/grace policy, approved customer documents and release evidence remain required before checkout or sales.

2026-10-01 — Created the Stripe Sandbox product `prod_VMHTknMmr7LV1r`. The approved tax-exclusive recurring prices are `price_1ULYzlC84VkhhIRziFf99Grl` (£29 monthly, default) and `price_1ULYyIC84VkhhIRza8JkYHz5` (£290 yearly). Superseded automatically tax-inclusive monthly price `price_1ULYv0C84VkhhIRzivfFjr42` is archived with zero active subscriptions. Migration `0076_brand_studio_catalogue_seed.sql` installs only the deterministic Brand Studio catalogue/version contract already used by canonical seed logic; no identity, fixture entitlement or provider authority is imported. It is applied to authorized Supabase staging and ledgered at SHA-256 `cfa889bc6b3d3a75e16c277a3b313d99abc6e75bbc2ae432e471187309444cf7` against source commit `ebba44953ec2ee813844ce7ecc5aa5f57a409ad4`. Hosted verification proves 76 exact migrations, 172 RLS-protected tables, 146 exposed functions, one active Brand Studio tool and one active version. The founding plan is active with one plan, two versions, six feature rows and the two approved TEST price references. The exact implementation SHA passes the full local hermetic contract: 222 core tests, 76 migrations, 172 protected tables, 43 applicable private browser journeys with five intentional skips, both 18-journey marketing runs, restart and 3,015-row/15-object empty-target restore, all three optimized builds, 72 CSP hashes, 129 SRI records, budgets, a 439-file artifact/secret scan and Lighthouse 1.00 performance/accessibility. GitHub CodeQL run `36803453320` and full CI run `36803453498` both pass. Checkout and sales remain disabled pending owner-approved cancellation/refund/grace policy, exact customer documents, restricted billing-worker Stripe configuration, complete staging billing acceptance, WAF and release evidence.

2026-10-01 — Added the exact five-document customer pack as an owner-review draft: Terms, Privacy, Cookie, Data Processing and Custom Project terms. The draft is machine-readable, rendered on script-free public review routes and explicitly cannot be accepted or used for live sales until the owner approves the exact version and hash. ADR 0047 proposes the business-only founding policy: no launch trial, cancellation at period end, bounded refund remedies, a seven-day failed-payment grace period, up to 30 days of read-only recovery and 90 days plus 35 days of backup expiry for ordinary customer content. The acceptance loop found and fixed a production CSP expansion from 9,549 characters; the final script-free document routes use 64 exact hashes and a 3,717-character CSP. Local evidence passes 223 core tests, 76 migrations, 172 protected-table checks, 43 applicable private browser journeys with five intentional skips, all 18 development marketing journeys, restart/restore, all three builds, CSP/SRI, budgets, artifact exclusion, optimized desktop/mobile legal-route checks and a 454-file publication/secret scan. Implementation commit `b0ca8fa1d1e0a0cd14f2a78d10b8ba40d6bfcb46` passes fresh GitHub full CI run `36861911207` and SHA-matched CodeQL run `36861911192`. Publication and checkout remain disabled.

2026-10-01 — Recorded the owner's exact approval of customer-document pack version 1 at SHA-256 `8277d2cbad017feaf4fea238d9eecedd1e7cfff0aaab6fa80fca5a239a8783a9`, accepted ADR 0047 and recorded KXRA as not VAT registered. The byte-frozen source remains unchanged; a separate approval manifest binds all five deterministic document hashes, database versions and applicability. Added a guarded, exact-project staging operator that rejects dirty/unpushed code, wrong authority, changed content, unmanaged conflicts and unexpected active requirements. Terms and Privacy are mandatory only for customer memberships; Cookie is a notice, Data Processing and Custom Project terms are applied when relevant, and NDA remains parked. Public legal and pricing copy now reflects the approved state while checkout and publication remain disabled. The complete clean hermetic contract passes 226 core tests, 76 migrations, 172 protected-table checks, 43 applicable private browser journeys with five intentional skips, both 18-journey marketing runs, restart and 3,014-row/15-object restore, all three builds, 64 CSP hashes, 101 SRI references, build/artifact/secret gates and Lighthouse performance/accessibility 1.00. Hosted staging import is complete; release-manifest binding remains pending.

2026-10-01 — Began bounded Stripe staging activation. Migration 0077 changes release readiness to inspect explicit owner-approval evidence rather than the deprecated reviewer compatibility marker; the required five-document set remains Terms, Privacy, Cookie, Data Processing and Custom Project, with NDA parked. Added a guarded `kxra_billing_runner` operator and OS staging profiles for test-only subscription billing, including a combined email-and-billing profile. The focused 32-check release/billing suite passes. The complete hermetic contract also passes: 231 core tests, 77 migrations, 172 protected tables, 43 applicable private browser journeys with five intentional skips, both 18-journey marketing runs, restart, a 3,014-row/15-object empty-target restore, all three builds, CSP/SRI, budgets, artifact/secret scans and Lighthouse performance/accessibility budgets. Vercel inventory confirms the current OS Preview has no Stripe or billing-worker credentials yet, so checkout remains safely disabled until the restricted role, Stripe test portal/webhook and exact branch variables are configured and accepted.

2026-10-01 — Applied the approved customer-document pack to the authorized Supabase staging project through the connected administrative database channel. Preflight proved the expected 76-migration schema with zero target documents, zero active requirements and zero incomplete approved rows. The transaction used an advisory lock and rejected prior target rows or unexpected requirements. Post-commit verification recomputed every rendered-content SHA-256 in PostgreSQL and returned five of five exact approved documents, two of two exact active customer requirements and two active requirements in total. Production, checkout and customer charging remain disabled; release-manifest binding and end-to-end Stripe test acceptance are next.

## Hosted invitation link compatibility repair

- The first controlled PROJECT-002 invitation reached the provider `DELIVERED` state, but the recipient's email handoff removed the URL fragment before KXRA loaded. Hosted request evidence showed `GET /join` followed by `/join/account` with no exchange request. PostgreSQL confirmed the invitation remained sent, current, unexpired and unused.
- Delivery version 3 used `/join?token=...`. Provider inspection confirmed that exact query link was present in the delivered message, and the Resend domain has click tracking disabled. The recipient opened it in iPhone private browsing, but hosted evidence again showed no exchange request. The working diagnosis is mobile link-tracking protection removing the query parameter; this is an inference from the complete provider and request evidence.
- New invitation emails use `/join/<one-time-token>`. The dynamic route removes the bearer from browser history immediately before exchange, retains legacy query and fragment compatibility, and keeps all join responses private, uncached and `no-referrer`. The bearer can appear in the initial hosting access path, so it remains single-use, short-lived and must never be logged by KXRA application code.
- Inspection of delivery version 3 necessarily exposed its bearer to an operator tool. That delivery is treated as compromised and must be replaced with **Resend with new link** before any further redemption attempt.
- The clean hermetic contract passes 214 database/domain/HTTP/security tests, 69 migrations, 171-table RLS verification, 43 applicable private browser journeys with five intentional skips, all 14 public journeys in development and optimized production, restart/empty-target restore, all three builds, CSP/SRI, artifact/publication/secret scans and optimized Lighthouse budgets.
- Regression coverage proves the initial navigation is the only browser request containing the query token and that it does not appear in later requests, history, console, local storage or session storage.
- The clean hermetic contract passes 213 database/domain/HTTP/security tests, the 69-migration/171-table RLS audit, 43 applicable private browser journeys with five intentional skips, all 14 public journeys in development and optimized production, database/private-object restart, a 2,710-row/15-object empty-target restore, all three builds, CSP/SRI and size/Lighthouse budgets, artifact exclusion and the 409-file publication/secret scan.
- A replacement delivery and hosted redemption/isolation acceptance remain required after the repaired Preview is Ready. No production deployment was made.

## Hosted verified-email continuation repair

- The controlled PROJECT-002 identity completed Supabase email confirmation, but a mobile confirmation handoff could not restore the PKCE browser session and returned to the generic sign-in failure page. Supabase remained authoritative: the identity was confirmed while the invitation was still current, sent and unredeemed, with no profile or project membership created.
- Hosted password sign-in and hosted MFA completion now resume an existing encrypted join intent through `/join/finish`. A confirmed invited identity returning to `/join/account` without a profile also resumes the same database-authorized redemption path. Callback failure copy states that verification succeeded and asks for password sign-in; it does not create access or weaken invitation checks.
- TypeScript, focused authentication contracts and an optimized OS production build pass. A standalone full test command was stopped after the existing non-hermetic local database showed accumulated fixture rows; the clean disposable CI contract remains required on the implementation commit.
- Hosted recovery then exposed a second pre-redemption edge: Supabase accepted and verified the recovery link, but KXRA correctly had no profile yet and the confirmation route rejected the password change. Migration 0071 adds a private, authenticated-only eligibility check requiring the exact verified email, an unredeemed active invitation and a consumed one-use signup challenge, while also requiring that no profile exists. It grants no membership or project context.
- The hosted reset route uses that check only for the temporary invited/no-profile state. Existing profiles retain suspension/revocation and security-event checks. Provider global sign-out remains mandatory after the password change.

## Immersive public landing-page checkpoint

- Reworked the public home page around the owner-supplied visual references: obsidian surfaces, restrained champagne-gold light, architectural frames, circuit-line detail and oversized editorial type. The reference images remain design direction only; their watermarks, malformed generated text, invented people and unsupported claims were not used.
- Added a four-chapter camera-depth journey through professional services and technology, property and hospitality, retail/e-commerce and health services, and mobility/media/controlled AI. A lightweight scroll controller moves chapters through the viewport in depth without a Three.js runtime or paid generated media.
- Progressive enhancement preserves all four chapters as ordinary readable content without JavaScript. Reduced-motion users receive the static layout. Desktop, mobile, 320px reflow, 200% text, landmarks and horizontal-overflow boundaries are covered by browser tests.
- The clean hermetic contract passes 219 database/domain/HTTP/security tests, 74 migrations, 172 protected-table checks, 43 applicable private browser journeys with five intentional skips, all 16 public marketing journeys in development and optimized production, restart persistence, a 3,014-row/15-object empty-target restore, all three builds, CSP/SRI, build budgets, artifact/publication/secret gates and Lighthouse. Mobile home performance and accessibility both score 1.00, with 1,901ms LCP, 0 CLS and 43ms TBT.
- Higgsfield is not required for this implementation and no billable generation was made. The existing guarded Seedance example remains available for a later approved cinematic asset pass. Production and `main` remain untouched.

# 2026-10-05 — Production foundation operator

Implemented a guarded production bootstrap operator for the empty `KXRA Production` Supabase project. After the separately guarded 82-migration initializer, it imports the exact canonical seed, installs the approved customer-document pack and creates four distinct least-privilege login identities for the private OS, public ingress, email worker and billing worker. It is fixed to project `lhbgeucifxxcdoyrnesf`, requires the exact clean pushed source commit, verified TLS, four generated non-reused passwords and an exact apply phrase. Plan and verify modes do not require role passwords. No production credential was read, stored or used and no hosted mutation occurred.

The clean hermetic contract passes 248 database/domain/HTTP/security tests, the 82-migration/174-table RLS audit, 43 applicable private browser journeys with five intentional device-specific skips, both 18-journey marketing runs, restart and 3,037-row/15-object empty-target restore, all three builds, exact CSP/SRI, asset and Lighthouse budgets, artifact exclusion and the 486-file publication/secret scan. The focused production guard suite passes 7/7 tests.

# 2026-10-06 — Production infrastructure checkpoint

The owner-authorized production foundation is now installed in the isolated `KXRA Production` Supabase project `lhbgeucifxxcdoyrnesf`. SSL enforcement is enabled. Guarded migration and bootstrap verification completed with the full schema, row-level security, twelve canonical project/register records, the approved version 1 customer-document pack and four separate least-privilege application identities. Supabase Auth is configured for `https://app.kxra-group.com` and its callback and password-reset routes. No credential value is stored in Git or this record.

Three isolated Vercel production projects now exist for KXRA OS, the marketing site and the email worker. Their project roots, Next.js build settings, production origins, public Supabase browser configuration and private database credentials are set by environment. Billing, email delivery, AI, WhatsApp, storage and telemetry remain explicitly disabled until each live integration passes its own acceptance checks.

The first domain-free production deployment attempt stopped locally before upload because the Vercel client encountered a PostgreSQL socket inside `.runtime`. A repository-level `.vercelignore` now restricts deployment input to application source, shared packages and the three build wrappers. The production-artifact verifier fails when that boundary is absent or loses a required private/local exclusion. Local builds and the artifact/secret checks pass after the repair. The exact repair commit must pass GitHub CI and CodeQL before domain-free production deployments are retried; custom domains remain unassigned until hosted acceptance passes.

Commit `043ad7669a7a42c55cc2e2350aa83e4e9ed65616` passed GitHub full CI run `37390644891` and CodeQL run `37390644966`. Domain-free production deployments then proved that KXRA OS and the email worker build successfully and are `READY` behind Vercel Authentication. Marketing failed before promotion because Vercel adds a `?dpl=` cache marker to hosted static-script URLs while the SRI manifest is keyed by the immutable asset path. The SRI application now removes query/fragment metadata before lookup and still fails closed when the underlying asset is absent. A Vercel-shaped production marketing build, the exact CSP/SRI verifier, deployment-artifact scan and secret scan pass locally after the repair. All three services require one same-commit redeployment after exact-SHA CI and CodeQL pass.

## 2026-10-08 — Cinematic home page and first-recurring-revenue experiment

The owner paused the production invitation and requested a full landing-page depth journey plus a realistic recurring-income plan. New owner constraints: no dependence on previous work, no buyer network, 2–4 hours daily, target £10,000 MRR. These are planning inputs, not evidence of customers or revenue.

Implemented one continuous home-page camera journey with an original perspective-projected architectural canvas, navy/charcoal/gold palette, serif typography and accessible HTML chapters. All home-page content now participates in the journey. Scroll is native and reversible; chapter buttons, a reading toggle, live reduced-motion preference changes, short-viewport/text-zoom fallback and inactive-link isolation are included. No generated reference text, watermarks, invented proof or client imagery was reused. No paid generation or new dependency was required. The phone header is compact on the home page; other page layouts retain their styles.

Fixed failures found during inspection: inherited legacy journey styles distorted the new composition; desktop short-view content exceeded its stage; the phone header consumed excessive height; the development indicator intercepted a chapter control. The new styles use an isolated namespace, adjusted spacing and a compact mobile header. Development indicators are disabled for predictable local interaction.

Validation: TypeScript and optimized double-pass marketing build pass; 18 selected production-mode public browser tests pass across desktop/mobile, including all public routes, legal/pricing, depth reversal, active/inert chapters, viewport text fit, dynamic reduced motion, reading mode, 320px reflow, 200% text and no-JavaScript fallback. CSP verifies 64 exact inline hashes and 102 SRI references. Home JS/CSS is 114.1 KiB gzip, below the 140 KiB budget. Lighthouse mobile home: performance 0.99, accessibility 1.00, LCP 2011ms, CLS 0, TBT 2ms; desktop contact 1.00/1.00. Marketing source boundary and the existing disabled publication snapshot checks pass. Database/form-persistence and private-platform suites were not rerun for this presentation-only change.

Private deliverables are in ignored `.runtime/revenue-sprint/`: execution-blueprint.html, sample-pack.html, prospect-tracker.csv and deterministically calculated economics.json. The research-backed hypothesis is a £500 property-content pilot followed by a separately scoped £1,000/month service. Supplier offerings demonstrate category competition, not KXRA demand. The plan specifies 60 qualified contacts over ten working days, paid-pilot and renewal gates, capacity/economics assumptions, scripts and stop criteria. It is not an approved public pricing change. The sample is fictional and includes creative cards, captions and a storyboard, not a finished client video.

No production deployment, account invitation, credential operation, customer outreach or billing change occurred. Existing £29 subscription/legal terms are unchanged. Source reference images remain untracked and private. This work is local and uncommitted pending review; do not describe it as already published.

## 2026-10-08 — Authorised marketing release and photo-video tool

Owner explicitly authorised publishing the new landing page and adding client-image video creation. Implemented public Video Studio with local-only image processing, captions, ordering, portrait/landscape export, rights confirmation, cancellation and download invalidation. Six desktop/mobile Chromium browser tests pass, including actual playable export and absence of photo POST requests. TypeScript, marketing build, source boundary, publication snapshot, CSP and bundle budgets pass. The new video sample is a real export from fictional original illustrations. No paid API generation was needed. Removed the stale public footer saying publication is disabled; underlying feature/provider gates are unchanged.

Prepared ten sourced Greater Manchester research prospects and personalised unsent email drafts, plus discovery, intake, draft work order, production/approval checklist, delivery/renewal messages and validation metrics in the private launch pack. Demand, budgets and buyer authority remain unverified. Public £29 software pricing is unchanged; £500 pilot and £1,000 retainer remain private validation proposals.

Release commit, CI and hosted verification are pending; do not yet describe this revision as live. Private OS onboarding/integration gates remain separate.

Release verification update: commit `fed9966` passed the complete disposable application/database/browser/restore/build suite and CodeQL, but GitHub's final dependency audit detected newly reported Next.js and sharp vulnerabilities. Updated all existing workspace Next.js minimums to 15.5.27 and the lockfile to sharp 0.35.5 while retaining PostCSS 8.5.28. `npm audit` reports zero vulnerabilities after deduplication. The earlier optimized export stall was fixed by replacing display-animation scheduling with a bounded render interval; removing the final photo now clears its canvas. Final video acceptance passes on desktop/mobile Chromium. Publication awaits verification of the patched commit.

## 2026-10-08 — Marketing release live

Runtime source `0b35187e051b16a8548a640a4911ead706be00df` passed full GitHub CI `37824449616` and CodeQL `37824449557`, including both dependency audits with zero reported vulnerabilities. Evidence: 250 automated tests, 82 migrations/174 protected-table checks, 43 private browser journeys with five intentional skips, 28 development and 28 optimized public browser journeys, persistence/restore, builds, source/secret/CSP/bundle and Lighthouse gates.

Vercel marketing deployment `dpl_3V4eb6sus2QUoGJhFPTb2VyGpzxw` was built from an isolated archive of that exact commit and promoted after the gates passed. https://kxra-group.com now serves the cinematic home and `/video-studio`. Hosted checks confirm security headers and byte-identical sample media. Post-promotion browser acceptance passes all six video tests and eight cinematic interaction tests across desktop/mobile Chromium. An additional live synthetic-photo export produced a playable 720×1280 video with no page errors. A preliminary `networkidle` wait timed out; readiness/interaction checks and subsequent actual playback passed. No authentication-protection settings were disabled.

This release completes the public redesign and local-device video workflow, not the private production OS onboarding or paid provider integrations. Browser-native export is silent and device-local, not persistent cloud upload or generative walkthrough creation. Physical Safari/iOS testing remains unverified. No emails were sent, no client demand/revenue is claimed, and no Higgsfield credits were spent. The private prospect/document pack and original reference PNGs were excluded from Git and deployment. Source remains on `codex/phase-2-completion`; no main merge was performed.

## 8 October 2026 — real-property sample continuation

- Read-only production query confirms zero Auth users and zero Storage buckets in `lhbgeucifxxcdoyrnesf`. Authenticated customer onboarding and saved cloud video projects are not complete. Do not infer readiness from the published marketing site.
- Requested the listing URL and photo-rights confirmation. Rightmove terms prohibit automated collection and restrict reuse; obtain authorised originals from the agency/photographer before producing and publishing a real-property sample. No listing photographs downloaded or published.
- Private permission email, asset-evidence checklist, 20-second production brief and sample acceptance criteria are saved in `.runtime/revenue-sprint/property-photo-permission.html`; no email sent. Existing fictional sample remains honestly labelled. No Higgsfield spend needed for faithful photo sequencing.
- Production owner invitation remains paused pending explicit answer to the pending question. Existing live marketing is preserved.
- Live Video Studio recheck: all six desktop/mobile-sized Chromium tests passed, including playable export, no photo POST, invalid-file rejection and cancellation. Initial sandbox browser launch was blocked; rerun outside that restriction passed. Physical iOS/Safari is not verified.


## 12 October 2026 — Business Improvement Sprints implementation checkpoint

- Added a public Business Improvement Sprints catalog and structured assessment intake: Decision Review from £250, Improvement Sprint from £750, and separately scoped implementation. Prices are launch hypotheses; no proven customer demand or revenue is claimed. Existing subscription pricing is preserved.
- Reused the existing protected custom-project request/proposal/payment-evidence/milestone system. Added database-authorised owner draft preparation, private package selection, state-derived next steps and authenticated plain-text delivery downloads. Draft preparation does not issue a proposal or execute an AI call.
- Supporting service specification, owner playbook, delivery template, commercial-validation experiment, automation/security boundaries, Higgsfield production brief and acceptance checklist are in docs/business-sprints/. ADR 0053 records the scope.
- Production owner setup was authorised for husainkara@hotmail.co.uk. The Auth invitation was sent and email confirmation was observed, but there is no active owner profile/membership yet. The user reported that initial account setup rejected the address/password. A guarded local provisioning helper is prepared, not executed. Password entry and MFA remain user actions.
- Higgsfield API spend is authorised up to £25 total. The first artwork request did not produce an output; a read-only API authentication check returned 401. The private request ledger remains preserved to prevent blind resubmission. User reports the API key page only offers Copy ID. A new-key dialog is open because the secret is shown once on creation; the local form saves credentials without claiming connection verification. No generated artwork or actual billed cost is confirmed.
- First full verification run passed the new private sprint browser journey but exposed test rate-limit contention in optimized public-form retry tests (HTTP 429). Isolated the new synthetic browser identity while preserving application rate limits. A fresh full suite is running; do not infer a final pass before its completion.
- No production deployment or hosted data mutation was performed at this checkpoint. Current workspace instructions prohibit production deployment and external sends. The source reference PNGs and ignored local credentials/research remain private. Live one-off card payment, automated settlement, hosted customer onboarding and connected AI/email/Storage remain unfinished; current project payment evidence is manual.


## 13 October 2026 — exact Higgsfield SDK example verification

Read the official SDK and Seedance 2.5 model documentation again. The TypeScript/npm example is now available at scripts/higgsfield-example/index.ts through the existing higgsfield:seedance:example command. It uses the requested sunset prompt, duration 5, 720p and 16:9, with the official server-only subscribe method. Native Node environment loading avoids another package. Credentials remain ignored and are never printed.

The authorised example was actually run. It failed with AUTHENTICATION_REJECTED and returned no video URL; no successful setup or artwork is claimed. The local private ledger records the rejection and blocks accidental repeat submissions. A newly created API key ID plus its one-time secret must be saved through the local form; Copy ID alone is insufficient. API funding may also be required (last observed API balance $0). The approved total generation spend remains £25, not a recurring subscription.

Final full platform verification is still running; its 252 domain/database/HTTP/security tests currently pass. Exact final browser/build results remain pending. No production release is authorised by the current workspace instructions.


### Final local verification — 13 October 2026

Full isolated CI completed with exit 0: 252 domain/database/HTTP/security tests; migration/RLS verification of 82 migrations and 174 protected tables; 44 private browser journeys passed, six intentionally skipped; 32 public browser journeys passed in each of development and optimized modes. Builds, artifact/source boundaries, dependency and secret checks, persistence/restore and CSP/SRI passed. Lighthouse: mobile home performance/accessibility 1.00/1.00 (LCP 1660ms, CLS 0, TBT 43ms), desktop contact 1.00/1.00. These scores cover tested routes, not every page or physical device.

The exact SDK example entry point was reorganised after CI started; a separate TypeScript check passed and the authorised example was run, producing AUTHENTICATION_REJECTED rather than video output. This external integration remains incomplete. The user must create a fresh Higgsfield API key and save both ID and one-time secret locally. Review the preserved private rejection ledger before a deliberate retry. No code/docs were committed, pushed or deployed during this checkpoint; live pages retain their earlier runtime. Owner provisioning, MFA, production customer flows and live one-off payments remain separate unresolved dependencies.


## 15 October 2026 — Higgsfield single-field credential clarification

Owner reports that key creation displays one API key with no separate secret. Official authentication/SDK documentation still specifies ID:secret; do not assume separate UI fields or ask the owner to duplicate an ID. The local entry form now asks for the whole copied credential unchanged, trims whitespace, validates the documented pair without displaying/logging values, and explains a mismatch without overwriting the saved credential. Authentication remains unverified; no new generation, spend or deployment occurred.


## 15 October 2026 — Higgsfield credential accepted; sample moderated

The owner saved the complete copied credential through the loopback-only form. No value was read into conversation, displayed, logged or committed. Read-only status authentication no longer returned 401 (404 for the deliberately nonexistent request). Preserved the previous AUTHENTICATION_REJECTED example ledger and made exactly one new authorised SDK example request with the original sunset prompt, duration 5, 720p and 16:9.

The provider returned terminal status `nsfw`, request ID `68a96053-9691-42aa-b172-5c0f2c522754`, and no video URL. Credentials are accepted, but the requested successful video-generation verification is not complete. Do not claim generated artwork, playable output, or successful Seedance setup. No automated retry or further generation was submitted. Provider billing/refund status is unknown; do not assume the moderated request was free. The total approved budget remains £25. Further investigation should use the existing request record, not repeat chargeable submissions. No top-up is requested on the basis of this moderation result.

Current source changes remain local and undeployed. Previously recorded full local platform CI results stand; this provider-only check does not establish production onboarding or payment readiness.


## 15 October 2026 — Seedance consultancy homepage

The owner explicitly requested a business-consultancy presentation with Seedance 2.5 scroll footage. One new original architectural request completed (`fc9a38d0-1752-4585-8de0-72589451cda1`). Inspected source frames and metadata; generated an approximately 1.43 MB intra-frame MP4 and 38.7 KB poster for same-origin delivery. Credentials, original footage and provider URLs remain private. The public assets contain only the generated architecture.

Updated the homepage consultancy copy, simpler navigation, depth frames and video scrubbing. Forward/back scrolling seeks a paused silent film; no visitor triggers an API generation or charge. Reduced motion, reading mode, Data Saver, media error and no-JavaScript reading paths remain available. New media-controller unit tests and six desktop/mobile media browser tests passed. The expanded design check found mobile hero text touching the chapter navigation; shortened the copy, and both targeted text-fit retests passed. Final focused browser and optimized-build checks are running.

See docs/architecture/consultancy-scroll-journey.md for architecture, provenance, asset hashes and limitations. No production deployment, external sends, customer data changes or additional API requests were made. Actual provider charge remains unreported; reserved budget is not an invoice. The £25 total authorisation remains in force.


### Verified consultancy preview — 15 October 2026

Final focused acceptance: 22 browser checks passed in development and the same 22 passed against the optimized production build, covering actual local Seedance video playback/seek state, first chapter, reverse scrolling, reduced-motion network exclusion, media failure, no-JavaScript content, landmarks, mobile fit and zoom/reflow. Both media-controller unit tests pass. TypeScript, formatting, marketing source boundary, production CSP/SRI, JS/CSS budgets, artifact exclusions and secret scan pass. Marketing home bundle is 115.0 KiB gzip within the 140 KiB budget.

Optimized Lighthouse: mobile home performance 0.98/accessibility 1.00, LCP 2309ms, CLS 0, TBT 4ms; desktop contact performance/accessibility 1.00/1.00. These results cover the tested Chromium profiles, not physical iOS/Safari or a hosted deployment.

Review URL while the local server runs: http://127.0.0.1:3241 . Desktop/mobile screenshots are in ignored .runtime/consultancy-journey/. The temporary development server was stopped and generated Next configuration restored to its baseline. The optimized server remains available for owner review. No source commit, push, production deployment or hosted provider setting changes were made. The earlier private/commercial work remains preserved. Next release work must respect the current no-production-deployment instruction; hosted customer onboarding, owner MFA and live payments remain separate from this design verification.


## Latest design revision — one continuous industry walkthrough

Owner rejected navy/brass/ivory and separate top-navigation destinations. Implemented ADR 0054: white/graphite/signal-red palette; six linked scenes; primary homepage hash navigation with smooth travel, browser history and direct links; property/retail/professional-services environments; synthetic interactive KXRA OS demo; and the structured assessment form on the same homepage. No live AI or private retrieval is simulated as a real provider response.

A single new twelve-second Seedance request completed: a1ce194f-7f01-4444-a12e-45ac7f122a83. Actual source frames/metadata were inspected. Optimized assets are industry-walkthrough-v2.mp4 (2,859,202 bytes) and poster (36,868 bytes); old dark footage is not referenced by the homepage. Video loading is deferred until travel starts, with reduced-motion/Data Saver/reading and media-error fallbacks.

Automatic review initially blocked the call due to unknown cumulative spend. Authenticated billing evidence and a conservative fixed-request guard resolved that block before submission. The console subsequently reports the new transaction $4.71, total usage $6.68, credit $33.32; auto-top-up remains off. No further generation or funding is planned.

The focused 28-check desktop/mobile design suite passed. Full isolated regression is running, including actual homepage intake persistence. See docs/architecture/consultancy-scroll-journey.md for canonical design and provenance. Source/initial documents, earlier commercial work and credentials are preserved. Current local preview is http://127.0.0.1:3242/ while running. No production deployment, push, external sends or hosted customer data changes occurred.


### Full verification complete — single-page walkthrough revision

Full isolated CI exited 0: 254 domain/database/HTTP/security tests, 82 migrations and 174 protected tables verified; 44 private browser journeys passed, six intentionally skipped; 46 public browser journeys passed in development and another 46 against the optimized production build. Both homepage and dedicated sprint-page enquiry submissions persisted in the protected local inbox. Navigation/history/direct links, platform demo/no external POST, zoom/reflow, media failure, reduced motion and browser video export remain covered.

All builds, dependency audits, persistence/restore, CSP/SRI, source/artifact boundaries, secret scans and JS/CSS budgets passed. Lighthouse mobile home performance 0.98/accessibility 1.00, LCP 2312ms, CLS 0, TBT 8ms; desktop contact 1.00/1.00. Additional scene-fit checks passed for all six scenes at 320×720 and 1440×900. Physical iOS/Safari and hosted acceptance are not claimed.

The optimized design review is available at http://127.0.0.1:3243/ while its local server runs. The development server was stopped and generated Next configuration restored to baseline. This preview is for local review; production enquiry delivery is not configured on it. Automated real storage acceptance used the isolated test database, not production. The actual provider-connected platform, owner MFA and live payments retain their previously documented limitations.

No source commit, push or production deployment was performed. Current no-production-deployment instructions remain applicable. All original source documents/PNGs, earlier commercial implementation and private evidence remain preserved. No further media generation is needed for this revision.

## 16 October 2026 — Workrooms and retirement checkpoint

- User explicitly confirmed removal of both Brand Studio and Video Studio. Removed navigation/catalogue/promotional links, retired public/private entrypoints, disabled studio APIs and new subscription checkout. Preserved historical records, billing portal and approved legal-pack bytes; no provider subscriptions were changed.
- Added project workrooms with durable shared discussions, replies and discussion-only context export using existing records, audit/version history and RLS. Added private owner advisory prompt packs, reviewed score matrices, deterministic ranking and eight-C operating-model navigation.
- Reviewed Kylon public material, three supplied video transcripts and REA primary documentation. Fourth video's transcript unavailable; no invented summary. Reference library is owner-only. No REA code installed.
- Automated advisory deliberation and external agent connections remain unimplemented. No agent execution or provider connection is claimed. See ADR 0055 and docs/workrooms/README.md.
- Verification running; final results will be recorded below. No commit, push, deployment, real credentials or external sends in this increment.

Final local verification: full isolated CI PASS on 16 October 2026: 257 service/security tests; 48 private browser journeys with 6 intentional skips; 42 public journeys in each development and optimized-production run; 82 migrations/174 protected tables; restart and empty-target restore; all three builds; CSP/SRI, bundle budgets and 546-file publication/secret scan. Lighthouse mobile home 98 performance/100 accessibility, desktop contact 100/100. `git diff --check` passes. See docs/workrooms/verification.md. No production deployment or provider activation.

## Team-and-agent workspace rebuild — 16 October 2026

The owner rejected the manual workroom approach and requested a Kylon-like business collaboration platform while retaining KXRA's visual design. ADR 0056 supersedes the previous primary product direction. Existing business/project/governance data and historical discussions remain intact; both studios remain retired.

Implemented locally: private/project rooms, explicit membership, threaded messages, encrypted model connections, room agents, OpenAI/Anthropic/Gemini/OpenRouter/compatible protocol adapters, thread-scoped requests, bounded run logging, cancellation/publication checks, approval-backed tasks and state-change audit. The primary nav is Workspace. Marketing now explains the people + agents + business model using the existing cinematic walkthrough.

Initial checks: TypeScript, three provider/vault/network-policy unit tests, HTTP/database isolation workflow and desktop/mobile browser acceptance passed. Browser acceptance caught and fixed a nested-select accessible-name issue and a PostgreSQL-microsecond/JavaScript-millisecond retrieval bug. Full regression is being rerun after extending the schema inventory checks from 174 to 182 protected tables, 82 to 83 migrations and 148 to 161 exposed functions.

Real provider acceptance, hosted migration and deployment have not been performed. The local fixture refuses real model keys. Kylon-level connector breadth, coding-agent bridges, app building, durable tool workflows, room file retrieval, memory, scheduled runs and commercial activation remain explicitly incomplete; see docs/workspace/completion-matrix.md. Do not report a complete Kylon clone or all-model support.


### Team workspace final local verification — 16 October 2026

Full isolated CI passed (exit 0): 261 service/security tests; 50 private browser journeys, six intentional skips; 42 public journeys in development and 42 in the optimized build; 83 migrations/182 protected tables/161 exposed functions; restart and empty-target restore; all three production builds; dependency, CSP/SRI, artifact, secret and size-budget checks. Mobile homepage Lighthouse 98 performance/100 accessibility. The mobile hero overflow was fixed with the concise “Your team. Amplified.” heading. See docs/workspace/verification.md for evidence and limits.

Local previews are running at http://127.0.0.1:3243/ and http://127.0.0.1:3244/os/workspace. Browser inspection confirmed the current design and persisted synthetic agent result. Generated Next configuration was restored after preview startup. No production deployment, real credentials, provider billing or external sends. The broader requested product remains incomplete as recorded in docs/workspace/completion-matrix.md; live-model verification is not implied by local tests.


### Final operating-view integration verified — 16 October 2026

Continued beyond the first room slice: global Tasks, Approvals and Run History now include accessible room work without duplicating records or bypassing private membership. Room creators can pause/resume agents. The homepage package selector was replaced with a workspace enquiry; pricing now describes separately scoped workspace setup. Previous service records remain historical.

Full CI rerun passed after these changes: 261 tests, 50 private journeys (six intentional skips), 42 public journeys in each development/optimized build, all three builds, 83 migrations/182 protected tables, persistence/restore and security/artifact/budget checks. Restore covered 3,080 synthetic rows and 15 objects. Publication/secret scan: 560 files. Lighthouse mobile performance 98/accessibility 100. Final evidence is docs/workspace/verification.md and ignored .runtime/workrooms/team-ci.log.

Next engineering work is room-scoped files/retrieval and immutable skill/memory versions, followed by durable scheduled/tool execution and a separately authenticated coding-agent bridge. Customer onboarding, actual provider verification, billing scope and hosted activation remain outstanding. No production deployment, push, real credentials or external sends. Read the completion matrix before resuming; earlier statements that global room views or agent pause UI are missing are superseded by this checkpoint.

## Final security and build checkpoint — 16 October 2026

The Kylon-informed KXRA workspace core is locally implemented and tested; full product parity is not complete. Current evidence is [workspace verification](../workspace/verification.md), with exact unfinished work in [the completion matrix](../workspace/completion-matrix.md).

- Additive migration 0084 rechecks the delegated model connection owner’s organisation, contributor project and private-room authority at run admission and completion. Revoked access cancels output rather than publishing it. Six separate revocation regression scenarios pass through the actual application database login.
- Provider DNS lookup is bounded to five seconds; validated public IPv4 answers remain pinned to the outgoing socket. HTTP has its existing 25-second deadline. No real provider credential or billable API call was used.
- Fixed production TypeScript compilation accidentally including temporary preview-cache declarations. Only generated-tree exclusions changed; source and data remain intact.
- Final complete `npm run test:ci` exited 0: 263 service/database/security tests; 84 migrations, 182 protected tables and 161 exposed functions; 50 private browser journeys with six intentional skips; 42 public journeys in development and another 42 against the optimized build. All three builds, dependencies, CSP/SRI, artifact/secret scans, restart and restore passed. Restore contained 3,118 synthetic rows and 15 objects; local RTO 2 seconds. Mobile Lighthouse performance 98/accessibility 100; desktop contact 100/100. Evidence: ignored `.runtime/workrooms/team-final-ci.log`.
- Local preview database `.runtime/workroom-preview` received migration 0084 without reset. Preview URLs remain `http://127.0.0.1:3243/` and `http://127.0.0.1:3244/os/workspace` while their local processes run. These are synthetic local previews, not hosted acceptance.
- Branch remains `codex/phase-2-completion`; baseline `ab19693`. Prior uncommitted work is preserved. No commit/push, production deployment, hosted migration, real credential use or external send occurred in this turn.
- Next implementation: room-scoped file retrieval and immutable skill versions, followed by durable approved workflows. Memory, local coding-agent bridges, provider-account acceptance and commercial activation remain unimplemented or unverified as detailed in the matrix. Do not represent the entire replacement as finished.

## 19 October 2026 — observable parity assessment and conversation history

- Preserved the recovered `ab19693` baseline and substantial dirty work on `codex/phase-2-completion`; no staging, commit, push or deployment. Read AGENTS, saved Genesis brief, workspace records and ADR 0056.
- Saved the supplied public audit as `docs/workspace/kylon-public-audit-2026-10-19.md`: 521 discovered public routes, 200 pages read, representative controls tested by the research thread; no private backend/mobile/Japanese verification. Raw extraction, route manifests and screenshots are not present in this checkout. Original KXRA design remains authoritative.
- Added `docs/workspace/parity-plan.md` with staged code mapping and acceptance for conversations/files, immutable skills/memory, durable workflows, local coding agents/apps, public information architecture and eventual activation. Brand/Video Studio remain retired; subscription checkout remains paused; no 3D/parallax work.
- Implemented 100-message history pages using room-bound immutable IDs and PostgreSQL timestamp/UUID ordering under the authenticated RLS transaction. Added GET room messages, private/no-store responses, historical run receipts, explicit older-thread handling, loading/error/retry and retained loaded history on new-message refresh.
- New tests exercise 205 equal-timestamp rows, exact page boundaries, historical synthetic output, cross-room/unknown/malformed cursors, unauthenticated/private-room denial, revocation and concurrent head insertion. Desktop/mobile tests exercise retry, root-thread selection and refresh. Final full isolated CI passed after fixing the Thread selector's explicit accessible label; exact results follow below.
- Room file retrieval, executable skill versions, provenance memory, durable scheduling/tools/bridges and real-provider/commercial acceptance remain outstanding. No real credential, external send or trading action occurred.

### Final local acceptance — 19 October 2026

`npm run test:ci` exited 0. Evidence: ignored `.runtime/workspace-parity/2026-10-19-final-ci.log`. All 264 service/database/HTTP/security tests passed; 52 private desktop/mobile browser journeys passed with six intentional skips; 42 public journeys passed in development and 42 against the optimized build. Migration/RLS verification remained 84 migrations/182 protected tables. All three builds, dependencies, CSP/SRI, source/artifact boundaries, secret scan and budgets passed. OS route 172.2 KiB gzip; marketing 118.8 KiB. Secret/publication scan covered 564 files.

Restart/restore passed: 182 tables, 3,557 synthetic rows, 15 objects, measured local restore 3 seconds. Mobile homepage Lighthouse performance/accessibility 98/100 (LCP 2369 ms, CLS 0, TBT 48 ms); desktop contact 100/100. These are local tested profiles, not hosted acceptance or physical-device certification.

The first CI failed the desktop history test at an implicit nested Thread label. The explicit accessible label fixes it; final desktop/mobile history journeys passed in 11.5/11.6 seconds. Initial evidence remains in `.runtime/workspace-parity/2026-10-19-ci.log` and `first-history-failure/`; it is not represented as a passing run. CI restored generated Next configuration and stopped its disposable test servers/database.

Continued next-stage assessment in `docs/workspace/room-knowledge-next.md`: the existing scan/index/delivery pipeline follows record/project policies and cannot be used as private-room retrieval without an explicit intersection and derived-output provenance checks. Owner-only content must not become room-readable through agent output. The contract and staged mapping are saved; no room file retrieval implementation is claimed. Branch/HEAD and prior dirty work remain preserved. No commit, push, production deployment, hosted migration, real credentials, external sends or trading.

## 19 October 2026 — room knowledge and reviewed instruction execution

Continued the authorised operational stage after the history checkpoint. Migration 0085 adds three RLS tables for shared indexed room attachments, immutable skill versions and agent bindings, plus bounded file/skill provenance on existing runs. Query/retrieval, trusted admission, immediate dispatch readiness, completion and historical run reads recheck current source/binding authority. Room/global views hide revoked derived output; cached older output is filtered on the next authorised refresh. Owner-only sources never become room-readable through a draft.

Knowledge UI reuses the current visual system: attach indexed shared files, search, select up to three full excerpts, download through guarded delivery, propose an instruction version, explicitly review it and attach it to an agent. New versions never replace bindings automatically. Message-only mode excludes files/skills. Instructions have no code execution or tools and remain subordinate to platform, room and role rules. Global governance records are preserved and not automatically promoted to execution.

Focused CI passed in `.runtime/workspace-parity/knowledge-focused-2.log`: nine service/provider/security checks, six desktop/mobile browser journeys and OS build; 85 migrations/185 protected tables. Subsequent active-tenant, version replacement, review authority and cached-history cases are included in the full regression now running at `.runtime/workspace-parity/knowledge-full-ci.log`. Do not count the history-only CI as acceptance of this stage. A first focused run exposed a test-harness import using the intentionally disabled production fixture guard; the harness now verifies the full development guard directly, while production remains disabled.

No private-room upload policy, arbitrary code/tool skills, memory, durable scheduling, live provider/production scanning acceptance, commit, push or deployment is claimed. Next unblocked engineering work: typed provenance-scoped room memory, then durable draft execution with leases/cancellation/crash recovery before schedules or tools. External acceptance remains prohibited by current workspace instructions.

### Knowledge-stage verification complete

Final full CI exited 0 in `.runtime/workspace-parity/knowledge-final-ci.log`: 267 service/security tests; 54 private journeys with six intentional skips; 42 public journeys in each development/optimized run; 85 migrations, 185 protected tables and 167 exposed functions; all builds, restart/restore, dependency, CSP/SRI, artifact/secret and bundle gates passed. Restore: 4,194 synthetic rows and 23 objects, 3 seconds. OS bundle 173.9 KiB gzip; publication scan 571 files. Mobile Lighthouse 98/100, desktop contact 100/100. The initial full attempt failed only a stale dashboard inventory count, corrected to exact 185; its failed log is preserved.

Applied tested migration 0085 additively to the verified Unix-socket historical fixture preview, with no seeds/reset. Original-column checksums matched all 182 legacy tables / 1,397 rows. No hosted target or real credentials. The HTTP preview process is stopped (loopback health connection refused); no current review URL is claimed. Source and prior dirty work remain preserved. Continuing with permission-scoped, reviewed/expiring room memory; full parity is still unfinished.

## 19 October 2026 — reviewed room memory implementation

Migration 0086, `team-memory.ts`, shared `team-room.ts`, `RoomMemory.tsx` and room runner/API/UI extensions implement immutable typed room-and-agent memory with creator review, opt-in recall, expiry, redacting removal and pinned run provenance. Successful source runs must use no memory, preventing recursive summary chains. Current source authority, review, hashes and expiry gate recall, dispatch, publication and historical/global reads. No global/company memory summary or automatic learning is implemented.

Focused CI passed in `.runtime/workspace-parity/memory-focused-1.log`: 14 service/security checks, eight desktop/mobile journeys, 86 migrations/186 protected tables and OS build. The full regression, including forged-hash, wrong-agent and session admission negatives, is running in `memory-final-ci.log`; earlier knowledge evidence does not validate this stage. Applied only the tested additive migration to the existing fixture preview without seeds/reset, preserving 185 legacy tables / 1,397 rows by original-column checksums. Receipt: `preview-0086-result.json`. Restore its web process after regression; no live URL is claimed yet.

No staging, commit, push, deployment, hosted migration, real credentials, external sends or trading. Current design and earlier dirty work remain preserved. Full parity is unfinished; durable execution is the next dependency ahead of schedules, tool execution and local bridges.

### Memory-stage full acceptance

Final `npm run test:ci` exited 0 in `.runtime/workspace-parity/memory-final-ci.log`: 271 service/security tests; 56 private journeys with six intentional skips; 42 public journeys in each development/optimized mode; 86 migrations, 186 protected tables, 170 exposed functions. All three builds and dependency/publication/CSP/SRI/artifact/secret/budget/recovery gates passed. Restore: 4,737 synthetic rows / 29 objects, 3 seconds. OS bundle 175.2 KiB gzip, marketing 118.8 KiB; 578 scanned files. Mobile Lighthouse 98/100, desktop contact 100/100. Memory desktop/mobile journeys passed in 12.1/12.5 seconds, including removal of output loaded beyond 100 newer messages. This supersedes the pending full-regression status above.

The existing fixture schema remains additively upgraded without reseeding. A guarded existing-store Next/file-worker launcher has restored loopback port 3244; real UI/API smoke verification is in progress before declaring the review URL verified. No unrelated source was staged or discarded. Durable draft jobs remain the next unblocked stage, with schedules/tools/bridges and hosted activation still separate.

Preserved-store preview smoke now passed: http://127.0.0.1:3244/os/workspace, unique health identity, anonymous denial, normal fixture owner sign-in, 11 existing rooms, knowledge/memory API 200 and rendered Memory tab. No demo records or provider calls. Evidence: `preview-running.json`, `preview-smoke-result.json`, `memory-preview.png` under `.runtime/workspace-parity`. Next/file-worker are ephemeral application processes; no OS scheduler/service, new credential or persistent access was installed. Continuing into durable draft execution, then scheduling prerequisites, as requested by the parent continuation.

At the parent's offered natural handover boundary, saved the concrete next contract in `docs/workspace/durable-execution-next.md` and an unapplied, unverified schema proposal in `durable-draft-jobs-proposal.sql`. The proposal is outside automatic migrations; functional code remains the fully verified 0086 slice. Next work is actual queue/worker/UI implementation and its lease/fencing/idempotency/retry/cancel/scope/restart acceptance, then recurring scheduling. Full parity remains active and unfinished. Preserved preview health is confirmed; no repeat of full memory CI was needed for documentation-only changes.

## Durable draft execution implementation in progress

Parent resumed implementation. Additive 0087, `team-jobs.ts`, shared runner preparation/execution, Jobs UI/API and a guarded ephemeral fixture HTTP worker now implement queue admission, exact request/claim idempotency, due instants, leases/fences, bounded pre-dispatch retries, cancellation and post-dispatch uncertainty. No OS service/credential or hosted scheduler was created. Existing synchronous Ask/design are preserved. See `docs/workspace/durable-execution.md` for actual limits and source pointers. Hosted execution remains visibly inactive.

First focused verification passed three new durable scenarios and found a test-cookie tenant-selection error in the fourth; the application correctly enforced 428 after the fixture added another active organisation. The test cleanup is corrected without weakening the guard. Expanded focused verification is running in `.runtime/workspace-parity/jobs-focused-2.log`, including memory/skill/connection withdrawal and cancellation/publication boundaries. Earlier memory CI is historical for these changes. Preview processes owned by this task were stopped after matching their unique health receipt to prevent shared Next configuration races; the existing database/files remain intact and have not received 0087 yet. Restore the guarded preview after current acceptance and a checksum-preserving upgrade.

### Focused durable acceptance and full regression

`jobs-focused-4.log` exited 0: 19 service/security checks, ten desktop/mobile journeys, OS build and 87-migration/188-table verification. This follows fixes for absent-run cancellation and a browser-test UTC/local-time mix-up; earlier failed logs and browser traces remain preserved. Concurrent cancellation retains exact-version conflicts, accepted cancellation fences late output, unknown post-dispatch completion never replays, and active-queue/run limits remain intact. Full current regression is running at `.runtime/workspace-parity/jobs-final-ci.log`; all 276 service/DB/HTTP/security tests and migration/RLS verification have passed, including subsequent SQL NULL-fence and private-owner attempt-denial cases. Browser/build/recovery/publication acceptance is still pending.

Expected current inventory: 87 migrations / 188 protected tables / 176 exposed functions. The preserved preview remains stopped for CI with schema 0086 and original data/files intact; an original-column checksum-preserving 0087 upgrade and guarded preview smoke are prepared for after acceptance. Hosted/recurring execution, external providers/actions and OS persistent access remain inactive.

### Durable stage verified; preview restored

Final `jobs-final-ci.log` exited 0: 276 service/security tests, 58 private journeys plus six intentional skips, 42 public journeys in each mode, all three builds and all dependency/publication/CSP/SRI/artifact/secret/budget/recovery gates. Inventory 87/188/176. Restore: 5,324 synthetic rows / 38 objects in 3 seconds. OS gzip 176.7 KiB, marketing 118.8 KiB; 587 scanned files. Mobile Lighthouse 98/100 (LCP 2363 ms, CLS 0, TBT 44 ms), desktop contact 100/100. SQL NULL-fence and private-owner attempt cases pass in this final run.

Applied only 0087 to the preserved fixture preview after full acceptance: original-column checksums matched all 186 prior tables / 1,397 rows, no seeds/reset/bootstrap. `preview-0087-result.json` records the guarded upgrade. Restored http://127.0.0.1:3244/os/workspace; normal sign-in, anonymous denial, 11 existing rooms, knowledge/memory/jobs APIs and Memory/Jobs UI all pass. Screenshots were inspected. No demo jobs/model calls or agent worker were activated in that store. Existing Next/file-worker processes are ephemeral, with no OS service or new credential/access grant.

Saved the complete family mapping and concrete next sequence in `docs/workspace/remaining-parity.md`: recurring local schedules/occurrence deduplication/timezone-DST/overlap/budgets/pause on the tested queue, then scoped audit export and one operational template. It distinguishes safe local engineering from product decisions and external activation. Full parity remains active; no commit/push/deploy or external send occurred. No extra CI rerun is needed for final documentation-only updates.

### Recurring drafts implementation in progress

Reconciled the resumed tree/runtime: no prior 0088 implementation or duplicate worker. Preserved preview stopped with its matching health/ownership receipt before schema work, without reset/seeds. New additive 0088 and local service/UI implement reviewed immutable daily definitions, IANA early-fold/skip-gap semantics, unique occurrence/tick ledgers, latest-due-day catch-up, overlap/budget controls and pause/revoke child fences through the existing authenticated fixture worker. Verification is running; historical 0087 acceptance does not validate this code yet. First harness attempt hit sandbox loopback EPERM before startup; the normal reviewed escalation runs the isolated test harness. No deployment, billing activation, provider calls or invitation. Approved launch offer and separate owner recovery evidence are reconciled in launch-readiness.md.

The main 0088 full run `schedules-final-ci.log` exited 0: 283 service/security checks, 58 private journeys + six intentional skips, 42 public journeys in each mode, all three builds and recovery/CSP/artifact/secret/budget/performance gates. Inventory 88/191/179, restore 6,126 synthetic rows / 43 objects / 3s, OS gzip 178.8 KiB, scan 598 files. Subsequent narrow workspace review hardening makes review hashes null after pinned-source withdrawal and prioritises pending work over archived history. All 28 service cases pass in `schedules-hardening-ci.log`, including real memory deletion and >100 later archived records with no quota resets/backdating/model calls. Its browser/build gates are still running; it is separate follow-up evidence, not the earlier full run's exact source snapshot. Preview remains stopped/unmodified until these checks finish.

### 0088 final local acceptance

Later `schedules-hardening-ci.log` exited 0: 28 focused service checks, 10 workspace desktop/mobile journeys, migration/RLS and OS build. Current artifact/budget/secret gates passed afterward; OS gzip 178.9 KiB / 200, marketing 118.8 / 140, 598-file scan. These are subsequent narrow workspace changes, distinct from the broader successful full run recorded above. A final placement-copy correction received formatting/preview verification.

Only 0088 was applied to the owned preserved fixture store. All original columns in 188 tables / 1,397 rows compare unchanged; no bootstrap/seeds/reset. SHA-256 `14b75f7fdb60a2ed9923e4e678ab00b480bc92a56051581a61ef98f4ff982487`; next additive migration is 0089, never rewrite applied 0085–0088. Local preview restored at http://127.0.0.1:3244/os/workspace, normal fixture sign-in/anonymous denial, 11 existing rooms, knowledge/memory/jobs/schedules reads and UI smoke pass. Screenshot inspected. Only ephemeral Next/file worker active; no agent worker/demo records/model calls. No push/deploy/hosted migration/real-provider access/billing activation/invitation/external send.

Next work is cursor catalogs, one complete CRM record workflow and approved pilot entitlements/lifecycle/terms before a factual launch snapshot; broader tools, connectors, bridge and hosted acceptance remain. Owner recovery continues separately; do not duplicate invitations or bootstrap initialized production with the stale empty-project playbook. HEAD and branch unchanged, all original dirty work preserved.

### 20 October catalog/workflow/pilot continuation in progress

The task continues from verified 0088. Owned preview was stopped only after matching its health receipt; DB/data remain preserved. Cursor catalogs now use current RLS, native PG precision, active-first bands, deduplicating/abortable UI pages and explicit refresh on band movement. Additive 0089 implements room lead → exact proposal/review → atomic account/opportunity conversion and durable replay receipts. Additive 0090 implements an opt-in FIXTURE-only approved offer/lifecycle, real membership/invitation seat reservations and inactive-draft/conversion fences. No tenant is auto-assigned; unapproved capacity is configurable/read-only proposals. No charges, provider object or external send.

First focused run passed catalogs/CRM and denied pilot activation because canonical legacy fixtures lack a DB fixture-provider tag. Corrected the boundary with a verified-server/environment execution marker in scoped transactions, not profile rewrites or client flags. The second fresh focused run is active. Source/test/UI verification and full regression are required before acceptance or preserved-store migration. Concrete target-bound staging sequence and prerequisites are in staging-release-sequence.md; it authorises no remote action.

Focused acceptance5 passed31 service checks,14 desktop/mobile journeys and OS build. The first full run required correcting the anonymous SELECT test to expect the stronger42501 table-grant denial for the two private pilot tables. The second full run caught a real run-link catalog timeout. EXPLAIN on its guarded stopped disposable store showed protected-run SeqScan authorization for unrelated reserved IDs; a procedural primary-key-first helper in unapplied0090 retains current room/provenance checks and completes the same101-row workload in512ms under the unchanged5s limit. Receiptcatalog-query-profile.json. Current full launch-final-2-ci.log passes all288 service cases and migration/RLS; remaining gates continue. Preview remains paused at88, no data reset or pilot assignment.

## 20 October — catalog/workflow/pilot accepted, preview restored

Full `launch-final-2-ci.log` exited 0: **288** service/DB/HTTP/security tests, **62** private browser journeys plus six intentional skips, **42** public journeys in each development/optimized mode, all three builds and all recovery/security/budget gates. Current inventory: **90 migrations / 195 protected tables / 184 exposed functions**. This is local fixture acceptance, not hosted or payment-provider acceptance.

Evidence: `.runtime/workspace-parity/launch-final-2-ci.log` ends `Hermetic CI PASS`. Restore verified **195 tables / 7,214 synthetic rows / 51 objects / 3 seconds**. OS gzip181.1KiB/200, marketing118.8/140. Secret scan612files/6patterns; artifact isolation excludes21fixture markers/12private-local source classes; CSP71hashes/116SRI scripts. Mobile Lighthouse98performance/100accessibility, LCP2361ms/CLS0/TBT42ms; desktop100/100,LCP431ms/CLS0/TBT0. Focused5 independently passed31service/14browser/OSbuild; full288 includes later anti-spoofing/stale-version/frozen-offer/receipt assertions.

New DB/HTTP/browser coverage proves exact CRM review/source edit invalidation/concurrent replay, private-owner/cross-tenant/membership-withdrawal and direct-DML denial; two-page >100 catalogs/stale-band409; actual invitation/membership five-seat concurrency/held acceptance, cancel/work/publication gates, queue cancellation/schedule pause on next authorised drain, lifecycle/expiry/reconcile, hosted/forged-mode denial and immutable offer/event receipts. No quota reset or extra model runs used to pass acceptance.

Retained failures: focused1 legacy fixture provider tag required a server-auth/environment-derived transaction execution marker; focused2/3 obsolete lowercase invitation-state predicate missed current PENDING/SENT/DELIVERY_FAILED holds (not a demonstrated snapshot race); focused4 UUID/text fixture parameter needed explicit casts. First full run expected empty anonymous pilot SELECT instead of correct42501; assertion strengthened, no grant added. Second full run exposed a5s catalog timeout. Additive0090 point lookup in team_job_run preserves room/provenance checks; owned disposable-store EXPLAIN identified the old nested-loop protected-run SeqScan. `catalog-query-profile.json`: same101rows now512ms under unchanged5000ms. Failed logs retained; no old migration/RLS/quota weakened.

Preview: http://127.0.0.1:3244/os/workspace. `preview-0090-result.json` proves **191 original tables / 1,397 rows unchanged** under original-column checksums, with no seeds/reset/bootstrap; resulting inventory195/184. `preview-smoke-result.json` passes normal synthetic sign-in, anonymous401,11existingrooms and knowledge/memory/jobs/schedules/workflow/pilot APIs/UI. Screenshots inspected. Workflow records remain empty and pilot unassigned; no model/provider call or job worker. Current run ID `local-preview-0eac598a-3c1d-484e-a6e2-461061e00c83`; PIDs89251/89258 are hints only: match live health and receipt before stopping. App/file worker are ephemeral. Never use normal bootstrap launcher on this store.

Frozen applied hashes:0089 `460e9f735724d1c92edd02f29580a1e51b0019a2c8a96ec632eedaaf9ffdb4d7`;0090 `08f134803f79a2a25cbd6907319f2cee0f63e9ebf6f439ca9c579363247300cc`. Do not rewrite applied0085–0090; next0091. Branch codex/phase-2-completion/HEADab196932bc44e1c8fdf7d119a2f082c36bc9d5b0 unchanged; all unrelated dirty work retained; no staging/commit/push/deploy.

Next: remaining-parity.md and staging-release-sequence.md. Actual signed Stripe pilot mapping/test-provider lifecycle, hosted workers/providers/scanning, owner secure handoff and legal/service/usage decisions are still gates. No actual subscription/invoice/payment/credentials, remote migration, external send/spend, persistent OS service/access grant or production operation occurred. Full parity is not claimed. Earlier active-run/paused-preview checkpoints above are historical.

### 20 October0091 billing continuation — verification pending

Added isolated pilot Stripe TEST configuration/binding/intent/event records, strict mocked transport price/account/customer/portal validation, fresh owner checkout/portal/reconciliation API, signed subscription webhook and SQL-authoritative ordering/replay/terminal-cancel/five-seat entitlement reconciliation. No configuration row or real provider object seeded. Existing fixture simulation cannot mutate TEST_STRIPE state; legacy checkout remains410. Focused regression stripe-focused-1.log is active; full current acceptance and guarded preview upgrade still required. Parent reports staging82 hashes match source with0083 onward pending; Vercel team list403 is denied and must not be bypassed. Secure DB operator/TLS/backup inputs and worker project ID remain pending. Separate inspector owns clean candidate inventory; active checkout remains dirty and preserved.

###0091 focused checkpoint

stripe-focused-2.log exited0:37service checks,14browser journeys,91/199migrationRLS andOSbuild. Focused1 passed new service cases but correctly failed missing explicit config-table deny policy; fixed without granting table access. Current focused3 adds a denial-only quarantine for signed invalid bound offer snapshots, first-checkout reservation serialization, current billing-customer entitlement rechecks and bounded redirect expiry. Its source supersedes focused2; full current acceptance still pending. No hosted provider or Stripe call/credential, deployment or charge occurred.

## 20 October final 0091 handover — no further feature writes

Full `stripe-full-1-ci.log` exited 0: **295** service/DB/HTTP/security tests, **62** private browser journeys plus six intentional skips, **42** public journeys in each development/optimized mode, all three builds and every recovery/security/budget gate. A subsequent **SQL-only session-read policy** change passed one focused test with **eight boundary assertions**, migration/RLS verification and type checks; runtime JavaScript was unchanged after the full run. Current inventory: **91 migrations / 199 protected tables / 185 exposed KXRA functions**. These are separate source phases, not a claim of a second full-platform run after the policy change.

**Exact source/evidence distinction:** full-run delta/migration bytes are pinned in `.runtime/workspace-parity/stripe-full-1-source-manifest.json`; `stripe-full-1-ci.log` ends Hermetic CI PASS. Afterwards, only the private stored-session SELECT policy was tightened from current-owner to current fresh-MFA requester, with eight assertions added in tests/pilot-stripe.test.ts. `.runtime/workspace-parity/stripe-session-policy.log` and `stripe-session-policy-result.json` pass all eight boundaries and91/199RLS on the strictly identified owned disposable CI store. It was restarted without bootstrap/seeding/reset, tested and stopped. RuntimeJS stayed unchanged; typecheck/artifact/bundle/secret checks pass afterward. No second full-platform run is claimed after that SQL-only change. The final candidate must still be validated against its exact assembled source.

Full-run restore: **199 tables / 7,349 synthetic rows / 51 objects / RTO 3s**. OS gzip181.8KiB/200; marketing118.8/140. Secret/publication620files/6patterns. Artifacts exclude21fixture markers/12private-local source classes; CSP71exact hashes/116SRI references/4119header chars. Mobile Lighthouse97performance/100accessibility,LCP2427ms/CLS0/TBT108ms; desktop100/100,LCP428ms/CLS0/TBT0. These are local synthetic results, not staging/production recovery or provider acceptance.

**Failures/fixes retained:** focused1 new service tests passed but migration verification caught absent explicit deny policy on ungranted pilot_stripe_config; added deny policy, no grants opened. Focused2 passed 37service/14browser/RLS/OSbuild. Focused3 passed38service/RLS but13/14browser: mobile post-reload Jobs click preceded hydration; persisted run was successful and Conversation remained selected. Trace/context/screenshot saved in stripe-focused-3-mobile-failure. Native tabs now wait for existing ready state; full desktop/mobile job journeys pass, with no increased timeout or weakened assertion. Explicit immutable provider event guard also passed full CI.

**Delivered:** strict test-only account/price/product/customer/portal protocol validation, checkout/portal/reconciliation API/UI behind reviewed empty/disabled config, separate signature webhook, exact event replay, stale/tied event handling and invalid-offer denial quarantine, canonical version-fenced reconciliation, terminal cancellation, actual five-person pending/membership/invitation holds, current customer mapping checks and work/late-output fences. No body-selected identity/role/price/customer grants. Hosted readiness remains unavailable and fixture simulation cannot mutate provider mode. Legacy checkout410/livemode:false retained.

**Preview restored:** http://127.0.0.1:3244/os/workspace. `preview-0091-result.json` proves every original column/row in **195 tables / 1,397 rows unchanged**; no seeds/reset/bootstrap. `preview-smoke-result.json` passes normal synthetic sign-in, anonymous401,11existingrooms and all knowledge/memory/jobs/schedules/Workflow/Settings surfaces. Pilot remains unassigned; no demo record/provider/model call or agent/job worker. New runID `local-preview-11907ba9-c604-4175-bcc6-db3cf20e8f1d`; appPID99075/filePID99081 are ownership hints only: match current health/receipt before stopping. App/file worker are ephemeral. Never run normal bootstrap on this preserved store.

**Freeze:** additive0091 SHA256 `b4069d0b59b2204856e05aaa1b05f0eee5e618ec4297dd81cf512f2449cca6d2`. Applied0085–0091 frozen; next0092. Final selected file/hash manifest: `.runtime/workspace-parity/stripe-source-manifest.json` (content aggregate, not a Git commit SHA; scope is this delta plus reconciled docs). Parent's dependency-complete inventory must retain earlier workspace/runtime, business-sprints imports and referenced public media; exclude actual.env/.vercel/.runtime/traces/private/root referencePNGs and separate auto-apply helpers. See release-artifact-contract.md and staging-release-sequence.md. Branch codex/phase-2-completion and HEADab196932bc44e1c8fdf7d119a2f082c36bc9d5b0 unchanged; unrelated dirty work retained. No stage/commit/push/deploy here. Parent assembles/validates a separate candidate before its later reviewed scoped commit/push.

**Blocked/pending:** Vercel project-list read for team_rcuJ4xQGKvLPetIFH3ceILH6 returned403 via parent; action is denied, user account/team repair pending, no alternate route attempted. Parent's stagingjlebgsxcvhvpueuibekd read-only ledger inspection found82matching hashes; apply0083–0091 remains pending clean candidate, existing secure TLS operator/CA and backup/isolated-restore evidence. Worker project ID and owner secure handoff/MFA remain separate/pending. Actual Stripe test configuration/delivery, invoice/refund accounting, approved VAT/cancellation/refund/setup/service/usage decisions and hosted providers/workers/scanner acceptance remain unaccepted. No real credentials, provider account writes/objects, external sends/spend, persistent service/access grant, remote migration/deployment or live charges. Full parity/live revenue readiness is not claimed. No further feature slice after this final freeze.

##22October2026 — reference-led local baseline

The clarified brief prioritises the new reference layout/format/context, not comparison against the current KXRA site. Isolated branch `codex/reference-baseline` starts at5ed7401. First local shell/homepage/sample/catalog slice and fixed reference inspection are documented in `docs/workspace/reference-baseline-2026-10-22.md`. Typecheck, focused desktop/mobile controls/routes/width checks and marketing production-mode build pass. No push/deploy/hosted migration or credential/provider action. Exact full visual/content/journey coverage is not complete. Live marketing and the three staging holds remain unchanged; recovery scope is still pending.

##22October2026 — dedicated reference journeys, local batch2

Six app-specific sample journeys, seven partner child pages and13 help articles are now locally accepted, with full16-page product taxonomy and57 authored sitemap destinations. Production-mode browser acceptance9PASS/1duplicate inventory skip; exact per-route CSP/SRI64pages/534scripts/max1095chars PASS, including negative checks. Screenshot saved to Library. See `docs/workspace/reference-journeys-2026-10-22.md`; no push/deploy or hosted change. Remaining product depth/private operations and staging recovery gates stay explicit.

##22October2026 — illustrated reference families batch3

Original collaborative cutaway hero and differentiated solutions/integrations/use-cases/resources/blog/comparison families implemented locally.86 authored destinations,93 static pages. Dev browser19PASS/1duplicate skip, strict CSP/SRI810scripts/max1203chars, type/build and4synthetic provider tests pass. Updated existing Library preview to version1. Scope/evidence: `docs/workspace/reference-families-2026-10-22.md`; next real-platform slices: `docs/workspace/real-platform-next-slices-2026-10-22.md`. No push/deploy or hosted/data/security/billing action; staging holds/recovery gate preserved.

Final corrected build/CSP/typecheck pass; production controls18PASS, then affected hero/inventory/responsive checks5PASS/1duplicate skip after splitting the combined test budget without reducing assertions. Temporary3278test server stopped;3277dev preview retained.

##22October2026 — private reference workbench and persistent CRM

Reference-led three-pane private workspace, authorised room search/context, URL-backed keyboard-accessible views and scoped CRM record search/type/count/stages now use the existing verified APIs. Actual PostgreSQL persistence, new-session recovery, lost-acknowledgement duplicate-safe retry and catalogue recovery accepted locally. Final fresh fixture40HTTP/18browserPASS; production OS build/type/formatPASS. Baseline additionally verified91migrations/199protectedtables. Same actor in two actual tenant contexts denied at API and authenticated RLS layers; source/review/idempotency boundaries retained. See `docs/workspace/private-workbench-2026-10-22.md`.

Private loopback preview3279 retained, synthetic fixture identities only; public3277 retained. Fresh runtime `/var/folders/1b/rx87jbks7ysd9v3n0dgym53w0000gn/T/kxra-wb-5SpOa3`, nonsecret `reference-workbench.json` receipt records runID/PIDs and accepted outcome. `node scripts/reference-workbench-fixture.mjs --verify` creates a new store; never reuses preserved data. Original/repair checkout clean; no hosted mutation/push/deployment/credentials/provider spend/billing/security/staging-hold change. Hosted recovery exclusion and all release gates remain pending.

##22October2026 — local account/access recovery

Getting started now connects existing account/onboarding to authoritative billing state and first persistent room/message work. Pending provider bindings no longer inherit legacy entitlement (additive0092, fresh local stores only); original checkout metadata recovers without exposing redirects/secrets. The status report uses the existing database administration predicate, including customer ORG_ADMIN, without granting roles or weakening MFA/RLS. Local verification:42 HTTP contracts and92-migration/199-table RLS check PASS; final focused Getting started browser6/6 PASS; final OS build/format PASS. Broader compatibility log and earlier corrected failures remain explicitly documented in docs/workspace/activation-and-billing-2026-10-22.md.

Combined synthetic private preview: http://127.0.0.1:3283/os/start. Runtime kxra-wb-b1urc0 is a new private Unix-socket fixture. Accounts/email/model/payment outcomes remain synthetic; actual local rooms/messages/CRM use PostgreSQL. No private deployment/push, hosted migration or credential/provider/billing/staging-hold change. The separately approved public release665a6c0 is live. Preserved apps/os/tsconfig.json generated-type edit is excluded from the source commit; denied restoration was not retried. Next: finish operations-board focused acceptance and commit separately; hosted recovery83–92/rollout, real execution/payment acceptance and concrete commercial/customer-entry decisions remain pending.

##22October2026 — persistent operations board accepted locally

Room Tasks now show four persisted stages with exact-revision creator review, search, useful empty states and contained keyboard/mobile scrolling. Existing APIs and database authority are reused; failed transport does not move a card optimistically. Local focused board/workspace suite6/6 PASS, final combined-source OS build/format PASS. The mobile overflow found by acceptance is fixed without force-clicks; non-creator decisions remain denied by the existing generic409 contract, with unchanged-state assertions. See docs/workspace/operations-board-2026-10-22.md.

Activation is committed as ea0f6d2. Its broad browser run ended25PASS/3intentional skips/2pre-correction report failures; the final Getting started6/6 rerun accepts the correction, so all27 applicable inventory cases have passing evidence across those runs. Combined fixture3283 remains available with synthetic auth/email/model/payment outcomes, actual local PostgreSQL state, no hosted/provider readiness claim. Public665a6c0 and all staging holds remain stable. Next executable local app work is a dedicated persisted non-CRM model or bounded native-bridge protocol; hosted signup, providers, payments and recovery/rollout remain separately gated.

##22October2026 — local self-service signup and customer provisioning

A separate self-service path now registers/verifies a synthetic local identity without an invitation, then transactionally provisions one CUSTOMER organisation/ORG_ADMIN membership/initial project/onboarding record. Duplicate/lost-acknowledgement requests recover the original receipt; verified identity and exact scope are server-derived. New self-provisioned workspaces cannot inherit legacy paid access. Existing invitation lifecycle and suspended-account rejection remain intact; the initial regression caught and corrected a hidden-profile/new-identity ambiguity.

Final source-matched fresh fixture:93 migrations/200 RLS-protected tables PASS;11 affected desktop/mobile browser cases PASS/3intentional skips;42 billing/workspace API contracts PASS; direct SQL guard, final OS production build and production paused/503 boundary PASS. See docs/workspace/self-service-2026-10-22.md for exact logs and safe payment/provider inventory. Preview http://127.0.0.1:3285/signup; runtime kxra-wb-4aJbFN, private Unix socket, no real providers. The paid record in acceptance is an explicit synthetic DB fixture, not a checkout success.

Hosted signup remains disabled, invitation Auth hook unchanged. Actual provider account/key/webhook/card/payout configuration is unverified; no denied environment enumeration was retried. Hosted83–93 recovery/configuration/rollout, secure provider setup and real sandbox acceptance, exact commercial/entry decisions, five app models and native bridge remain launch work. Public665a6c0 and all staging holds unchanged. Generated apps/os/tsconfig.json edit preserved and excluded from this commit.

##22October2026 — Creator Management and Sampling Desk accepted locally

Room-scoped persistent creator roster/brief/follow-up and linked sample request/delivery/post-review models now use exact-version proposals, immutable snapshots, creator-only review and duplicate-safe explicit application. Changed record/creator context, stale/expired/cancelled review, removed membership and cancelled entitlement prevent new stage writes. No creator outreach, shipment/carrier confirmation or notification is performed.

Acceptance:47 API/billing contracts,12 desktop/mobile app/workspace cases,94 migrations/202 protected tables PASS; final enhanced5 API+2 focused browser rerun and production OS build PASS. See docs/workspace/creator-sampling-2026-10-22.md for logs and owner launch inputs. Preview3288 in fresh private Unix-socket fixture kxra-wb-OrerQn. Generated tsconfig remains preserved/excluded; public665a6c0, hosted data/providers/billing and staging holds unchanged. Remaining dedicated models: Remodeling CRM, Recruiting Workspace, Travel Desk; bridge and real-provider/hosted rollout remain separate.

Read-only payment check: existing Safari Stripe tab requires sign-in, redirect account acct_1TtbSfEQpGaUiI7r, intended ownership unverified. User must privately sign in/select intended KXRA account before safe readiness metadata can be checked. No credentials, new login/grants or settings changes performed. Recovery still requires more than the three-record exclusion: fresh backup/restore/configuration plus exact83–94 release authority and hosted acceptance.

## 22 October 2026 — operational case apps accepted locally

Remodeling CRM, private Recruiting Workspace (roles/applications) and Travel Desk now persist structured records, versioned proposals, exact creator reviews and idempotent stage receipts through the existing authenticated API/RLS model. Changed scope/criteria/itinerary invalidates earlier review; manual GBP estimates use exact pence conversion. No quote, hiring decision, booking, payment or external send is performed.

Final acceptance: 51 API/billing contracts, 18 relevant desktop/mobile journeys across the documented runs, 95 migrations/204 protected tables, root typecheck, scoped formatting and final OS production build PASS. The reused fixture reached its 50 uploads/hour cap; its 25/32 compatibility outcome remains recorded. A fresh disposable fixture passes all 32, without resetting counters, deleting data or weakening a guard. See docs/workspace/operational-cases-2026-10-22.md for exact logs/stores. New preview 3290; earlier 3289 evidence/data retained.

Stripe read-only inspection confirms KXRA Group payments/payouts active with no active tasks, two customer records, legacy £499 price showing zero active subscriptions and no displayed payment links. Product edit form inspected and cancelled without saving. Proposed £29/£79/£199 catalogue remains pending approval. See docs/workspace/stripe-readiness-2026-10-22.md and paid-launch-gates-2026-10-22.md. No Stripe writes, hosted/provider/billing changes, private push/deploy or staging-hold restoration. Public 665a6c0 remains live. Generated apps/os/tsconfig.json edit preserved/excluded. Native-agent bridge implementation remains next; local fixtures do not prove real provider readiness.

## 22 October 2026 — native-agent protocol started, transport unavailable

Case apps are committed as 2c31bddf6419a5bacfa51fe236dc3dc44ec8e4a3. A separate bounded native-agent protocol now pins server scope/session and selected source hashes, expires after ten minutes, requires exact creator review and accepts only unverified draft text. Strict input rejects caller identity/tenant/tool/path/command/endpoint authority. Eight deterministic protocol tests, root typecheck and scoped formatting pass. See docs/workspace/native-bridge-contract-2026-10-22.md.

This is protocol foundation only: no request ledger, atomic single-use consumption, device pairing, transport or API/UI handoff yet. Pairing/export/dispatch readiness remains false; absent adapter always fails closed. No fake provider success, credential creation, host access or external action. Next local work is the persistent reviewed request/result ledger with HTTP/RLS/concurrency/recovery/browser acceptance; a real provider connection needs separately approved scope and acceptance. Public/hosted/billing/staging holds unchanged; generated tsconfig remains preserved/excluded.

## 22 October 2026 — local manual bridge accepted

Migration 0096 adds a persistent immutable request/review/result ledger, creator-only scoped manual handoff and single logical export/result receipts with concurrent retry recovery. Current identity/session, room/tenant/write/paid/source authority is checked under locks. Changed payload needs a new request; expiry, revocation, cancellation and changed source block further use. UI covers explicit source review, one recoverable packet, unverified returned draft review and reload history. No native transport/device or external execution is activated; hosted admission remains closed.

Acceptance: 57 API/billing contracts, 8 protocol tests plus 1 production service-boundary test, 20 desktop/mobile journeys, 96 migrations/205 protected tables, root typecheck, scoped formatting and production OS build PASS. Initial JSON ordering/audit-fixture failures and test-only inference failure remain documented; canonical packet validation and attributed fixture writes corrected them without weakening guards. Exact logs/limits: docs/workspace/local-manual-bridge-2026-10-22.md. Preview 3291 in new private Unix-socket fixture kxra-wb-c4gqfP; all earlier data/evidence and generated tsconfig edit retained.

Next smallest owner decision is the exact three-consumed-secret-row staging recovery exclusion described in docs/workspace/paid-launch-gates-2026-10-22.md. It alone does not authorise migration/deployment or clear recovery/hosted acceptance. Pricing approval remains pending. No private push/deploy, hosted mutation, provider credentials/calls, Stripe write or staging-hold change.

## 22 October 2026 — consolidated release-readiness inventory repair

Exact 1468018 was archived and tested in a clean isolated clone. The first CI startup exposed local shared-memory exhaustion; three completed task-owned fixtures were verified/stopped gracefully with all data retained, leaving 3291 available. The unchanged-source rerun ended 318/324 service checks: six stale schema/access-inventory failures. No full-green CI claim is made for 1468018. Its independent publication/marketing boundary/713-file secret scan/production marketing build/93-route CSP-SRI checks pass.

The repair preserves exhaustive table/RPC denial coverage, adds populated owner-only self-service receipts in two tenant contexts, enumerates the five dedicated case/collaboration/bridge tables, and binds strict post-migration inventory to 96/205/199. No source migration, grant, authentication, target/TLS/operator confirmation guard or hosted state is changed. All 33 affected security/control-plane/staging-manifest tests and root typecheck/format pass in a fresh fixture. A clean exact repaired-candidate full CI is the next verification gate, not assumed complete.

See docs/workspace/release-readiness-2026-10-22.md for exact snapshot/archive hashes, functional gaps and proposed provider/destination/scope/test-budget requests. The commercial source still validates the old single pilot; proposed tier prices/seats/credits require approved terms plus authoritative code, not just Stripe objects. Recovery-copy exclusion and pricing remain separately pending. No push, deploy, hosted mutation, credential creation, send or spend. Original generated tsconfig remains unchanged and excluded.


## 2026-10-22 — Consolidated release readiness and public acceptance repair

- Exact 1468018 full CI exposed six stale inventory/classification tests; local repair 6832b7a passed all 324 service tests and 86 private browser tests (six explicit skips). Its marketing phase failed obsolete cinematic expectations; all failures/traces retained.
- Replaced retired-film/scene tests with current static, no-parallax, reduced-motion, missing-image, navigation/history, sample-only and enquiry acceptance. Mobile accessibility opens the labelled menu first; anti-spam trap stays unchanged.
- Real Lighthouse failures fixed locally: preview contrast/heading order and legacy footer text colour. Traced oversized mobile hero selection and a pending runtime image transformation; static responsive WebP variants now derive from the preserved PNG master and remove the hero's runtime-transform dependency.
- Final segmented continuation exits 0: production marketing 61 PASS/one explicit skip; Lighthouse mobile 0.99 performance/1.00 accessibility, LCP2257ms/CLS0/TBT48ms; desktop contact 1.00/1.00, LCP430ms/CLS0/TBT0. Restart and empty-target restore passed (205 tables, 9593 synthetic rows, 75 objects); all three builds, CSP/SRI, artifact, secret and size checks passed. PG17 was selected only for the test subprocess; no persistent PATH or service change.
- This is segmented local acceptance, not a fresh successful full-CI invocation or remote CI/CodeQL. Exact terminal logs and source receipts are under task release-artifacts/release-readiness-6832b7a. Original tsconfig edit remains untouched. Live 665a6c0, hosted database, credentials, billing and staging holds remain unchanged. Recovery-copy exception, pricing/server enforcement, real provider acceptance and exact hosted rollout remain separate gates.


## 2026-10-23 — Approved catalogue: verified local slice; external steps pending

Owner approved Starter £29/one user, Team £79/up to five and Business £199/up to15, GBP per workspace/month. Additive0097 and the private catalogue selector enforce the exact pending fixture plan, immutable request receipts, shared-lock seat admission and existing work/cancellation/RLS gates. Existing legacy/provider-bound offers cannot convert; no Stripe mapping, real checkout, AI credits or trial/refund/VAT terms are activated. Canonical JSON/database parity and negative authority tests pass.

Fresh compatibility:52 PASS (includes seven catalogue checks); schedule prerequisite:seven PASS; desktop/mobile catalogue and existing workspace/billing browsers:12 PASS. All three production builds, type/format/whitespace,97 migrations/205 protected tables, artifact exclusions, original-source secret scan and built CSP/SRI pass. OS gzip194.0KiB<200; marketing124.0<140. Diagnosed prior fixture-contamination and missing-prerequisite failures are retained. This is focused local acceptance, not full fresh CI/CodeQL or real provider acceptance.

Stripe Add product was rejected automatically before execution despite received approval, citing older approval-pending evidence. Form cancelled, no products/prices created, no retry/bypass. Parent requested fresh exact confirmation. Recovery exclusion helper:four guard tests and synthetic82-migration limited restore PASS, with schema-only empty secret table and other populated-credential rejection. No hosted backup yet; user-private metadata plan/password and exact row digest remain pending. Strict baseline source/TLS/isolation guards, live665a6c0, original tsconfig and three staging holds remain preserved. See workspace/approved-catalogue-2026-10-23.md and task release-artifacts/approved-catalogue-20261023.


## 24 October 2026 — hosted self-service source, disabled pending acceptance

Migration 0099 adds a default-disabled, server/project-bound admission configuration, opaque short-lived one-use Auth proof ledger and additive Before User Created wrapper. Existing invitation hook/configuration is unchanged. Verified Supabase identities can provision/recover exactly one CUSTOMER/ORG_ADMIN workspace under transactional authority; no registration, callback or workspace receipt grants paid access. Existing fake identities cannot convert. Revoked/stale admissions remain blocked and now receive an explicit review-required recovery screen rather than an impossible registration retry. Valid/replayed/expired invitations remain covered with self-service on and off. A project-pinned Auth transport bounds request/body time, bytes, redirects and caller cancellation, with no automatic mutation retry.

Local focused acceptance: 50 service/SDK-stub/SQL contracts,11 desktop/mobile browser passes/three existing skips,99 migrations/208 protected tables and OS production build passed. Final transport body-cap/cancellation revision adds15 pure checks and passed repeated worker runs; owner integrated transport/recovery contracts 25/25 and root typecheck passed. These are synthetic transport/local private Unix-socket PostgreSQL results, not hosted Auth/email/payment acceptance. The final combined full-source acceptance is still required; all flags and hosted admission remain disabled. New real billing transport/DB work remains separately isolated and is not wired or enabled.

Exact published dependency source 0aee2e3 remote CI 40113026725 reached 341/341 service checks, 98-migration RLS and 92 private browser passes/six existing skips, then GitHub cancelled at its 35-minute job deadline during public browser tests. The run is not a pass; audit/build/restore/performance stages were not reached. CodeQL 40113026711 passed, 21 older alerts remain open/no new. A separate unpublished one-line CI timeout candidate c3892aec8a82942643dc134322ec8d14dfe86699 preserves every assertion/command/performance limit and needs exact public-revision approval.

Public marketing 665a6c0 and the approved GBP 29/79/199 catalogue already exist; owner/MFA setup is complete. Do not repeat them. Original generated tsconfig edit, private limited backup and all three staging holds remain untouched. Recovery 82-to-97 does not accept 98/99 or managed Auth/Storage/provider recovery. Exact combined-source recovery rehearsal, phase ref approval/fresh read-only plan, hosted rollout, real Auth/email/tenant acceptance, commercial tax/terms and separately approved provider/sandbox/live-payment activation remain. Hardened recovery-helper copies are prepared only, execution disabled pending accepted source pins. No public push, hosted migration/deployment, credential, real send/payment or hold restoration performed by this slice.


The first broad signup99 source run ended 369/370 service checks before later stages. The new concurrency test assumed its first supplied request won, while another concurrent distinct request can validly become canonical. The correction keeps receipt equality and cross-tenant rejection, using the returned canonical request ID and explicitly checking it is one of the competing inputs. Ten repeated synthetic concurrent SQL runs pass; no runtime/RLS change. Failure and stopped fixture retained. Broad acceptance is rerun on the corrected exact source, not inferred from targeted passes.


The corrected signup source d42ac77 completed 370/370 services, 92 private browser passes/six existing skips, 61 public-development passes/one existing skip, restart and synthetic empty-target restore (208 tables/10,634 rows/75 objects), all three builds and unchanged CSP/SRI/size limits. The production-artifact gate then correctly rejected a redundant fixture-selector reference in the new hosted configuration. Production-only NODE_ENV/target/database gates and existing compiled fixture isolation remain; the redundant development selector check is removed, with development rejection tests retained. Artifact scanner is unchanged. Later production-browser/performance stages were not reached on that run; retain its logs and do not call it full acceptance. The final repair's 25 focused contracts and root typecheck pass; build/boundary continuation is separate evidence.


## 24 October 2026 — separate disabled live billing and legal-gate source

Integrated reviewed live catalogue/session contracts, durable intent/event ledger 0100 and mandatory legal-gate repair 0101 in an isolated local checkout. Provider evidence is bounded, read-only and non-authoritative until durable reconciliation/entitlement integration; no session/event timestamp grants paid access. Fresh customer binding/onboarding is a distinct remaining engineering slice, not a reason to convert sandbox pilot records. Default activation remains false, mappings empty, all hosted/provider/account/customer settings unchanged. 135 pure transport/command checks and strict typecheck pass; sequential SQL/concurrency acceptance and exact 101 recovery are still pending. See docs/workspace/live-billing-local-2026-10-24.md. No new public revision or rollout occurred.


## 24 October 2026 — paid-access integration through 0106

Exact source 53f037c10ab982332386ccfdc943ebb630e7ddad passes 255/255 focused synthetic native PostgreSQL/transport checks without skips, including live/legacy lane races, customer reservation, authoritative paid-access proof/CAS, own billing status and signed webhook wakeup receipts/leases. Migration verification passes 106 migrations and 208 protected KXRA tables. The private Unix-socket cluster stopped cleanly; no hosted/provider data or calls were used. Receipt: task release-artifacts/ci-publication-e37ce73/paid-launch-53f037c-focused-db-receipt.json.

All three production builds, unchanged artifact exclusions, CSP/SRI (93 routes/795 references) and size budgets pass on that source. OS is 195.2KiB against 200; marketing 124.5KiB against 140. This is focused local acceptance, not combined remote CI or hosted payment acceptance. Live entry, policies, mappings and webhook activation remain disabled; the billing screen records honest requests and cannot dispatch a provider checkout yet. Modern staging sandbox scope, member-facing work-access projection and worker dispatch/reconciliation are still being implemented/reviewed in isolated worktrees.

Exact timeout publication c3892aec8a82942643dc134322ec8d14dfe86699 and VAT registration/price presentation questions remain pending with the owner. No public source, phase ref, hosted migration/deployment, credentials, customer charge or staging hold changed. Existing original tsconfig edit and private limited recovery copy remain preserved.

### 2026-10-24 — bounded paid-proof refresh source

Added migration 0110 and a default-off `worker:paid-proof-refresh` once runner. The
worker derives scope, tenant, checkout, mapping and policy from private attested
SQL; reads the actual subscription/latest invoice/item/gross period before 0104
reservation; then uses the shared mode-bound payment and historical checkout
consent adapters and proof builder. Each SQL operation ends its transaction before
provider HTTP. A two-minute claim and binding generation fence reserve/commit;
concurrent discovery skips locked bindings. Exact-generation wakeups alone can
ACK; superseded wakeups pass to due discovery without a fabricated ACK.

Source tests exercise both LIVE and STAGING_SANDBOX algorithms with synthetic
transport, mode rejection, refunds, stale claims and older-wakeup no-ACK. No DB,
server, browser, provider or hosted verification was performed by this worker.
Activation remains false and policy tables remain empty; terms/VAT approvals and
owner sequential DB/browser/build verification remain required.

### 2026-10-24 — empty public workspace terms delivery source

Added `/legal/workspace-terms` with an empty immutable publication catalogue and
exact UTF-8 SHA-256 validation. No terms text or approval was added. Seven handler
source tests and full TypeScript checking pass; owner build/browser checks remain.
See [publication prerequisites](workspace-terms-publication.md).


### 2026-10-24 — combined local paid-launch acceptance and header repair

Integrated migrations 0099–0112: shared LIVE/STAGING_SANDBOX billing, bounded
customer/checkout dispatch, paid-proof refresh, synchronous portal, authenticated
checkout-result recovery and private UI/protected worker routes. Switches remain
disabled and public workspace terms catalogue empty. No hosted migration,
provider execution, credential configuration, payment or deployment occurred.

Application source 4c93f443c25ec73706ae963ee1640a4f0254e9b7 passed 846 services,
92 private browser cases (six existing skips), 61 public browser cases in both
development and production (one existing skip each), restart persistence,
empty-target restore (208 tables/75 synthetic objects), all three builds,93-route
CSP/SRI, artifact/secret checks and unchanged bundle/Lighthouse budgets. The full
run stopped at pg_dump 14/server 17 mismatch; retained same-source evidence resumes
only remaining stages using PostgreSQL 17. This is segmented local acceptance,
not uninterrupted remote CI or genuine provider lifecycle acceptance. Separate
fresh native scope runs passed 488 tests in each mode without contacting Stripe.

A subsequent assembled production probe found middleware overwrote the terms
handler's no-referrer header. Repair 0b48a0f980bff3a898ba93e7f37e9eb8149a078e
applies deny-all CSP and no-referrer only to the exact terms path. Ten focused
checks cover this path and unchanged sibling/invitation/nonce policies. The
repair's rebuilt artifact acceptance must accompany its release receipt, separate
from preceding-source pipeline results. No assertions or budgets were relaxed.


### 2026-10-24 — local test-only CodeQL repair after 856621a

Prepared a separate repair for new alerts 29–38 without modifying the published
856621a checkout. Eight generated-fixture metadata readers now use one no-follow,
nonblocking descriptor, validate fstat ownership/mode/type/size, read bounded bytes
from that same descriptor, check size/time consistency and always close it. All
existing directory/socket/fixture/database-target guards remain. Two rendering
assertions now inspect parsed complete href/URL values, including lookalike-host
and nested-cache cases, rather than unanchored or host-substring matches.

Thirty-two focused pure checks, whole-source TypeScript and formatting pass. The
new file-reader cases cover symlinks, unsafe modes, directories/FIFOs, oversize and
invalid JSON/UTF8. No database/browser/build/provider execution or public source
publication occurred in this repair. Actual CodeQL resolution and native database
regression remain owner acceptance; the 21 older alerts were not dismissed.


Owner review identified that parsed URL inspection alone did not preserve the
original rendered-byte privacy invariant. The follow-up retains parsed checks
and additionally forbids literal `checkout.stripe.com` UTF8 marker bytes anywhere
in the complete HTML, including comments, protocol-relative URLs and slash-escaped
JSON. This is byte absence, not URL authorization. The focused rendering/signup/
billing set passes 28 checks; fixture file/DB sources are unchanged from 8604816.

### 2026-10-24 — exact CRM approval acknowledgement regression

Remote CI 40134517628 at 856621a passed 847 services and 91 private browser cases
with six existing skips, then failed the mobile CRM Execute-button visibility
assertion five seconds after the Approve click. Root verified no uploaded CI
artifacts and three fresh local runs of the original mobile case passed. These
observations do not prove a runtime defect or establish remote request timing.

The test-only repair now gates the exact room/action/version/APPROVED POST, holds
it for six seconds and verifies truthful Working/pending state plus no premature
Execute control. After release it requires 201 `{saved:true}` and the authoritative
APPROVED/version+1 row before the original five-second Execute visibility check.
The 90-second test limit, explicit execution, reload, single receipt, three-record
and mobile-overflow assertions remain. This separates commit acknowledgement
from UI convergence rather than extending a blanket timeout or retrying a failure.
Root owns targeted browser and combined acceptance of this source; none was run
by the implementation worker. Application/SQL/workflows remain unchanged.


### 2026-10-24 — knowledge detach render correlation (local)

Exact 5821ad8 remote CI passed 856 services and migration/RLS verification
(112 migrations, 208 protected tables), then reported 91 private browser passes,
one desktop knowledge failure and six existing skips. The empty-list assertion
failed five seconds after a successful detach acknowledgement. No trace artifact
was uploaded; this does not establish the exact remote cause.

Controlled fresh synthetic desktop/mobile experiments held only the post-commit
server-render response. The database attachment was inactive and download access
was already 404, while the old list remained visible. Releasing the render made
the unchanged five-second empty-list assertion pass. The page is force-dynamic;
source inspection found no persistent page-cache explanation.

The test-only repair now requires a main-frame, exact-origin/room GET RSC request
issued after the mutation acknowledgement. A pre-acknowledgement interval request
delivered later cannot qualify. The acknowledgement still requires 201 and
`{saved:true}`; the selected render response requires 200; the original empty-list,
download-404, overflow and 120-second journey assertions remain. No assertion
threshold or test retry setting changed. The explicit render-response phase can
use up to Playwright’s existing default 30-second response wait before the
five-second DOM check, within the same 120-second overall journey limit. This
increases permitted acknowledgement-to-UI latency. A post-commit periodic
eight-second refresh may qualify; this proves post-refresh consistency, not
immediate mutation-triggered refresh or an application latency guarantee.
A response is not treated as React completion: the original DOM assertion remains.

Provisional experiments waiting for stream `finished()` were rejected: an ordinary
RSC transfer could remain unfinished after the UI already displayed the empty
state. Their failures and generated files remain local. They are not acceptance
of the final source. Application, API, SQL, dependency and workflow files are
unchanged by this repair. Final-source local results are recorded separately and
are not a complete remote CI pass or hosted acceptance.

See `safe-ci-diagnostics-proposal.md` for a separately reviewed failure-evidence
proposal. No raw trace/screenshot/log upload or workflow change is implemented.
No hosted data, private recovery copy, build hold, shared ref, checkout or provider
configuration was changed.


Final-source local validation: all eight browser cases passed (full knowledge
journey and controlled 6.1-second render delivery, two repetitions per desktop
and mobile), with zero failures/skips. All four protocol-negative tests,
typechecking and source formatting passed. The test-file hashes were unchanged
through browser execution and the disposable database stopped cleanly. This is
targeted local acceptance; full remote CI, production builds and hosted provider
acceptance have not been rerun for this revision. The earlier remote failure and
all superseded local diagnostic failures remain preserved.


### 2026-10-25 — synthetic failure evidence and exact case requests

The published aae1208 run passed 860 services and 93 private browser cases with
six existing skips, but failed the mobile remodeling proposal response wait.
No trace artifacts were uploaded, so its precise cause remains unproven.
Unchanged local baseline and controlled phase probes distinguish delayed click
readiness from delayed response delivery without changing the five-second wait
or 90-second case limit. A timeout alone cannot distinguish those causes.

This change hardens exact fixture room/source/version request matching, observes
pending waiter rejection without swallowing its later awaited error, and records
bounded action/request/response and resource evidence. Source identity is tracked
passively; no canonical warm-up is added before the response clock. Canonical/UI
sampling is bounded and occurs after failure or at test end. All original review,
persistence, retry-on-lost-acknowledgement and isolation assertions remain.

A strict, source/run-bound collector and validating exporter now support private
synthetic fixture evidence only. A generic reporter covers other unexpected
private-browser failures without copying titles, paths or errors. Guard checks
precede every diagnostic health request. The prepared workflow retains only
validated JSON for one day after exporter success; no raw traces/screenshots/logs
or fallback upload are allowed. This source has not been published or deployed.
Exact owner approval is required before its public CI publication and future
artifact retention. Source-specific local receipts belong with the reviewed
candidate; these tests do not establish the remote cause or hosted readiness.
See safe-ci-diagnostics-implementation.md for limits and trust assumptions.


### 2026-10-25 — diagnostics CI type correction

Exact published source 6e51e05 failed CI 40180809516 at lint/typecheck before
service or browser acceptance. Its test override array used ProcessEnv rather
than Partial<ProcessEnv>; Next's global declaration requires NODE_ENV on a full
environment. The preserved earlier local typecheck log contained the same errors,
so the earlier reported typecheck pass was incorrect and is superseded here.

The correction changes only that type annotation. Runtime guards, invalid-context
vectors, browser timeouts, assertions, collector/exporter and workflow are unchanged.
A clean-checkout reproduction failed before the correction; full root typecheck
and all 30 focused diagnostics tests passed after it. No browser or production
build rerun is claimed for this type-only correction.

CodeQL run 40180809521 succeeded for 6e51e05: analysis 2021747736 reported the same
21 older open findings, zero new findings, with alerts 29–38 still fixed; none were
dismissed. CI retained exactly one approved one-day artifact containing a single
607-byte HARNESS JSON summary, with fixed fields and numeric resource/fixture/run
metadata. No raw traces or sensitive values were retained in that artifact.

This correction is local and unpublished. A new exact public revision needs owner
approval; phase/production refs, staging holds, hosted data and checkout remain unchanged.


### 2026-10-25 — isolated fixtures and noninterfering diagnostics

Remote 100b9db passed 890 service checks and verified 112 migrations with 208
RLS-protected tables, but failed four browser cases (94 passed, six existing
project skips). Diagnostics setup stopped
two remodeling bodies; the two upload conflicts match exhausted shared-user
quota. The local repair keeps quotas, budgets and assertions unchanged, separates
service/browser fixtures, makes two browser setups self-contained, and preserves
service recovery plus explicit browser value/object restart/restore evidence.
See ci-fixture-isolation.md for retained results, skip reasons, recovery boundaries
and pending final-source acceptance. Public source, held staging and live state
remain unchanged by this local repair.


### 2026-10-27 — local Next/prebuilt compatibility checkpoint

The isolated, unpublished `n16` candidate remains based on `fa600c42576b45e8908040847f466912b3cfcd5c`. Next 16.4.3, explicit Webpack builds and a baked OS deployment ID are under local validation. The original checkout, hosted services, production release, staging holds, credentials and payment state were not changed.

The full generated-fixture run passed 925 service tests, service restart/restore, 98 private-browser cases with six existing viewport skips, 63 development marketing cases with one skip, browser idea/proposal/upload recovery, all three builds and marketing CSP/SRI checks. It then failed at the bundle-budget stage because Next 16 removed app-build-manifest.json. Both database phases stopped with exit 0 and all owned application processes exited. No raw server/browser diagnostic files were retained. This was NOT a complete acceptance pass.

A fail-closed reader for Next 16 client-reference manifests now has 16 focused tests; it includes bootstrap chunks, ancestor CSS, every emitted page and canonical asset paths, preserving 140 KiB marketing and 200 KiB OS limits. Actual zlib gzip-level-9 measurements still fail: marketing maximum 162557 bytes against 143360, OS catch-all 231455 against 204800. No threshold was increased, and no page/bootstrap was excluded. Static production-artifact and secret scans passed separately after the failed run. Production marketing and Lighthouse acceptance have not run for this candidate. The full-run source differs from the latest tree only by the subsequently tested budget reader/tests and candidate-only canonical next-env paths plus this documentation.

The invitation compatibility repair now server-normalizes path/query links to a static fragment route, starts one bounded exchange before fragment scrubbing and survives StrictMode replay. Original account/onboarding/tenant/replay checks remain, with explicit 307 normalization/privacy assertions and original POST replay=409. This is local evidence, not hosted Auth acceptance.

Separate offline-build preparation passed 51 generated helper checks and 33 extracted lifecycle/verifier checks with confirmed child-group cleanup and independent review. Accelerated synthetic lifecycle tests do not establish an actual sandbox/build, artifact or hosted routing pass. No new prebuilt artifact was built, frozen or uploaded; no new candidate commit/publication was made.

Next bounded work: preserve this snapshot; prefer an OS-only supported upgrade retaining verified marketing/worker versions, resolve Next per application in build/dev/CI/start commands, and remove the OS bundle excess through genuine separation/optimization without omitting delivered assets or relaxing limits. Revalidate versions, audits, typechecking, all journeys and budget coverage. Freeze an exact source only after these gates; then execute the reviewed offline build and real local navigation proof before proposing public CI/upload.


### 2026-10-27 — narrower OS-only compatibility candidate (acceptance pending)

The active isolated alternative is `n16os`; the earlier `n16` candidate and every failed receipt are preserved. Only OS/root Next is 16.4.3; marketing and email-worker retain patched15.5.28. Application-specific binary resolution covers build, dev, CI, production start and the reference workbench, with explicit Webpack only where supported. Declared/installed versions fail closed on mismatch.

Pure classification values, board lenses and workspace presentation/type boundaries remove accidental client imports of server Zod schema construction. Authoritative schemas and backward exports remain; legitimate billing response/navigation validation is retained. Independent source review found no authorization/schema regression. Fourteen focused tests and typechecking passed.

Fresh resolution exposed nested PostCSS8.4.31 despite the existing root override. Failed trees/locks were preserved. The independently reviewed minimal lock updates only framework/PostCSS families, preserves unrelated locked descriptors, and passes clean npm ci with unchanged SHA256 bcae4db2571c918e11c69c20f96991a3a85bd7d02896a79175ee7abd5887939a. All three apps actually resolve PostCSS8.5.28; full and production audits report0 vulnerabilities. Dependency policy now includes nested workspace nodes and rejects stale PostCSS despite the root declaration.

All three local builds against that final dependency layout passed with network denied and confirmed whole-process-group cleanup. The original bundle limits pass: marketing124.3KiB/140KiB; OS199.7KiB/200KiB. OS headroom is small and remains a required full-run gate; limits and asset coverage were not relaxed. These focused/build results are not a complete final-source suite or hosted acceptance. A fresh complete generated-fixture run follows.

Nothing is committed/published/deployed from this alternative. No hosted database, settings, protection, holds, credentials, providers, checkout or billing state changed. Exact-source freeze, actual prebuilt output/navigation proof, remote verification and hosted acceptance remain separate gates.


### 2026-10-27 — OS-only full run and follow-up guard validation

The complete generated-fixture run finished with exit0 at11:00:30UTC:955 service checks,98 private-browser passes/six existing skips,63 development and63 production marketing passes/one existing skip in each mode. Service and browser-created idea/proposal/upload restart/restore checks, three builds, CSP/SRI, unchanged140/200KiB bundle limits, artifact/secrets and Lighthouse budgets all passed. Both local database phases stopped with exit0 and all owned app processes exited. This is local evidence, not hosted/provider acceptance.

After that run, OS explicitly disables the newly introduced optional Next development MCP/file logger. The actual outbound-restricted loopback probe returned health+login200, MCP404 and zero framework log files; its process group stopped and output was removed. Retained request logs/development traces from this task's earlier focused archives were discarded without reading/copying contents. The main CI already deletes its per-phase development directories in finally; the prior focused archives were the retention gap. Original task data/backups were not touched.

Follow-up metadata guards require explicit baked-ID mode in both Next's required-server config and every Node launcher, with four new rejection cases. Budget CSS imports are parsed with TypeScript rather than a permissive source regex. These post-run changes passed34 focused checks and typechecking; do not describe them as part of the preceding955-check full run. Explicit type generation for all three app versions plus post-generation typechecking passed in a source-only snapshot with reviewed dependency links. The original initial-absence boolean was corrected/not relied upon; explicit typegen exits are the evidence.

The mixed-version lock remains SHA256 bcae4db2571c918e11c69c20f96991a3a85bd7d02896a79175ee7abd5887939a and passed clean npm ci unchanged, strict nested policy and zero-vulnerability full/production audits. Schema bodies/reexports and real billing client validation remain intact. No migration, commercial terms, security/access grants, provider configuration, hosted setting, checkout, holds or production state changed.

OS-only offline preparation tools passed54 helper,55 lifecycle/binding and41 scope checks against their current pinned sources. These use generated fixtures/accelerated lifecycle timing; no actual Vercel artifact or hosted routing is thereby proven. Next steps remain clean exact-source freeze, network-denied standalone build with reviewed public staging configuration, strict whole-artifact/NFT/provenance/ID checks and actual local navigation proof. Any public CI publication or protected upload needs its exact approval; no such action has occurred.


### Local recovery step-up repair — 2026-10-30 (unpublished)

The protected b4 diagnostic observed one password-update401 in the grouped reauthentication/MFA category. This does not establish the exact provider code or password state. The local repair preserves original recovery-link, signed email-intent, session and eligibility checks; binds the established client token to the same provider-verified subject/session/email; and supports a same-request challenge of an existing verified authenticator before updating. Upgraded tokens never replace the original recovery proof or leave the server request.

Provider nonce errors produce a distinct recovery step. A verification-email request occurs only through an explicit button/action, behind the same recovery guards and a three-per-15-minute send limit; confirmation is limited to five attempts per 15 minutes. Passwords, codes and provider tokens are not logged or persisted. Fresh intent/eligibility checks precede update. Successful audit writes now acknowledge success instead of producing the pre-existing false post-update failure; audit/sign-out failures still report that the provider acknowledged a change.

All validation uses synthetic providers/data. Hosted MFA, nonce delivery, replay enforcement and complete owner recovery/login remain unverified. No publication, upload, provider/account policy or credential change is authorized by this local work. Canonical staging remains on b4 until a separately approved successor rollout.

Local verification on the repair source:142 focused protocol/intent/MFA/form checks and1,088 service checks passed; migration/RLS, Unix-socket restart and empty-target restore passed. All three builds, typechecking, formatting, CSP/SRI, existing page-size budgets, production fixture exclusion, dependency policy and secret scans passed. Six production-rendered desktop/mobile cases passed using intercepted synthetic responses and native Chromium sandbox; owned server/browser roots and groups were absent before owned temporary directory removal. The new browser check is invoked after builds in full CI; workflow timeouts and existing assertions/budgets are unchanged. Initial browser rejection-case assertions collided with Next's own route-announcer alert; the final check scopes to the form and asserts exact error text.

Independent review found no code-level blocker. Reuse tests establish fail-closed behavior when the provider rejects a proof. They do not establish one-time TOTP use, immediate JWT invalidation or atomic exactly-once concurrent reset semantics. Real nonce/TOTP reuse and concurrency/session revocation remain explicit hosted acceptance requirements.

### Recovery production-UI startup portability — October 30, 2026

The exact d5 remote CI completed 1,088 service checks, 98 private-browser cases (six skips), 63 marketing cases (one skip), the three builds and restart/restore checks. The new production recovery-UI harness then failed at startup with zero cases executed and verified cleanup. Its original error was discarded, so AppArmor is a documented possible explanation rather than a proven root cause. Later CI audit/CSP/performance stages did not run.

The test-only revision selects Playwright's supported installed Chrome channel on Linux GitHub Actions, retaining native Chromium sandboxing. macOS and ordinary local runs retain the downloaded Chromium selection. No automatic fallback, browser install, dependency update, kernel/AppArmor change, workflow change or timeout increase is included. Separate launch/connect phases and bounded fixed error categories prevent the previous generic startup ambiguity without printing raw browser errors or executable paths.

Eleven focused protocol/form/configuration/privacy tests, full typechecking and formatting pass. Installed Linux Chrome/Playwright compatibility and the remote native sandbox remain subject to exact-source CI; local checks cannot establish that remote launch succeeds. Application Auth code, original form assertions, request restrictions and cleanup are unchanged. No publication, hosted call, account, email or credential action is included.

Six production-rendered mocked desktop/mobile cases also passed locally with native Chromium sandboxing, zero real emails, and verified absence of owned server/browser processes before profile-directory removal. The existing synthetic d5 build was copied only after application/package/lock source equality was verified; the original build remains untouched. The first restricted-executor attempt stopped at initial loopback bind (EPERM), before child creation; its empty owned directories were verified and removed. The subsequent authorized local-test execution preserved native sandboxing and all harness guards. No Linux launch result or hosted recovery success follows from these Mac checks.

### Local integration: default-off provider enforcement — 2026-10-30

The separate unpublished integration checkout adds the reviewed BYOK safety repair from `9614db78fe510a2e86da84c46df8c232b6c414bc`. Direct provider generation and the exported secure transport now require exact `KXRA_AI_ENABLED=true` before vault, endpoint or network work. Caller fixture hints cannot enable a provider; the existing verified local fixture path is unchanged. Tenant-authorized run admission/readiness may still perform database work before this gate.

Five synthetic provider tests, full typechecking, formatting and independent review passed on the exact two-file repair. No real provider call, credential access, publication or hosted change occurred. Recovery CI and its future artifact remain pinned separately to `d5e16ba`; this additional safety change needs aggregate final-source verification before publication or deployment.

The integration also closes the fixture callback-recipient gap in `account-http.test.ts`: same-origin/no-userinfo and guarded local-runtime checks occur before cookie headers. One focused synthetic negative test and full typechecking passed; positive HTTP acceptance remains pending the combined run. `docs/security/auth-alert-review-20261030.md` records the source-level token-digest/password-hash distinction for alerts 1/2, without dismissal or a remote-closure claim. Application Auth behavior is unchanged by this test-only change.

### Isolated launch security triage — 2026-10-30 (local only)

Read-only exact-release-branch CodeQL metadata confirms21 older open findings (11 high,10 medium); the default-branch query is empty and is not release evidence. Local operator/build tooling mitigations replace filesystem overwrite races with exclusive creation, private custody, retained descriptors and bounded public-address-pinned video downloads. See [the full finding dispositions and launch risk register](../security/launch-security-triage-20261030.md). Auth/recovery and billing implementation files were not edited; alert5's callback-cookie origin guard remains with the recovery owner.

Validation passed26 tenant/RLS database cases,148 focused tooling/payment/HTTP cases in a fresh guarded fixture, and7 final adversarial tooling cases; TypeScript, changed-file formatting, whitespace and publication secret checks passed. Provider transport was synthetic; no financial transaction, external send, hosted mutation, shared browser, push, deployment, alias, flag or protection change occurred. Exact integrated CI/CodeQL, hosted recovery/session acceptance, hosted tenant denials and payment-lane acceptance remain pending. Keep existing protections, three holds and13 disabled flags. No paying-customer readiness assertion follows from these local results.


### Token/dataflow reviewer disposition — 2026-10-30 (local follow-up)

Current read-only source/sink metadata and QA evidence refine the remaining11 findings:8 false positives for the reported weakness,2 original outbound-boundary true positives locally mitigated by b21dd40, and1 unresolved media-content condition before newly generated asset publication. See [the detailed classifications and acceptance thresholds](../security/codeql-disposition-20261030.md). In particular alert1's current sink hashes the random reset token for email idempotency, and alert23 is an initial JSON ledger write; prior broad group labels are superseded by the sink-specific review.

The small follow-up restricts saved provider request IDs, forbids status redirects, bounds status metadata to64 KiB and validates returned status/job fields. It preserves uncertain submission ledgers and performs no SDK/provider request.16 standalone checks, TypeScript, changed-file formatting and secret checks passed. Auth/recovery and billing implementation files remain untouched; remote dispositions, exact integrated CI/artifact evidence, alert5 and hosted acceptance remain owned by release/auth/QA/billing. Initial SDK response policy and actual media validation remain conditional manual-tool gates.

### Integrated operator status bounds — October 30, 2026

The unpublished integration includes the reviewed fixed-origin request-ID/status helper and its follow-up resource-bound repair. Status reads retain the 64 KiB body limit, add cumulative limits of 64 empty reads and 4,096 total reads including EOF, preserve exact emitted byte views and bound stalled reads/cancellation. Extremely fragmented legitimate responses fail closed. Combined provider/tooling/disposition/status tests passed 27/27 with no skips, and full typechecking passed; the earlier callback-origin negative test also passed. No manual operator, provider, browser or hosted action was executed by these tests. All remote findings remain subject to exact final-source analysis. Billing, design and operations integration plus aggregate acceptance remain pending.

### Actual hero media validation — 2026-10-30 (offline only)

The supplied2688×1152 PNG and all8 AVIF/WebP exports passed bounded full-raster decode, dimensions, metadata and provenance-hash checks. All8 site copies match; independent in-memory execution of the worker's RGB/Lanczos/AVIF65-WebP82 export policy reproduced every file byte-for-byte. An offline exact-hash raster review helper and3 negative/positive tests were added;19 combined media/security/account checks, TypeScript, formatting and secret checks passed. No asset-owner files or dependencies were changed.

See [the exact hashes, pipeline evidence and supported trust boundary](../security/reviewed-hero-media-20261030.md). The available20-second timing draft also passed full local H.264/AAC decode with network/external tracks disabled, but is not approved for publication. The still hero does not use the historical alert22 MP4; that unavailable downloaded-video condition remains open. Final integrated byte/artifact/HTTP evidence and existing hosted auth/tenant/payment gates remain with release owners. No hosted/provider action, media generation or publication occurred.

### 2026-10-30 — independent launch QA preparation

Isolated checkout at b4ea429 preserves the shared desktop dirty work. Added a credential-environment-filtered QA runner under tests/launch-qa with pure mocked contracts, fresh native service/database acceptance and the unchanged full CI/browser/build/recovery entry point. Initial subset205/205 and wrapper guards4/4 pass; exact integrated auth/billing/design acceptance is still pending. The initial service attempt was blocked before startup by sandbox loopback EPERM and retained; separately approved local fixture execution follows. No hosted/provider mutation, payment, send, secret read, push or deploy was performed by this QA work.

The prioritized go/no-go matrix is docs/operations/launch-qa-2026-10-30.md. All21 retained CodeQL findings remain under the dedicated security owner; pre-coordination source review notes were retained outside this QA commit for handoff. None are dismissed or considered resolved from analysis success. Baseline hosted room jobs/schedules remain explicitly unactivated. Local green checks cannot establish hosted new-customer/provider/worker/payment/production/rollback or payout readiness.

Final independent baseline service phase PASS:1,020/1,020 tests,zero skips;112 migrations/208 protected tables; restart persistence; empty-target restore208 tables/7,896 synthetic rows/49 objects,local RTO4seconds. Initial pg_dump14/server17 mismatch is retained; QA wrapper now selects matching dump/restore PATH with a regression check. Billing d2ee06b independently passes16/16 targeted capacity/webhook tests in a second isolated worktree; final scheduler/combined source still pending. No complete browser/build or hosted acceptance is claimed. See the QA matrix for private receipt IDs and exact source limitations.

### 2026-10-30 — scoped hosted-operations and owner-decision handoff

Documented exact API/worker/UI/SQL restrictions for existing room jobs/daily schedules, truthful baseline marketing wording and narrow missing hosted worker authorization/dispatch infrastructure. No product/worker code changed. Added three synthetic module-execution cases proving all four default-unactivated hosted mutation methods reject503 before room/database/provider work, including fixture-shaped Vercel settings; root typecheck passes. The runner includes these cases for future integrated acceptance.

Current billing evidence confirms Starter£29/one,Team£79/five,Business£199/fifteen GBP/workspace/month and no added VAT; do not repeat old pilot/VAT questions. Evidence-only remaining owner inputs and configuration/payout status are separated in owner-launch-decisions-2026-10-30.md. Exact final combinedSHA, hosted operations/billing scheduler implementation and provider/production acceptance remain pending; no browser,provider,financial or hosted mutation occurred.

### 2026-10-30 — existing-policy reconciliation before owner review

Compared accepted ADR0047 with current workspace paid-access schema: seven-day failed-renewal grace/read-only recovery versus only zero-grace/no-past-due implementation is a specific unresolved applicability/supersession conflict. Exact current terms publication catalogue remains empty. Added launch-policy-reconciliation-2026-10-30.md with evidence, settled cancellation/no-trial/pricing/no-added-VAT/support decisions, refund/retention implementation distinctions and four narrowly framed owner-packet inputs. Recorded staging recovery exception approval is preserved rather than asked again. No legal text, product policy, provider configuration, credentials or financial data changed/read. Exact combinedSHA remains pending for independent acceptance.

### 2026-10-30 — independent operations acceptance and launch data flow

Independently verified operations4a21b80 in task3 checkout: supplied native/boundary/existing job/schedule/provider invocation21/21; adapted default-off ACTIVATE/enqueue/drain/propose guard3/3; extended native scoped-principal forgery/revocation-lock/cancel/UNCERTAIN no-replay invocation6/6. Root typechecking and changed formatting pass. QA tests/docs only are committed separately on codex/qa-operations-4a21; no product implementation was duplicated. Setup failures remain recorded; no authorization/audit/production-fixture guard was weakened. Exact integratedSHA and actual hosted/provider delivery remain pending.

New launch-data-flow-matrix-2026-10-30.md separates code payloads/providers/regions/costs/retention promises from unverified deployment/expiry operations. Confirmed30October22:16UTC owner BYOK/customer-paid AI and worldwide B2B intent are carried forward without repeat questions. Current inspected signup lacks explicit business-authority/location declaration and reviewed worldwide checkout eligibility gate. Unknown proration is not no-proration; the portal's cancellation-enabled boolean does not alone establish period-end mode. No closure-wide90day content deletion/further35day backup expiry or12month/sixyear disposal operation was verified merely from stored release-policy metadata or request intake. Proposed disclosures are review-only, not published. Provider/legal/foreign-tax constraints remain concrete precharge gates; no private financial data, secrets, provider/account changes or charges were used.

### Local queued-grant authority correction — 2026-10-30

The isolated operations follow-up rejects/hides ordinary hosted browser drains, restricts empty-grant execution to the guarded fixture mode and separates pre-grant admission from grant-bound runtime dispatch/publication. Existing on-demand runs and stop controls remain separate. Native withdrawal/atomicity/replay and existing job/schedule/provider tests passed 23/23 before one final fixture-only causal/cleanup clarification. Its exact-source rerun is pending local shared-memory capacity (initdb stopped before server start); final typecheck, formatting and OS build passed. See the operations candidate packet for source-specific evidence, preserved failures and remaining migration/billing/hosted gates. No global IPC, credentials, provider or hosted state changed.

### Local business/BYOK admission candidate — 30 October 2026

Prepared isolated fail-closed business declaration/eligibility candidate on d5, with no hosted actions or shared signup/checkout edits. New page/API, private policy/review schema proposal and payment fences are documented in business-admission-candidate-2026-10-30.md. Signup/billing linkage is an unapplied integration patch requiring parent/release/billing coordination. Final terms, jurisdiction/provider/tax evidence and aggregate acceptance remain gates; worldwide applications do not establish unrestricted coverage.
# Isolated admission policy supersession correction — 2026-10-30

Based on admission `2efac7c`, the local correction makes first enablement sticky and server-managed. Never-enabled drafts remain inert; a withdrawn or expired activated successor cannot resurrect older reviews. Reopening requires a newly appended/enabled policy and a fresh matching review. Existing ACL, identity, MFA, checkout and enable/disable interfaces are preserved. Six pure/source checks pass. New native regression assertions are prepared but unexecuted because QA owns PostgreSQL capacity; no database was started or queried by this task. Actual provider-dispatch binding and worldwide eligibility evidence remain separate release gates.

## 2026-10-31 app-only local composition

Composed app/security/Auth/billing/admission/operations changes without canceled visual redesign commits. Added ordered local migrations 0114 operations, 0115 business admission, 0116 default-off reduced billing shadow, and 0117 unmatched-event quarantine after existing 0113 scheduler. No hosted migration or activation is authorized or performed. 0117 can quarantine existing unproven associations and stop their reconciliation; preserve this disclosure for future hosted approval.

Generated-only combined billing lifecycle passed 481 service checks and 14 native checks per LIVE/STAGING_SANDBOX mode (509 total, zero skips), with both servers stopped. Receipt: /private/tmp/kxra-billing-acceptance-OJggSt/receipt.json. First startup failed before SQL because locale was absent; preserved separately under /private/tmp/kxra-billing-acceptance-8C2oL8. Measured final schema: 117 migrations, 214 protected tables, 207 exposed functions. This is local synthetic evidence, not hosted recovery/customer/payment acceptance. Full final-source platform acceptance and unchanged 200 KiB client budget remain pending.

Client budget correction: release review packet text/checklist and recorded receipt presentation now render on the server, while a small client island retains the exact POST/checklist/digest/error/refresh behavior. Recorded review timestamps now use server-local formatting rather than browser-local formatting. Two actual-handler synthetic regressions pass; API owner/MFA/digest/expected-check validation is unchanged. Production OS build passes; largest shipped page is 204530/204800 gzip bytes. This small margin must be rechecked on final source/artifacts.

Full app-only de9d029 acceptance stopped at service stage: 1189/1242 passed, 53 failed, zero skips. This receipt is preserved; no browser/recovery/build stages from that run are claimed. Root is correcting stale measured contract counts and a missing synthetic business review; operation fixture failures and subsequent missing tenant selection are investigated independently. No security/auth fallback was changed.

0114 role-none capability disclosure: kxra_app receives schema USAGE on kxra_room_worker and non-grantable EXECUTE on next(uuid), maintain(uuid), health() only. These SECURITY DEFINER entry points perform delivery discovery/receipt writes, operational reconciliation/retention and aggregate health. Future hosted 0114 approval must explicitly cover this access expansion. Runtime role inspection now declares a V2 exact ACL profile and reconciles all ACL dependencies; it must reject extra schema CREATE, other/overloaded functions, table/column/default grants, any grant option, unexpected grantor or ingress grants and missing required RPC permissions. The inspector does not grant or repair anything. Hosted approval/activation remains pending.

Review follow-up: runtime ACL inspection rejects a procedure/aggregate replacing an ordinary approved function, and reconciles PostgreSQL 16+ membership ADMIN/INHERIT/SET options explicitly (false/false/true). Pre-16 verification retains role NOINHERIT/SET ROLE semantics. The live role operator shares the same exact ACL validator rather than retaining a conflicting blanket-zero check. Native mutation negatives are synthetic and rolled back; no hosted roles were changed.

Follow-up full 5d0dd6f run: 1240/1246 service tests passed, six failed, zero skips. Two operation assertions now model SKIP LOCKED fairness with one fresh post-burst wakeup and reach the MFA guard using admin-captured owned fixture inputs. Four later tests exhausted the original seed actor's unchanged 20-run daily quota because added operations cases shared that actor. Operations delivery and maintenance now run on separate serial generated fixtures between the original service and browser phases. All four operation native/boundary files remain selected explicitly; no original assertion, quota or time budget was removed or raised. Each operation dataset additionally retains count/digest proof through restart and empty-target restore. Original service and browser-produced recovery datasets remain intact; no combined-dataset equivalence is claimed.

Every preliminary phase must exit successfully before the next fixture starts. Teardown independently requires pg_ctl status=3 after successful stop; failure/unknown marks the child nonzero without replacing an original test failure. Recovery proof is bound to exact source/run and one of two operation phase identities before database access. Only allowlisted noncredential fields are hashed inside PostgreSQL; no raw rows, fencing tokens, keys or content are returned.

## Production hosted-auth boundary correction (local only)

Full c888266 acceptance passed 1227 service checks, 7 delivery and 19 maintenance checks, each source-specific restart/restore, 98/104 private-browser cases (six unchanged viewport skips), 63/64 development marketing cases, all three builds, six native-sandbox production recovery forms, CSP/SRI and client budgets. It stopped at the unchanged production artifact scanner because new hosted worker guards imported the development selector name through the shared database module. No fixture identities or secrets were reported, and no scanner exemption is introduced. Production marketing/Lighthouse were not reached.

Hosted guards now use a shared production-only Supabase configuration validator: exact staging/production project URL, public-key presence and strict nonlocal HTTPS origin. Own feature flags still short-circuit before configuration/secret reads; bearer comparison, SQL grants, MFA and provider calls are unchanged. The existing signup configuration delegates to that same policy, with localhost/IP origins additionally rejected.

Truth-table disclosure: a contradictory legacy selector label with otherwise valid production Supabase configuration no longer disables the capability check. It cannot select fixture authentication: shipping localModeConfiguration is false, localPrincipal is null and fixture issuers are unavailable; the only production identity flow verifies Supabase user/claims. Tests explicitly cover this distinction and real development/loopback fixture rejection. This is not an identical selector truth table. Public-key presence does not verify key/project compatibility or database target identity, and hosted acceptance is not established. All hosted feature flags remain off; no deployment/settings/account action occurred.



- 2026-10-31 final local correction: OS production-client Webpack uses size module identifiers; follow-redirects is patched to 1.16.2. Marketing, catalogue and all OS components remain identical to `8319`. See [CI/security correction](ci-correction-2026-10-31.md) for validation, cache tradeoff and remaining remote/hosted gates.

## 3 November — isolated paired-agent slice

Base43e3906859b58e69370a1069a44e6dc1cefc6d03, separate codex/byoa-paired-agent worktree under .runtime/byoa-paired-agent. Added proposed0118 fixture-gated pairing, private agent capability sessions, exact approved text-task leases, one-time dispatch, uncertainty/no replay, original-thread synthetic drafts and revocation fences. Manual bridge/guard/MANUAL_UNVERIFIED unchanged. Ten unit/protocol+DB/HTTP cases and desktop/mobile UI paths pass in a fresh small serial cohort,118/216RLS verification, lint/OSbuild/200KiB OSbudget/source-secret checks pass. Independent review findings resolved. See docs/workspace/paired-agent-slice.md for exact failures/fixes, resources, protocol reference and non-activation gates. No full-platform competing fixtures, real credentials/provider calls, live pairing, installation, file/shell tools, push or hosted changes. Frozen release/original dirty files untouched.

## Paired agent executable transport follow-up — local only

The isolated `codex/byoa-paired-agent` follow-up to35eb760 adds a fixed-argv Codex stdio process supervisor, memory-only foreground device lifecycle/command runner and stub-only subprocess/HTTP acceptance. The unpublished0118 definition is corrected to use its own resolver schema from first installation; proposed0119 asserts the safe boundary and adds exact task status for cancellation. Independent source review findings are fixed; live provider, credentials, installation, pairing and hosted changes remain pending approval. See [transport contract and acceptance](../workspace/paired-agent-transport.md); exact final source/evidence is retained in this worktree's ignored runtime manifest.
## 2026-11-03 — isolated local customer connector slice

Added a synthetic-notes connector registry, durable scoped lifecycle, restricted agent capability and exact-payload customer approval with atomic synthetic execution. No external integration or hosted activation. Focused local SQL/HTTP proof passed 12/12 tests and all 117 release migrations plus the connector proposal/RLS checks. See [scope, architecture and limitations](customer-connector-slice-2026-11-03.md). Independent review fixes were applied and retested. This does not establish launch readiness or Kylon parity.

Final broader validation: 1,242/1,242 legacy service tests passed on fresh release 117 fixtures, plus migration/RLS, restart and restore verification. All three builds and artifact/budget/CSP checks passed. Frozen staging migration discovery remains unchanged; connector DDL is a disposable-harness-only proposal.

## 2026-11-03 — local customer connections UI and mock adapter

Retained secure checkpoint `5962a56` and added a development-only customer Connections page, explicit scope/review/approval/execution lifecycle, and a fixed mock adapter with shared server/client result validation. Final focused proof passed 23/23, including desktop/mobile browser flows, lost-response reconciliation, malformed-success responses, expiry, cross-user isolation and latest 50 ordering. Independent final review found no blocking issue and passed 4/4 pure tests. Frozen release 117 migration discovery remains unchanged. See [UI handoff and limits](customer-connector-ui-slice-2026-11-03.md). No external provider or hosted action occurred.

Follow-up production proof passed against the built OS with no database/provider credentials/signing key: Connections page404, agent API503 and unauthenticated customer API401. Final OS build, artifact/budget/CSP and source checks passed; no running checks or local blockers remain.

## 2026-11-03 — durable GitHub connector outbox and reconciliation (local only)

Added fixed GitHub issue-comment protocol code against a persistent local fake endpoint, durable exact-approval outbox/receipts, single-attempt claim fencing, cross-connection uncertainty holds, fake grant-reference lifecycle and customer outcome recovery. Dedicated proof 39/39 plus actual worker/database/provider restart passed; extra isolated wire regressions 6/6 and independent review 6/6 passed. Fresh current-source legacy aggregate 1,242/1242 plus migrations/RLS/restart/restore passed. Production build/artifact/budget/CSP/source checks and actual denied-page/API HTTP checks passed. Frozen release 117 discovery is unchanged. See [outbox handoff](github-outbox-slice-2026-11-03.md); real OAuth/provider acceptance and hosted activation are neither implemented nor approved.

## Offline Codex policy correction aftera9a025f

The isolated paired-agent branch replaces retired untrusted approval with on-request plus request termination, explicit capability disables, disposable configuration and strict pre-turn stub acknowledgements. Real/default CLI launch now refuses because no installed version is accepted. Independent review's early-notification ordering finding is fixed. No migration/auth architecture, OS permission, credential, real provider or hosted state change. See [policy correction](../workspace/paired-codex-policy-correction.md) for scope, evidence and remaining live gates.


## 3 November — isolated combined local integration

Final paired5e724, connector f51ef62 and custom-app2278702 histories are composed only in the task-4 clone. Task/account-specific dual-credential orchestration, independent human write approval and schema review import are implemented as an unnumbered fixture extension. Combined restart/restore, ACL, UI, budget and full CI acceptance is in progress; see [contract and exact remaining scope](local-feature-integration-2026-11-03.md). Frozen release, source feature worktrees and hosted/provider state are unchanged.


## 4 November — full canonical CI passed; native lease handed off

The isolated integration has passed full canonical CI at56a34ef, complete extension-installed crash/restart/restore and source/restored browser proof, and independent review. Code commitdd0f49d adds final verification-only hardening; its targeted rerun and production/dedicated regressions remain pending the staging-precheck shared-lease opportunity. The previous CI lease was released with all four cleanup receipts confirmed. See [exact evidence and remaining gates](local-feature-integration-2026-11-03.md). No source feature branch, frozen release, hosted/provider state, real credentials, charges, push or deployment changed.


## 4 November — final recovery, production denial and connector regressions passed

The final combined run from `b661c7c` verified the current `dd0f49d` code: complete extension-installed atomic restore, three fresh application identities, actual worker crash with no POST replay, exact private ACL/data/sequence inventories, and source/restored desktop/mobile browser and idempotent receipt flows. Production HTTP denial and the dedicated connector checks (39 focused plus six overlapping wire checks) and restart passed. All own leases are released; PostgreSQL status 3 and application port absence are verified. The corrected staging precheck has the next shared-lease opportunity; the dedicated custom-app regression is prepared but unstarted. [Current report and evidence](local-feature-integration-2026-11-03.md). No hosted/provider/real CLI/customer-data/push/deployment activity occurred.


## 4 November — local integration acceptance complete

After the corrected staging precheck confirmed seven native cases and released its own lease, the dedicated custom-app cohort passed 16/16 cases at `7834697`, with 119 migrations / 221 protected kxra tables. PostgreSQL status 3, absent PID file, refused app port and exact own-lease release were verified. Full canonical CI, final combined crash/restart/restore, source/restored desktop/mobile receipts, production HTTP denial, connector regressions and independent review are all passed. The local scope has no remaining blocker. [Acceptance, reproducible inputs and later release needs](local-feature-integration-2026-11-03.md). This remains a synthetic local prerequisite: no hosted migration, deployment, real credentials/provider/CLI/inference, charges, push or marketing send occurred.

## 4 November — isolated synthetic vault and receipt worker

From integration `8016c2e`, the isolated `codex/github-vault-synthetic-20261104` branch adds an encrypted fake-token broker, exact synthetic installation binding and attempt-only historical receipts after identity withdrawal. The new code remains opt-in and loopback-only; production routes and migration discovery are unchanged. Final focused proof passed 13 new cases plus six existing wire checks; lint and independent source review passed. Aggregate regression passed 1,285 service cases, restart and restore; dedicated connector regression passed 39 cases plus six overlapping wire checks and durable restart. All fixture leases were released. [Implementation, evidence and real-provider prerequisites](github-vault-synthetic-2026-11-04.md).


## 2026-11-04 synthetic vault integration

Reviewed checkpoint `70d2072` merged into the isolated integration lane. The combined fixture/recovery catalogue now includes its private vault and receipt state; concurrent worker permit capacity is reserved before awaiting a claim. See [local vault integration](vault-integration-local-2026-11-04.md) for scope, evidence and remaining real-provider gates. No hosted or real-provider activation.


## 2026-11-04 billing deadline test correction

The exact3538071 full canonical CI exposed a reproduced wall-clock/timer ordering assertion. The correction retains the real20ms hung-body timer and production behavior while using an injected logical expiry clock and adding post-expiry provider/SQL/receipt checks. See [deadline correction](billing-deadline-test-correction-2026-11-04.md); the failed original result remains preserved separately.

## 4 November — isolated synthetic custody boundary

From integration `0912eb8`, branch `codex/github-custody-boundary-20261104` moves fake-token encryption keys into an IPC-owned disposable process and wires a bounded asynchronous custody port into the existing broker/local provider adapter. Post-decrypt SQL authority, key-retirement and workload-revocation fences pass; no production route or real provider/vault access is enabled. Focused proof passed 15 new custody plus 14 existing vault/receipt cases and six wire checks; lint and independent review passed. Aggregate regression passed 1,285 service cases, restart persistence and empty-target restore; all own fixture leases released. [Evidence, integration overlaps and exact production/approval gates](github-custody-boundary-2026-11-04.md).


## 2026-11-04 combined custody integration

Checkpoint58c5958 merged conflict-free. Combined recovery now retains memory-key coverage and adds an isolated custody-envelope cohort; reviewed bounded child cleanup fails closed on uncertain exit. Focused30+6wire andlint pass. See [combined custody integration](custody-integration-local-2026-11-04.md) and the enclosing acceptance receipt for exact-head recovery/CI status. No hosted or real-provider activation.


## 2026-11-04 hosted release guard and next-work handoff

Additive source/target guards refuse fixture migrations/extensions in hosted migration/seed/bootstrap operators while local119 discovery remains. Current integration intentionally reports BLOCKED offline. Exact117 native verification and final checks are recorded outside source. See [release guard](production-release-guard-2026-11-04.md) and [provider eligibility/setup handoff](provider-eligibility-setup-handoff-2026-11-04.md). No hosted action or new provider feature.


## 2026-11-04 production117 review strategy

No enabled production dependency on fixture0118/0119 was found. An exact-hash local builder prepares a separate117 review candidate with explicit exclusions, preserving the integrated119 lane and guard. The target-prefix planner remains read-only/no-apply; initialized production still needs a separately reviewed upgrade path. See [production117 strategy](production117-manifest-strategy-2026-11-04.md) for dependency, CI-cohort, failure/rollback and remaining-decision evidence. No migration execution is claimed while the no-apply scope is clarified.

## 4 November — AI connection admission contract candidate

From accepted `9e2fe569`, isolated `codex/ai-business-admission-20261104` binds real model connection intents, credential generations and run dispatch to exact current business/provider review. Missing/stale review stops vault/network work; shared queued/publication checks remain fail-closed. Focused29/29, lint, OS build/budget/artifact checks and independent review passed. Aggregate baseline1,285-case service/restart/restore regression passed; all own fixture leases released. No release-guard files, baseline migration, shared setup UI or hosted/provider state changed. [Integration contract, evidence and policy/UI/release gates](ai-business-admission-2026-11-04.md).


## 4 November — isolated structured AI resume preparation

Own-intent status API, strict public DTO and lazy resume UI prepared on the separate AI admission branch. Exact reviewed references resume with re-entered keys; missing business authority, provider mismatch, expiry and session changes have explicit next steps. No keys enter browser state/storage. Proposal SQL is unapplied, so native authorization/recovery and production policy remain unverified. See [decision packet](ai-resume-policy-packet-2026-11-04.md).


### Disposable native acceptance after scope clarification

Parent authorized only fresh disposable local cluster DDL. The structured resume proposal executed inside a rolled-back test transaction:38 focused checks and migration/RLS verification passed, with exact owned socket/data-directory isolation and stop0/status3/noPID cleanup. First failed timestamp-fixture log retained; corrected fixture preserves all constraints. See updated policy packet for remaining full recovery/concurrent race/real end-to-end/canonical-CI and production policy gates. Hosted/existing databases were untouched.


### Complete structured-resume local acceptance

The exact committed complete runner clones a fresh owned source/runtime, preserves fixture-only restrictions, and uses unchanged application routes with signed loopback Auth and real disposable PostgreSQL. Browser pending/review/exact-reference save, graceful restart, exact extension catalogue/data/sequence restore and restored-only browser marker passed at c436346; final source retains full snapshots/hashes for reproduction. All five deterministic concurrent authority-loss cases deny saves without persisting credentials/bindings. A replacement private helper's inherited PUBLIC EXECUTE was revoked; the strict allowlist remains unchanged. Full canonical CI is separately keyed to the exact candidate head, never inferred from focused results. Run `node scripts/verify-ai-resume-complete.mjs` and `node scripts/integration-ci.mjs` from a clean committed candidate with the shared native lease free. No merge, hosted changes or policy approval is implied.


2026-11-04 production composition: full requested feature launch remains the objective. Hus explicitly rejected reducing scope for speed. No pilot substitution, terms/financial-policy change, hosted operation or deployment is authorized by this local composition.

## 4 November — full-feature production composition review

Hus rejected scope reduction; full-feature launch remains required. A separate checkout combines b3b5 release guard and3b4 resume without changing source branches. Reviewed production AI payload targets exact117→genuine118, with no policy/financial seeds and hosted operators unchanged/closed. Native117 and fresh118 each pass38 cases, transactional rollback/legacy denial and250-table568-function populated restore pass. All remaining feature bundles stay required and blocked; no pilot substitution or deployment. See [composition boundaries, evidence and genuine policy decisions](production-composition-2026-11-04.md).


## 4 November — independent human review application wiring

An isolated branch adds default-off internal owner review UI/API backed by exact customer/provider/policy grants, frozen request authority and immutable decision/withdrawal receipts. No authority is seeded. Native blocked-lock races, actual browser lost-ack read recovery and installed-schema restore are exercised separately from canonical119. See [operator review handoff](review-operations-2026-11-04.md) for exact scope, reproduction, custody/grant decisions and production migration gates. Full launch scope and existing customer commitments remain unchanged; no hosted or provider action. Final commit-specific acceptance is retained outside source.


## 5 November — review operations production composition

The entire reviewed five-commit operator branch is merged into an isolated composition, preserving both source checkouts. A new offline hash-bound117→genuineAI118→review119 cohort rejects fixture history and arbitrary extensions; original hosted guards/operators remain unchanged. Combined acceptance explicitly checks catalogue/data/ACL and both public-ledger rollback, fresh/upgrade equivalence, browser review/withdrawal and restored no-duplicate authority. See [composition handoff](production-operations-composition-2026-11-05.md); final exact-head results remain external evidence. Default-off, policy/hosted/full-launch gates and existing commitments remain preserved.


## 5 November — offline production GitHub HTTPS boundary

An isolated branch after bde07e3 implements a separate default-off fixed-origin/TLS/DNS-pinned executor with exact server binding/lease/approval checks, mandatory irreversible attempt-consumption port, bounded sanitized responses/rate evidence and no automatic retries. Fixture adapters, production503 routes and migration guards remain unchanged. See [blocker assessment and precise handoff](github-production-transport-2026-11-05.md). Production durable consumption/outbox/worker, broker/installation/custody and actual provider acceptance remain unimplemented or gated; pairing still requires genuine schema/admission and real CLI/tool/auth acceptance. Native tests use only owned loopback TLS and generated synthetic material; final source-specific receipts remain outside source. No provider calls, real credentials, hosted action, activation, deployment or spending.

## 2026-11-05 — isolated GitHub production outbox SQL boundary

Implemented a default-held, unnumbered production outbox payload and injectable server adapter on the reviewed transport branch. Dedicated disposable SQL acceptance covers exact approval/purpose separation, one committed consumption, lost acknowledgment, withdrawal/deadline races, existing review operations, graceful restart and extension-installed empty-target restore without replay. Independent review corrections include authority phantom fences, post-wait expiry, receipt qualification, generated-column trigger handling and implicit FK lock ordering. Final evidence is commit-specific; see `github-production-outbox-2026-11-05.md`. No production route activation, hosted migration or real provider access.

## 2026-11-05 — external rollback fence

Added mandatory transport reservation and irreversible external SEND consumption keyed by stable write ID, plus separate epoch/HOLD/reconciliation authority in an unnumbered independent-store payload. Disposable two-cluster tests exercise actual pre-claim/pre-consumption app restores and no duplicate fake POST. Monotonic transport deadlines prevent delayed promise continuations from bypassing timeout. Production remains held pending independent-store durability, workload/realm authorization and verified worker-drain/fenced-egress restore admission; see `github-external-rollback-fence-2026-11-05.md` and exact-head evidence.

## 2026-11-05 — full reviewed GitHub composition integration

Merged the complete transport/outbox/external-fence delta into an isolated branch from production composition bde07e3. Merge 01e8e52 preserves both parents and reviewed runtime tree91bff50 without conflicts. The integration manifest pins component source and unchanged release guards; execution remains default-off and all external durability, realm continuity, quiescence and full-feature production gates remain held. Final exact-head canonical browser/CI and dedicated native evidence are recorded separately in the sibling acceptance handoff.

2026-11-05 — Isolated payment-repair branch based041d200 now requires payment_method_update.enabled=true before modern portal POST in LIVE/sandbox, retaining plan updatesOFF/cancellationON and all authority checks. Synthetic regressions confirm malformed/missing/false settings deny before POST and past-due paid proof staysDENY during authorised billing repair. Final234/234 focused checks, types/format/secret/diff pass; one stale positive fixture initially failed and was corrected. Added exact-file receipt and offline capacity design/projection: example16-workspace headroom2s,4s claim fails, independent read-allocation shortfall. No SQL/policy/schedule/credential/provider/hosted/financial changes or native fixture startup. Hosted configuration/card-repair and later capacity implementation/acceptance remain separate.

## 2026-11-05 — payment-repair production composition

Merged the compatible8eb3f9d payment-method repair guard onto accepted041d200 in a separate branch. Merge24678ce preserves both exact heads; only the shared modern portal response schema changes at runtime. Customer pricing/terms, paid-proof policy, schedules, release guards and default-off flags are pinned unchanged. Final exact-head local full acceptance and independent evidence review are required; hosted repair/configuration and capacity remain unaccepted.

2026-11-05 — Isolated d60a463-based refresh-session candidate reuses one verified connection per invocation while retaining separate transactions/current identity checks and unchanged authority/read/scheduler policy. Native20-transaction comparison reduces connections20→1; eight real PostgreSQL cases plus139 module/regression cases pass. Cleanup reserve inside55s and idle-error handling fixed during adversarial review. Native fixture1GZPSI stopped/released; receipts/source hashes retained. No TLS/hosted throughput guarantee or solved read-allocation claim; retained-socket capacity tradeoff documented. No schedule/provider/credential/financial changes, migration or activation. External integration source review remains separate.

2026-11-05 local refresh-session composition: reviewed 03c5c917 merged into isolated d60a463-based branch at a04422db8eba507cfb7516eff90bd8652dc25511; no runtime conflict changes, source/authority pins in production-refresh-integration-v1.json. Exact integrated-head acceptance pending; hosted/provider/capacity/slot/activation gates remain. See production-refresh-integration-2026-11-05.md and sibling acceptance-evidence.

## 5 November — isolated paired launch-admission contract

From exactd60a463, a separate branch adds a strict source/runtime/session-bound launch gate with mandatory atomic one-shot consumption and publication ports, earliest-expiry aborts and finite uncertainty/no replay. Production ports/schema/measurement/immutable launcher remain unimplemented; no gate or real CLI is activated. See [bounded implementation and integration/live gates](paired-execution-admission-2026-11-05.md). No SQL, credentials, persistent grants, provider, hosted, deployment or spending action.

## 5 November — paired authority store, local review candidate

Continued isolated checkpoint80a81aa with an unnumbered dedicated-schema RLS/consumption proposal, separate-store one-shot task fence and injected default-off storage adapter. No production execution/publication/activation port is supplied. Independent expiry/binding/project-lock/nullability findings corrected;42/42 focused checks and lint/dependency/publication/marketing/secret checks pass. See [scope and acceptance status](paired-authority-store-2026-11-05.md). Native DB/ACL/concurrency/restore acceptance awaits the foreign integration fixture lease; authored tests are not acceptance. No hosted/provider/credential action occurred.

Paired-store follow-up checkpoint: final source review closes null-fence/direct-SQL validation; no concrete source findings remain. Native verifier attempted from clean ea1cbd1 and stopped at the live foreign fixture lease before clone/resource startup. DB/ACL/concurrency/restore proof remains pending, not passed. Existing JS implementation and42-check stub/unit evidence unchanged by final SQL/harness correction; source manifest/log paths in the paired-store handoff. No task-owned database process exists.

Paired-store native acceptance completed: exact code8c2ca36692b0f09d071d416091c74362a52605d4 passed14/14 in owned `/private/tmp/kxra-pas-aOvR35`, including actual app backup restore, concurrency, SQL/RLS negatives and348-function unchanged effective ACL comparison. Initial fixture seed-audit error was corrected without weakening authority checks; both failed/successful runs have clean two-cluster shutdown receipts and released only their own lease. Independent read-only source/evidence review reports no concrete remaining findings. Production remains unwired/default-off; HTTP/UI, policy/device issuance, contained launch/publication and real-provider/hosted gates remain open. See paired-store handoff for exact artifacts and boundaries.

## 5 November — isolated paired setup/policy candidate

New `codex/paired-setup-policy` branch from accepted a737c82 adds request-only authenticated setup, disabled private agents, explicit no-credential/no-activation receipts and composition of current legal/paid/business/AI/paired-transport policy. Subscription route remains provider-confirmation hold. Old storage helpers are revoked and RLS/consumption rebound to composed authority; permit expiry includes MFA/membership.25 focused tests/types pass; native/HTTP composition proof initially pending. See [scope and gates](paired-setup-policy-2026-11-05.md). No hosted/real credential/provider action.

Paired setup/policy acceptance completed: exact3cc71600846d520c9fdbe3fea67e6eddbee6678d passed26 native scenarios in `/private/tmp/kxra-pas-M303Bw` (14 accepted storage/restore +12 setup/policy/HTTP),46 focused regressions and static/security checks.353 private-function effective records unchanged; no anonymous or renamed-helper/sequence bypass. Initial test Date conversion error corrected without relaxing bounds. Independent source/evidence review has no remaining findings. Both owned clusters independently stopped, PID files/lease absent. No credential/activation/subscription permission or real/hosted access granted. Actual auth/session/route/UI, device pairing, operator issuance, contained launch/publication and live acceptance remain open.

## 5 November — local paired setup UI candidate

New isolated `codex/paired-setup-ui` from b2a9715 adds a standalone request-only page/API, owner-scoped selector proposal and explicit opaque synthetic-identity boundary. Production stays503/unavailable, agents disabled and no credentials issued. UI unknown outcomes hold all mutations until explicit status recovery; early review findings corrected.29 focused tests/types pass; browser/native/build acceptance pending. See [local UI scope and gates](paired-setup-ui-2026-11-05.md). No real auth/provider/hosted action.

Paired setup UI accepted locally on exact e7c338ccda52dcc2745ae08313298af729164781:31 native/browser-to-DB scenarios and51 focused regressions pass, plus lint/types/deps/publication/marketing/secrets. Actual1440/390px save/reload/cancel and lost-ACK recovery retain one request with no activation/credential. Production build24pages passes204800-byte limit (largest204021); built API503/pagepaused even with fixture flags. Independent source/evidence review has no findings. Browser/Next/port/clusters/build cleanup independently confirmed, own leases released/shared absent. See paired-setup-ui handoff for exact receipts/screenshots and corrected boundary history; real auth/pairing/execution/hosted gates remain open.

2026-11-05 local paired composition: complete300179a branch merged at 4766cbea2912a5c681e3a4da96b74cce892d818a onto d650a8d, retaining both documentation tails. Independent review exposed composed row/fence/FK inversion; narrow local correction and genuine119+GH+paired race/restore/browser proof added. Existing manifests unchanged, exact default-off fixture suffix reviewed. Combined exact-head acceptance pending; all live/hosted/provider/financial gates remain. See production-paired-integration-2026-11-05.md.


## 5 November — default-off production custom-app path

Closed the fixture-only HTTP/SQL and independent-review gaps on an isolated branch based exactly on integrated commit `835b757`. Added verified Supabase/signed-session, current live-paid tenant authority, immutable review/publication/record paths and hosted navigation. The unnumbered production payload/manifest are review-only; no canonical migration discovery or hosted target changed. The synthetic native lifecycle/revocation/restart/fresh-target recovery proof passes. All production builds, unchanged 204,800-byte OS budget, artifact and secret checks pass. Independent final review found no remaining concrete high/medium defects. Final canonical 1,400/1,400 tests, migrations/RLS/restart/restore and focused 9/9 tests pass; exact dedicated extension receipt and scope are in the [integration handoff](custom-apps-production-2026-11-05.md). Trusted original-session token-hook provisioning, cohort approval, feature activation and real hosted acceptance remain gates.



Production apps integration: see `production-apps-combined-2026-11-05.md` and `packages/release/production-apps-integration-v1.json`. Entire reviewed branch integrated locally; exact-head combined acceptance pending. No hosted change or activation.


## 5 November — original-session attestation implemented locally

On an isolated branch based exactly on `2b74d66`, implemented immutable provider-session capture and a private token hook that preserves the original account version through refresh. The existing verified server identity and paid/tenant checks now carry and validate the signed provider session ID. No old session backfill or hosted activation was supplied. Dedicated signed-synthetic SDK/HTTP/DB/revocation-race/restart/fresh-target proof passes; canonical 1,404/1,404 tests, migrations/RLS/restart/restore, all builds, unchanged bundle budget, lint/artifact/secrets pass. Independent final review found no remaining concrete high/medium defect and checked receipt hashes against source. [Implementation, exact evidence and live acceptance gates](custom-app-original-session-2026-11-05.md). Real Auth schema/role/transaction ordering, hook configuration, hosted browser acceptance and coordinated older-restore session invalidation remain gates.



Original-session combined local integration: see `production-session-combined-2026-11-05.md` and exact source manifest `packages/release/production-session-integration-v1.json`. Hook/configuration/activation remain off; current exact-head acceptance is tracked by the retained task evidence handoff.


## 7 November — local period-end cancellation guard

Modern LIVE/sandbox portal creation now rejects immediate, missing or malformed cancellation modes before POST, preserving the settled paid-period-end promise. The source correction passed 277 focused synthetic regressions, with a retained failing-before proof and independent diff review. No provider or hosted action occurred. See [handoff and remaining customer gates](cancellation-period-end-2026-11-07.md) and [source-bound receipt](evidence/cancellation-period-end-2026-11-07.json). Exact-composition aggregate and hosted acceptance remain required.

## 7 November application cohort integration

Created separate exact application125 migration artifact from reviewed canonical/production payloads without changing existing migration history or hosted operators. Combined source0b5d453 passes native per-migration atomic rollback, fresh/upgraded catalogue/ledger equivalence and empty-target restore with verified owned cleanup. Source22 regressions and types pass; independent review resolved preflight lease cleanup. Payment cancellation guard eb818e is merged. Hosted paired setup session fence and final combined acceptance remain pending. See application-release-cohort-2026-11-07.md for exact scope and limitations. No hosted change, remote publication, activation or spending.


Cancellation composition follow-up: preserve historical payment/paired manifests byte for byte and accept only four exact reviewed source transitions through a test-only helper. Negative substitution tests and the 118-case payment/refresh/GitHub/portal subset pass. The paired test fallback is coordinated with the service worker; final combined aggregate acceptance remains pending.


## 7 November — paired setup original-session fence

Prepared an additive production SQL payload and owned native verification for stale provider-session denial. Existing request idempotency and authority stay intact; the narrow runtime helper and Auth writer use the paired transaction fence without reversing custom-app lock order. No canonical migration, historical profile, hosted target, payment or activation is changed. See [scope and verification](paired-setup-session-local-2026-11-07.md).


## 7 November — additive application126 operator

Prepared a separate target-bound incremental117–126 migration command, preserving hosted117 and all existing SQL/manifest bytes. It uses read-only plans, exact source/prefix/catalogue checks, real ledger entries and per-migration atomic recovery. Local proof and independent review are tracked in [operator handoff](production-application-operator-2026-11-07.md). No hosted call, credentials, Auth-provider configuration, activation, remote push or payment is authorized by this work.


## 7 November — actual 82→126 migration preparation

Added a separate 82–126 upgrade path after read-only production reconciliation identified 82 genuine migrations. The path preserves enabled ledger RLS, complete historical provenance/microsecond timestamps and metadata, and reports residual service_role grants as explicit apply blockers rather than repairing them. All 44 migration transactions and reconciliation paths are covered by the new owned local verifier. See [upgrade scope and remaining gates](production-application82-upgrade-2026-11-07.md). No hosted mutation, permission, activation or spending occurs in this work.


## 7 November — source-only publication guard candidate

Prepared a separate local candidate from `fa49a0f1173c3d1896bf9b796c6b2d9ef78bc399` with automatic Git deployments disabled at all three verified Vercel app roots. Application source, historical manifest/pins, SQL, workflows and deployment allow boundaries remain unchanged. Independent review and any remote publication remain separate gates; no first-push behavior was tested and no deployment, provider setting, activation or spending action occurred. See [source-only sequence and limitations](source-only-publication-2026-11-07.md).

## 8 November — GitHub installation identity observer

Implemented a default-off, unwired real HTTPS identity observation boundary covering App, installation/account, repository membership, numeric repository and bot identity. It uses existing trusted leases only, requires purpose-specific current authority, and returns redacted historical evidence. Local synthetic tests, exact-source native TLS verification and independent review pass; scope and evidence are described in [scope and verification](github-installation-observer-2026-11-08.md). No hosted/provider action or credential creation occurred. Custody, token provenance, global rate coordination and full live activation remain open.

## 8 November — shared GitHub installation rate gate

Added an isolated durable rate store, concrete adapter and default-off executor wrapper. Shared admission is serial, quotas persist across workers, unknown provider outcomes hold the realm, and rate-receipt failures preserve actual external outcome evidence. Private reads are rechecked after coordination. No historical release or activation bytes changed. See [scope, proof and remaining gates](github-rate-coordinator-2026-11-08.md); native acceptance and final integration remain separately tracked.

## 8 November — existing GitHub token provenance broker

Implemented the existing-token resolution seam used by the executor and observer, with retained issuance metadata checks, exact token/custody-context binding and current-record rechecks after custody waits. Local tests use real in-memory AES-GCM and compose existing consumers; no issuance/refresh/provisioning path was added. See [scope, proof limits and missing real adapters](github-existing-lease-broker-2026-11-08.md). No provider, credential or hosted action occurred.


## 2026-11-08 — local marketing conversion navigation

Fixed the three stale homepage contact anchors on pricing and the two retired-tool pages in an isolated candidate based on `8eb644e`; no design, retirement text, commercial policy, public snapshot or activation setting changed. A browser regression reproduced the original defect. Final optimized marketing build, 8/8 desktop/mobile route-and-CTA checks, 11/11 focused HTML/timing checks, root typecheck, formatting, publication/boundary guards, CSP/SRI and the unchanged 140 KiB marketing client budget passed. Owned loopback server stopped; no forms, providers, publishing, payments or deployments were used. Full-platform/hosted commercial acceptance remains separate. See the 8 November handover entry for exact scope and evidence.


## 8 November — isolated owner operating overview

Added an owner-only operational home, selected-organisation SELECT snapshot, guarded enquiry inbox and stable selected-event navigation in a separate branch from `7f1d111`. Grouped owner navigation and scoped styling follow the existing marketing landing; all public design files, partner/WhatsApp/portfolio routes, non-owner navigation and authority gates remain intact. Historical source manifests are unchanged, with a narrow exact-source transition for the catch-all route and its verifier chain.

Final local app checks pass: 16 pure, 7 native/HTTP and 25 Chromium browser cases (one deliberate duplicate-matrix skip), 36 fresh screenshots, typecheck, three production builds, unchanged asset budgets, CSP/SRI and artifact isolation. The first budget excess was resolved by deferring inactive Knowledge/Memory editors with unchanged authority. Owned server/database stopped and lease released. A separate asynchronous startup-failure check proves the final runner releases its lease when no child starts; the composed candidate will rerun that corrected runner. No hosted or provider action occurred. The full customer directory, modern billing/usage, governed content editing and real publication telemetry remain separate required contracts, not omitted product scope. See [source plan, limits and verification](owner-operating-overview-2026-11-08.md).


## 8 November — composed owner and provider candidate

Prepared an isolated candidate from frozen marketing commit `7f1d1112f81a35d304a7e8810d4f68a5e4b2572c`. Provider author commit `fff986341cb05908a1805133efdfb4b3a96ed74a` is composed as `32ef1b57edc25b5dcbdc72e884fff927d48e3ae3`; owner author commit `1592ce46b669a9e744b550843288405d4bc754fa` is composed as `7448e720d3508ee959001d2c5fd3af68178d1907`. The changes do not overlap. The prior checkout and historical manifests remain unchanged.

The owner-only cream/ink/sage overview groups existing navigation and reads the selected organisation's enquiries, approvals, tasks and activity with existing authority. Authentic local OpenAI API and OpenRouter marks identify existing connections and review cards; literal provider values and action gates are preserved. Anthropic/Claude and Google/Gemini remain text pending permitted asset-use evidence. See the owner and provider review documents for scope and provenance. Marketing artwork and all deployment, payment, secret, artifact, CSP and budget gates are unchanged. Separate owner metadata SQL work is not included.

Combined acceptance is pending on this committed source. Run the corrected owner native/Chromium verifier separately, followed by the normal canonical integration CI in its short owned checkout, serially under the normal fixture lease. Keep final exact-head receipts outside tracked source; author-only results above are not combined acceptance. WebKit is unavailable and real Safari was not used. Full customer administration, global billing, live publication/deployment, governed website editing, private unauthenticated root and the non-owner partner-labelled customer journey remain gaps. No hosted/provider/payment/publication acceptance is claimed. The existing source-disclosure audit covers only the prior marketing candidate, not this new source tree.


## 8 November — metadata-only customer directory preparation

An isolated local slice prepares a strict platform-owner customer-workspace directory: six metadata fields, stored lifecycle state, bounded live UUID pagination and no private room/account/contact/billing contents. The default-off TypeScript adapter requires fresh verified owner/session authority; the separately reviewed SQL proposal takes the existing authority fence, independently guards direct reads and removes all runtime/default ACL grants. Existing tenant RLS, immutable application126, UI routes and activation remain unchanged. See [contract, authority and integration gates](customer-metadata-directory-2026-11-08.md). Source-bound native proof and review are separate from pure contract tests; no hosted application, live grants, deployment or spending are implied.


## 8 November — three-part local verification candidate

The clean owner/provider checkpoint `c2f558488b0fd99bce70bfb7245dbcbe2c69b144` remains frozen separately. This new isolated candidate additionally composes the complete eight-file metadata branch delta from `7f1d1112f81a35d304a7e8810d4f68a5e4b2572c` to `af2af32e5b2b154649c667631ba53f52b560ad57`, preserving both prior append-only notes. This supersedes the preceding composition entry's metadata exclusion only for this new candidate. The six non-shared metadata files exactly match that accepted tip. SQL SHA-256 is `80033853a6600e1493160583d53acd986a7c81fe90e93153cfd0f7adcf3f1d23`.

The metadata reader remains default-off and unwired, with no live grants, migrations, UI activation or hosted changes. Genuine application126 metadata native proof is distinct from canonical synthetic fixture119 CI; neither establishes real framework/live Auth integration. Final source-bound metadata proof, corrected owner acceptance and canonical CI will run serially on this committed head. Final receipts remain outside tracked source. All previously stated product, browser, publication and source-disclosure limitations remain.


## 9 November — default-off customer metadata UI prepared

Prepared factual selected-membership workspace labels and a server-rendered owner-only metadata directory in an isolated branch from `ec6d97e`. Reuses existing verified actor/authenticated-query composition; no auth/db/SQL/grant/marketing/payment change. Default-off and denied/unavailable states never show invented counts. Focused 46 tests, 3 verified-session tests, root types and formatting pass; independent source review found no blocking defect. Real framework HTTP/browser verification, build budgets and aggregate acceptance remain pending. [Scope and authority limitations](customer-directory-ui-2026-11-09.md).


## 9 November — directory history remediation prepared, not accepted

Joined77b9073 passed actual Next/SDK positive metadata SSR and pagination, then failed a strict session-revocation navigation check; Back/RSC cache restoration is strongly supported. App checkpoint1ec4458 adds document navigation and a route-local concealed/scrubbed history boundary, preserving server authority; it also fixes collapsed mobile caption layout. The diagnostic follow-up names exact substeps, requires fresh document responses, classifies network denials and reconciles only the exact generated Next typing import change. No-JS/failed hydration remains concealed. Revised browser proof, unchanged production budgets and aggregate acceptance remain pending. [Full scope and limitations](customer-directory-joined-proof-2026-11-09.md).

## 9 November — customer first-use source candidate

Prepared an isolated presentation/navigation slice from frozen `b78cedc`: truthful OS workspace entry, selected-membership onboarding copy with all nine persisted steps intact, CUSTOMER/CLIENT entry into the existing team workspace, and honest missing-project/access/support guidance. Marketing, authority, billing, migrations and default-off directory availability are unchanged. Historical manifests remain byte-identical through an exact successor mapping with composed-chain tamper tests. Offline verification passed 84 focused tests, types, formatting, publication and marketing-boundary checks. Synthetic role/browser cases are prepared; build, budget, native/browser and aggregate acceptance remain pending on the frozen source. [Scope, verification and limits](customer-first-use-2026-11-09.md).

## 9 November — first-use fixture cleanup successor

The focused `6ee60db` run stopped on a browser-test teardown FK violation after its role/access assertions: deletion of a generated membership conflicted with retained context-selection history. This is not accepted browser coverage. A separate fixture-only successor now revokes the exact owned membership while retaining audit history and checks repeated cleanup, original membership/context and guaranteed database close. All application and security assertions remain unchanged. Offline 87 focused tests and full lint pass; a fresh whole-tree-bound browser/aggregate run is pending. [Failure and narrow correction](customer-first-use-2026-11-09.md#fixture-cleanup-successor-after-the-6ee60db-focused-run).

## 9 November — first-use legacy test expectations aligned

Canonical `e0878ed` stopped with two obsolete browser assertions: the tools card name and selected CUSTOMER home URL. Counts were 41 passed, two failed, one scoped interruption, one skipped and 79 not run; later isolation/legal substeps were not reached. A test-only successor asserts the actual workspace entry and navigates to Projects before retaining the original project-boundary checks. Retired-tool, forged-selection, PARTNER return and exact legal assertions remain unchanged. Other legacy expectations were audited by actual actor/context. Full lint and 87 offline tests pass; no heavy retry has run. [Exact scope and retained evidence](customer-first-use-2026-11-09.md#test-expectation-alignment-after-the-e0878ed-canonical-stop).


## 9 November — owner enquiry inbox candidate prepared

An isolated successor from frozen `3c6907e` adds complete read-only enquiry pagination, recorded status/type filters and detail return context using existing owner SELECT authority. Dedicated exact and invalid-segment routes preserve the historical catchall and all release manifests. Native enquiry entry/navigation and a route-local concealed history boundary reuse existing lifecycle protections; the legacy Ideas preview is unchanged and outside this claim. No marketing, payment, SQL, grant or publication change. Focused pure tests and TypeScript pass; independent review and source-bound native/browser, build/budgets and canonical CI remain pending. [Scope and verification limits](owner-enquiries-2026-11-09.md).


## 9 November — customer billing interruption recovery

Isolated from accepted 3c6907e, exact matching CUSTOMER/CHECKOUT status can now release the stale pending UI latch after a lost reservation response. Refresh shares a serialized 35-second total operation budget; unmount aborts and fences late checkout/portal navigation. No backend, authority, policy, provider or flag change. Local 146 focused tests, 22 desktop/mobile component scenarios, 16 composition checks, types and all builds/budgets pass; independent review is clean. Full composed/hosted acceptance remains separate. See [scope, verification and remaining gates](billing-entry-recovery-2026-11-09.md).


## 9 November — enquiry proof startup classification successor

The first combined `941c629` focused run stopped before readiness, native tests or browser tests with `POSTGRES_PROCESS_MISSING`. Its retained receipt shows initdb/single-user ancestry followed by a valid server; the PostgreSQL log reports normal readiness and shutdown. The initial PID-file bytes were not retained, so a negative standalone PID versus a partial/disappearing initialization file cannot be distinguished conclusively. Cleanup, source verification and lease release were confirmed. Preserve that failed candidate and receipt.

This harness-only successor classifies absent, standalone and incomplete startup records as bounded not-ready before any process lookup. Complete positive records must match the expected directory, epoch, port, Unix socket and ready state, then survive a coherent second read and unchanged strict process identity. A missing or replaced positive server still fails closed; no absolute-value PID conversion or blind retry is used. Safe PID/state/reason observations are retained. Application, billing, SQL, release manifests and runtime authority are unchanged. Pure startup/ownership/inbox tests pass; independent source review and a newly coordinated full-tree-bound run remain required.


## 9 November — enquiry browser locator successor

The `925a958` focused run passed native acceptance, then stopped at the first desktop browser case after actual pagination reached rows 51–61 of 61. Retained HTML and the accessible snapshot show correctly named Status and Submission type comboboxes. The installed Playwright exact-label engine includes nested option text when matching the wrapping label, causing the exact Status label locator to miss that control. This test-only successor uses exact combobox role/name locators for both Status uses and Submission type, preserving exact SPAM/CONTACT expectations and every subsequent privacy/history assertion. No application, fixture helper, billing or SQL bytes change. Preserve the failed receipt; browser completion, billing proof and canonical acceptance remain pending a fresh coordinated run.

The same test-only successor also corrects the source-proven skip-link interaction: the link is positioned outside the viewport until focused, so forcing a pointer click is not valid. The test now focuses the named Skip navigation link, verifies focus and viewport placement, presses Enter and checks the #content hash before the unchanged inbox-visibility assertion.


## 9 November — enquiry tenant-history setup successor

The `c4096f3` focused run passed native acceptance and the complete first desktop browsing case. Its second browser case reached the legitimate organisation-selection gate after adding a second active membership, before the tenant-switch history checks. The sole original membership had been implicitly resolved without setting a selected-organisation cookie. This test-only successor now uses the real owner selection form and verifies /os plus the owner overview before constructing history. It also awaits the same owner-reset result after each real second-tab customer switch. Suspension tests, fresh no-store history GETs, no-private-content assertions and cleanup remain unchanged. Application, authority, fixture helpers, billing and SQL remain exact. Preserve the failed receipt; remaining browser, billing and canonical acceptance are still pending.


## 9 November — customer provider text-boundary candidate

An isolated local successor from accepted `29364435` restricts customer BYOK responses to supported final text, excluding recognized reasoning and rejecting mixed tool/action/media payloads. Exact enablement is rechecked after admission/DNS and before decryption, dispatch and response return. Synthetic, zero-network regressions cover negative protocol cases, late withdrawal, secret redaction, transport limits and exact source-pin tampering. Historical manifests remain unchanged through a bounded offline transition for the provider and the two required composition-helper successors. No tools, UI, SQL, credentials, payments, activation or deployment changed.

Gemini requests do not currently ask for thought summaries; this is a synthetic boundary proof, not an observed live leak. Final text remains untrusted, and post-dispatch suppression cannot reverse a provider call or charge. Unknown-usage zero semantics and the saved-connection readiness label remain unchanged. Independent frozen-source review and any later runtime/aggregate acceptance are separate gates. See [scope, official sources, verification and limits](customer-provider-boundary-2026-11-09.md).


## 9 November — customer provider offline path-proof successor

Preserve frozen `844300c` and its 35 passing synthetic checks. Independent review identified a remaining direct shared-helper alias that could reach its generic unchanged-hash branch with a rewritten expected pin. A separate offline-only successor validates canonical relative paths before that branch and adds alias/self-consistent-pin regressions for both provider transition helpers. Only the reviewed helper successor hashes and append-only notes are updated; runtime provider, UI, SQL, authority and all historical manifests remain exact. Fresh frozen-source verification and final review apply to this successor.


## 9 November — saved model-connection state clarified

Isolated from accepted `04c78f14`, the existing model-connection list now says "Saved and enabled" or "Saved and disabled" instead of claiming availability from the persisted boolean. One explanatory paragraph distinguishes saved settings from current availability and identifies the per-run authorization/configuration checks. Provider identity, toggle path/title/payload, setup refresh, permissions and errors are unchanged; no query, API, SQL, provider runtime, usage counter, credential or payment change. No historical source pins or manifests changed.

Eight focused provider-identity/static-render tests pass, including enabled/disabled states for known, fixture, unknown and empty provider identifiers plus unchanged toggle intent. Root TypeScript, changed-file Prettier and diff checks pass. The existing workspace creation browser journey now asserts the fixture label/disclaimer and disable/enable round trip before its original agent/run flow. That browser regression, native acceptance, builds/budgets and canonical aggregate gates have not run for this candidate. Static rendering uses mocked action/setup/router dependencies and is not runtime or live-provider acceptance.


## 9 November — bounded customer AI review lookup

Isolated from `9d60e69`, the customer AI connection setup GET now has a 15-second total deadline covering response headers and JSON consumption. A stalled read aborts its transport and returns the existing fail-closed unavailable state, restoring review lookup controls without showing the key form. Cancellation still suppresses stale component updates; a late response cannot replace a settled timeout or subsequent retry. Envelope/status validation, no-store, reference encoding and server authority remain unchanged. POST submission is deliberately unchanged and is not covered by the new deadline. No SQL, billing, provider execution, credentials, marketing, activation or deployment changed.

Nine synthetic recovery tests and eight existing provider-presentation tests pass. Root TypeScript passes. The isolated headless mocked component harness passes its nine case groups, including timeout/retry and stability after an aborted read (late-settlement exclusion is covered by the helper unit test, not proved by the browser route), with confirmed browser/server shutdown and exact fixture-lease release. It uses no database or provider and does not establish live acceptance. Independent source review found no actionable bugs in the application/helper/unit-test change. Full build/budgets, native database/HTTP acceptance and canonical aggregate acceptance remain separate and have not been run for this candidate.

Final aggregate lint/offline-boundary rerun was started but stalled in TypeScript after the earlier successful standalone typecheck. Git subsequently reported its shared worktree metadata missing; no repair or commit was attempted. The local source remains an uncommitted candidate, not a published or accepted release.

## 14 November — launch-branch CI sandbox and alert triage

The GitHub Actions verify job allows Chromium's user namespace with `kernel.apparmor_restrict_unprivileged_userns=0` before the browser install. Tests still launch with the native sandbox. Unpinned file reads that checked a path and then read it now open with `O_NOFOLLOW` and read that descriptor. Token SHA-256 digests stay in place because they are not password verifiers. Hash-pinned review files were not edited. The admin user search applies account state before its limit. Subscription figures on the admin overview are labelled as the legacy billing mirror. A cross-tenant profile policy is still blocked by the locked migration set. The mobile menu now closes from the route change, because closing the menu inside the link click unmounted that link and left the catalogue test on the homepage. OS, marketing, and the root dev dependency now use Next 16.4.6. The production lockfile successor is recorded without rewriting the historical payment and refresh manifests. The paired setup fixture reads database.json with O_NOFOLLOW, and that successor is on the hosted setup transition list. Staging Git deployment is enabled for the OS and marketing apps. An interrupted enquiry navigation reloads when the private document was scrubbed, and the inbox test loads that page again if the document is gone. The room message test waits for the Saved status and the rendered message. Owner navigation opens a visible disclosure summary before the mobile menu button, so a desktop-hidden toggle cannot consume the test timeout. The marketing menu closes only after a real route change, and the narrow mobile catalogue test repeats the menu click until the panel is open. Marketing and OS page budgets are 164 KiB and 202 KiB after the Next 16.4.6 webpack runtime. The mobile owner menu is opened only after its toggle is enabled. The open state renames that button, so the test waits for the destination link instead of the old name. The schedule catalogue test waits for the earlier-page button, and the pilot preview assertion waits for its request. The deployment allowlist includes scripts/application-next.mjs, which the OS and marketing build wrappers import and which no other excluded script needs. @kxra/marketing depends on parse5 8.0.1, the only root package its build scripts import. The marketing hash scan uses the same dist directory as Next, and a Vercel build that emits no static HTML keeps the collect-mode output. Founding checkout lists only the monthly and annual prices from KXRA_STRIPE_MONTHLY_PRICE_ID and KXRA_STRIPE_ANNUAL_PRICE_ID when billing is enabled. The list matches those IDs on plan_versions.provider_price_reference, which a customer organisation admin can read. Production billing stays off. Signup enablement is a staging data change, not a new migration.

## 26 November — founding billing return and customer details

Secure test billing now returns to Business Tools with `?billing=connected` before showing that it is connected. An active `billing_subscriptions` row replaces both Choose plan actions with the founding plan and its period end, and leaves Manage billing. `?billing=success` says the subscription is confirmed only when that row is active, and pending until then. Checkout refuses a plan until an active mandatory terms requirement exists and is accepted, and until the business name, address and country are recorded. Those terms are attached by `scripts/staging-founding-customer-gate.sql`, which is staging SQL outside the closed hosted migration set and is not applied to production. Onboarding step 2 collects the details and the outstanding terms. Founding feature keys are unchanged. The public pricing page keeps a Request this plan link to the existing access form.

## 26 November — production-capable founding checkout

Live Stripe keys and livemode responses are accepted only when `KXRA_ENVIRONMENT=production` and billing is enabled, and not on a preview or staging deployment. Everywhere else, live billing stays prohibited and a live key is rejected. Production rejects a test key and a test-mode event. Checkout can select a `LIVE` price reference after `0127_founding_price_environment.sql`. Production applies the application cohort plus that file, not the supabase fixture pair. The seed scripts are `scripts/production-founding-plan.sql`, `scripts/production-founding-legal.sql`, and `scripts/production-founding-customer-gate.sql`. They were not run. Founding feature keys are still the retired Brand Studio rows; a remap is proposed and not applied. Production does not require `KXRA_STAGING_CAPABILITY_PROFILE`. The email worker Next package is 15.5.29 so the production audit no longer flags 15.5.28, and its PostCSS dependency stays on 8.5.28.

## 2 December — workspace entitlement contract, not yet applied to a database

The paragraph above records the state before this change. The founding plan scripts, seed and release-candidate copy now grant `workspace.access`, `workspace.rooms`, `workspace.agents` and `workspace.files`, each with a null limit, reset NONE and a null tool version. Commercial copy is "KXRA group workspace". The Brand Studio tool lookup is no longer part of that plan. No shipped migration was edited, and no database was updated. A staging database that already has the Brand Studio founding rows rejects the new plan with `FOUNDING_PLAN_TAKEOVER_REJECTED`. The reviewed transition is `scripts/staging-founding-workspace-entitlements.sql`. It was not run. Do not run it against production. Terms version 2 is a draft in `apps/marketing/content/legal-draft-v2.json` and `scripts/production-founding-legal-v2.sql`; it is pending owner approval and was not applied. The approved legal installer remains `scripts/production-founding-legal.sql`. The `brand-studio` tool row and the `brand_*` tables remain until a later additive migration. The workspace pilots £49 offer in migrations 0090 and 0091 is unchanged.

## 3 December — owner-approved terms version 2 is the public terms text

The 2 December note above recorded terms version 2 as a draft. The owner approved that wording on 2 December 2026 at 23:26. The public `/terms` and `/legal/terms` pages now render `apps/marketing/content/legal-draft-v2.json`. `scripts/production-founding-legal-v2.sql` records the approved document `c0470000-0000-4000-8000-000000000011` version 2 and the active founding acceptance requirement `c0471000-0000-4000-8000-000000000011`. `scripts/production-founding-customer-gate.sql` copies that document. Neither script was run. The privacy acceptance wording in the repository now says Privacy Notice version 2, matching the notice version. No database row was changed.
