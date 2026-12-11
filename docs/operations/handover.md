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

## 30 October — separate BYOK follow-up

Owner-confirmed BYOK/provider-paid copy and real-connection cost acknowledgement are implemented separately from the scheduler candidate. Provider output/error and telemetry boundaries reject secret leakage without a KXRA-funded fallback. Nine synthetic checks, root types and OS build pass; largest bundle204618/204800 bytes with the original limit. [Exact scope/limits](byok-billing-disclosure-2026-10-30.md). Worldwide intent is settled but actual admission is a separate required gate; no current terms, countries, account settings, credentials or charges were activated. The shipping zero-grace policy is unchanged pending the explicit current-workspace applicability decision.

## 30 October — scheduler candidate and immediate pending gates

Scheduler/lifecycle follow-up to `d2ee06b` is prepared locally with default-off flags, durable scoped read-budget source (migration0113), paced bounded concurrency, failure/drain controls, an executable synthetic two-mode lifecycle command and a corrected occupied-slot capacity calculation. Focused318 checks plus19 final scheduler/policy checks, root types, OS build and dependency/secret guards pass. **New native verification is pending:** fresh `initdb` failed on macOS shared-memory ID exhaustion, owned cleanup passed, and no other task's IPC/processes were changed. Existing Docker socket has no running engine. Release owner should coordinate a free local fixture slot or an isolated native Linux run, then execute `npm run test:billing-lifecycle` and aggregate CI/CodeQL before integrating/activating this migration.

Immediate owner issue: strict evidence costs20 GETs/refresh; ordinary Stripe allocation cannot sustain even one five-minute workspace. Actual increased account allocation is unverified; do not manufacture approval or lengthen proofs. [Scheduler/owner packet](billing-scheduler-operations-2026-10-30.md) includes read counts, bounded plan and illustrative host costs. Current-workspace seven-day grace applicability is also unresolved; test-only [policy reconciliation](workspace-renewal-policy-reconciliation-2026-10-30.md) uses7/30-day first-failure deadlines and grants no access. BYOK and worldwide business intent are settled; keep their legal/provider/payment/tax qualification and the empty public terms catalogue explicit. [Checkout/admission contract](checkout-admission-interface-2026-10-30.md) is ready for the separate admission engineer; billing owns pre-POST and generation rechecks, not an invented geopolitical list. Coarse current payments/payouts flags remain UNOBSERVED here.

## 30 October — billing acceptance handoff

An isolated billing candidate based on `b4ea429bc30864f93b17e88bb17104b2b727d188` repairs unbounded empty-chunk reads in modern live/sandbox webhook handling, retains signed raw bytes, adds missing default-off environment example settings and a strict non-secret refresh-capacity planner. It contains no Auth/recovery or migration edits. Focused424/424 checks, root types/changed formatting, OS production build, dependency/publication/secret guards pass; owned native LIVE/sandbox PG17 fixtures stopped. These are local receipts, not aggregate or provider acceptance.

Release integration and remaining gates are explicit in [billing launch acceptance](billing-launch-acceptance-2026-10-30.md). Critical operating constraint: HTTP refresh handles one workspace;55-second receipt budget plus a full minute polling wait can exceed the60-second due window. Longer proof TTL alone does not solve it. Prove approved scheduler concurrency/cadence/cost and synchronized backlog freshness, plus an authorized webhook path through All Deployments protection. Existing Stripe catalogue/Test resources must be reused. Deployed credentials/mode, provider lifecycle, exact private policy/mapping and owner commercial/payout requirements remain unverified. No push/deploy/settings/financial operation or customer contact was performed; all hosted integration belongs to release owner.

## 30 October — existing hosted room operations candidate (local only)

An isolated candidate on `d2ee06b` adds a default-off bounded hosted wakeup, target-bound expiring execution grants, authenticated stop controls independent of admissions, and an executable fresh-fixture suite. It reuses the existing requester/tenant/room claims, leases, pinned inputs, retry limits, cancellation and uncertain-outcome semantics; it does not create a new agent product. Billing refresh scheduling is untouched.

The combined local suite passed 20/20, the final native refinement passed 4/4, and the OS build passed. The additive SQL remains a review proposal outside the frozen 112-migration sequence. No hosted schema, role, credential, trigger, scheduler, provider or deployment was created or changed. Shared `team-workspace.ts` and DB transaction changes require integration review; genuine protected delivery, provider acceptance, monitoring and independent QA/security remain launch gates. See [the candidate and approval inventory](hosted-room-operations-candidate-2026-10-30.md).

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

# Engineering handover

> Latest 22 October local checkpoint: operational case apps and verified Stripe account metadata are recorded at the end of this document. Earlier deployment/owner/account observations are historical. See `../workspace/operational-cases-2026-10-22.md` and `../workspace/paid-launch-gates-2026-10-22.md`.

> Latest local update: 16 October 2026 — team-and-agent workspace rebuild. See the final checkpoint, [ADR 0056](../decisions/0056-team-and-agent-workspace.md) and [completion matrix](../workspace/completion-matrix.md). Earlier dated entries are historical, not current launch claims.

Updated: 5 October 2026.

## Production project checkpoint

Supabase project `lhbgeucifxxcdoyrnesf`, **KXRA Production**, now exists in `eu-west-2` on Micro compute and reports healthy. The owner explicitly approved the additional approximately $10 monthly compute charge after reviewing the total startup budget. Data API is enabled, automatic exposure of new tables is disabled and automatic RLS is enabled.

The production project is initialized and verified; it is no longer an empty reservation. It contains the KXRA schema, RLS, canonical records, approved legal pack and restricted runtime roles. It still has no production Auth user or owner membership, no custom-domain traffic and no live commerce. Never point a `KXRA_STAGING_*` operator or Preview runtime at it. Read ADR 0051 and [the production bootstrap playbook](../playbooks/production-bootstrap-and-launch.md) before any further production action.

Vercel team `husainkara-6439s-projects` is now on Pro. Dashboard evidence reports the plan active from 5 October to 5 November 2026, a $20 upcoming invoice, $20 included usage and zero infrastructure usage. The owner reduced the spend alert to $50; pausing and the webhook remain off. Observability Plus was disabled before paid renewal and the upcoming invoice remains $20. Read ADR 0052. No separately scoped Production variables, live Stripe object, production webhook, public domain cutover or customer onboarding has been authorized.

The local Supabase CLI created `supabase/.temp/cli-latest`; the path is now ignored because it is tool cache state, not source. No credential value was read, printed or written to the repository.

`scripts/production-migrations.mjs` is the prepared schema initializer. It is fixed to the production project, rejects Vercel and transaction-pooler execution, requires a clean pushed exact commit plus verified Supabase CA, and will plan only against an empty target. Its apply phrase binds the project and source SHA. It has not received a credential, connected to Production or executed an apply. Do not bypass its guards. The implementation passed the complete clean hermetic contract with 244 service/security tests, 82 migrations, 174 protected tables, 43 applicable private browser journeys with five intentional skips, both 18-journey public runs, restart/restore, all three optimized builds, security/publication scans and Lighthouse budgets. Two final TLS cases expand the suite to 246; implementation commit `35cf94fe1af2435998b40bb2626e4b6c08fd2038` passes full GitHub CI run `37376403077` and SHA-matched CodeQL run `37376403228`.

The first migration-0081 staging plan correctly failed closed on historical migration drift. Migration 0065 had received a one-condition edit after its original hosted application. Hosted ledger evidence proves the immutable source SHA-256 is `7af17804df2f895cbf260d5845641cd1589c0ffc225c74751366da359bd3820e` from commit `600391f4095908d1a31fffd65e0a240ad85237ae`; additive migration 0079 already carries and applies the later behavior. Migration 0065 is restored to the hosted bytes. Do not rewrite the hosted ledger.

## Current release-review checkpoint

The guarded `founding-private-launch-v1` candidate is finalized in authorized Supabase staging. Husain Kara signed the accessibility review at 10:05:50 and security review at 10:07:44 on 3 October 2026 after refreshing AAL2. Migration 0082 and the guarded atomic finalization bind both reviews and the hosted recovery evidence to the exact candidate. Read-only verification returns state `READY`, one immutable finalization, the expected recovery digest and no blockers. Supabase Pro is the current organisation plan at the owner-approved base price of $25 per month.

Supabase completed an isolated restore of the newest physical backup (`03 Oct 2026 06:38:46 (+0000)`) into project `sslsbcilxcbrbglenygg` at 18:42:32 UTC. Read-only SQL verification found 80 migrations through 0080, 172 RLS-protected tables, 12 project records and one blocked `founding-private-launch-v1` manifest. Migration 0081 and its review table are correctly absent because the backup predates their hosted application. The source staging project was not overwritten. Storage objects/settings, Edge Functions, Auth settings/API keys, database extensions/settings and replicas are outside the database restore and retain separate recovery procedures.

Migration `0081_release_review_attestations.sql`, ADR 0049 and owner Admin forms for the two human reviews are pushed, deployed to Preview and applied to authorized Supabase staging. The hosted migration ledger binds 0081 to SHA-256 `e919efce4f033c2f5b36eeee4670056f70d65196f3a78847c7313b90c46a446a` and source commit `d388964ec674364cf671fdffe25ff4f851a2ea2d`. Both immutable attestations are now present and attributable to the authenticated owner. They cannot deploy, publish, enable live billing, grant access or change the release state.

The current complete contract passes 241/241 service tests, 82 migrations, 174 RLS-protected tables, 148 exposed functions, 43 applicable private browser journeys with five intentional skips, both 18-journey public runs in development and optimized-production modes, restart, a 3,037-row/15-object empty-target restore, all three builds, a 476-file publication/secret scan and every security/performance gate. Hosted staging verifies 82 migrations, 174/174 RLS-protected KXRA tables, one finalization, recovery digest `5d093c3bde37b164084de31f30657ec327cfb61347dd722bec3de4e34bcc290c`, `ready=true` and no blockers. Owner Admin independently presents `READY` and 174/174 RLS tables; the stale pre-finalization review-card wording is corrected. Commit `f5db9b66f0f9fdfc01908b421878b3c8210f6679` passes GitHub CI run `37156264236` and CodeQL run `37156264228`. After explicit owner confirmation, temporary recovery project `sslsbcilxcbrbglenygg` was permanently deleted, stopping the estimated $9.68 monthly recovery-project charge. The organisation now contains KXRA Staging and the intentionally separate empty KXRA Production project recorded above. Production deployment, publication, live Stripe and `main` remain unauthorized.

Owner Admin now reads the immutable finalization row when reporting backup readiness. It shows the finalization timestamp, a bounded recovery-evidence digest and an explicit `Production authority: NOT GRANTED` boundary for a ready release; an unfinalized release still reports missing evidence. Preview log inspection exposed concurrent queries on Admin's single transaction client; those reads are now sequential inside the same authenticated RLS transaction, removing the pg@9 deprecation path. The post-change hermetic contract passes 241/241 service tests, 82 migrations, 174 protected tables, 43 applicable private browser journeys, both 18-journey public runs, restart and 3,038-row/15-object restore, all builds, scans and Lighthouse budgets.

## Blocked launch-candidate preparation

The branch now contains a guarded staging operator for `founding-private-launch-v1`. Its reviewed source binds the five owner-approved customer documents, KXRA Founding at £29 monthly, 120 monthly generation and export units, the approved cancellation/refund/grace/tax/retention terms, four current launch subprocessors, the reviewed disabled public-copy hash, the public `info@kxra-group.com` contact and completed Core Preview, Auth/RLS, Stripe Sandbox and email evidence.

The operator is intentionally unable to report release readiness. Its exact expected blockers are hosted provider backup/restore evidence, a named human accessibility review and a named human security review. It rejects existing drift and requires the exact Supabase staging target, verified TLS, a clean pushed `codex/phase-2-completion` head and a separate apply phrase. No production, live Stripe, publication or `main` authority was added.

The preceding guarded-candidate implementation passed 237/237 service tests. The current 239-test result and migration/table counts are recorded in the checkpoint above. The Admin checklist passes at desktop, mobile and 200% text sizing.

That guarded plan/apply/verify sequence is complete and Owner Admin shows the exact three remaining items. Do not fill review identities or dates until the reviews have actually occurred.

## Hosted partner isolation cycle complete

The controlled iCloud partner session is restored to its original PROJECT-002 viewer grant after a bounded revoke/restore acceptance cycle. The owner executed both exact state changes through the approval system with recent AAL2. No production or `main` change occurred.

The partner browser remained signed in throughout revocation. On the next requests it moved from one visible project to zero, PROJECT-002 search returned generic `Not found`, and Ask KXRA exposed no project. After restoration, the same session returned to exactly one project. `/api/projects` contains only PROJECT-002, allowed search returns only PROJECT-002 evidence, direct PROJECT-003 and cross-project search return generic `Not found`, and the Ask KXRA project menu contains only PROJECT-002. This completes the previously outstanding isolated-cookie direct-API and active-session revocation sequence.

Hosted staging has no file rows. The empty Files UI and API are verified, but a real cross-project object/download denial remains unexercised in hosted Preview until a safe staged file exists. Automated database, HTTP and browser isolation tests cover that boundary. Do not create customer-like file content solely to remove this evidence limitation.

## Preview enquiry ingress and WAF observation complete

Vercel has one active Preview-only firewall rule for `kxra-marketing-staging`: `KXRA enquiry observation` (`rule_kxra_enquiry_observation_Zlx5Sp`). It matches only Preview requests where the path equals `/api/enquiries` and the method equals `POST`; its action is `Log`. It cannot block traffic and does not target Production.

Ordinary protected-browser traffic produced 12 logged requests attributed to the exact rule, host and `/api/enquiries` path. The accepted synthetic ingress receipt remains the sole matching database record; repeated/rejected browser attempts created no duplicate inbox rows. Keep the rule in log mode. These synthetic repeats are not a customer-traffic baseline and do not justify a rate limit.

## Stripe Sandbox acceptance and resubscription complete

Branch `codex/phase-2-completion` is pushed through implementation commit `c38f0e3b3f9ab3a7b5f11b0a9b5013db169477ad`. Hosted Supabase contains 80 reviewed migrations and 172 RLS-protected tables. The synthetic Stripe test subscription completed its full create, update and delete lifecycle through the protected Preview webhook. End-of-period cancellation retained the three plan entitlements; immediate cancellation removed them. The final database state is `CANCELLED`, `cancel_at_period_end=false`, three signed events, three processed provider events, zero effective entitlements and zero overlapping entitlement periods.

Migration 0079 fixes the overlap found during the hosted lifecycle by closing prior source periods before inserting the current subscription state. It also repairs existing overlaps without granting access. Commit `f6bc87cfb6c8ac8396e65dbf0895ec05ee4fc773` passed the complete 233-test GitHub CI contract, CodeQL and 79-migration/172-protected-table verification.

The post-cancellation visual recheck found that an unexpired `READY` Checkout intent could replay a completed Checkout URL or conflict when the customer selected the other billing interval. Migration 0080 binds reuse to the same plan and refuses to reuse a ready intent after a later subscription proves it was consumed. The focused migration/Stripe contract passes 16/16, type checking and formatting pass, and a disposable database verifies 80 migrations and 172 protected tables. Hosted staging records the exact migration checksum `afdba48c71591cf9354ea59b122ecd4bb8af306a57fe0a384ce218bf7a93fc50`; the function guard was verified read-only.

The exact implementation commit passed GitHub CI run `37063068727`: 233/233 core tests, 80 migrations, 172 protected tables, 43 private browser journeys, 18 public journeys in each runtime mode, restart persistence, a 3,037-row/15-object empty-target restore, all three builds, CSP/SRI, size, publication/secret and Lighthouse gates. CodeQL run `37063068597` and all three Vercel Preview deployments pass at the same SHA.

The Preview automation-bypass secret was rotated after it became visible during provider configuration, and the Stripe test webhook was updated. A manual event resend is recorded by Stripe as `Delivered`, `Recovered`, `200 OK`; PostgreSQL remained cancelled with zero entitlements after replay. Temporary environment exports were deleted. No live Stripe credential, production deployment or `main` merge occurred.

Stripe's account name and customer-facing trading name now read `KXRA Group`, and the customer bank-statement descriptor is `KXRA GROUP`. Stripe Business details visibly confirm the saved values. Portal branding was visually accepted, and a new annual Checkout opened from the cancelled state showing KXRA Group, KXRA Founding and £290 per year. No payment method was entered and no purchase was submitted. Keep live mode disabled until the remaining release evidence and an explicit production decision are complete.

## Earlier billing activation checkpoint

Migration 0077 and the guarded billing-runner operator are implemented locally. Release readiness now checks the explicit owner approval fields introduced by migration 0075; it does not infer independent legal review and does not restore the parked NDA. Staging configuration supports a test-only `subscription-billing` profile and a combined `transactional-email-and-billing` profile. Thirty-two focused tests pass across release evidence, forged tenant denial, customer bootstrap, hosted sessions, signed webhook replay/order, entitlement grant/removal and restricted role structure. The complete hermetic contract passes 231 core tests, 77 migrations, 172 protected tables, 43 applicable private browser journeys with five intentional skips, both 18-journey marketing runs, restart/restore, all builds and the security/performance gates.

Hosted Supabase had migration 0077 and the exact restricted `kxra_billing_runner` at this checkpoint. Stripe Sandbox had a restricted test key, customer portal configuration `bpc_1ULqnpC84VkhhIRzEh19PWjz` and active webhook destination `we_1ULqtcC84VkhhIRzUqInZXf1` for the five subscription lifecycle events. The four billing values were stored only on the `codex/phase-2-completion` Preview branch; billing was enabled under the combined `transactional-email-and-billing` profile. Preview deployment `dpl_8iUshgA3Ao6e2Vpgi26tJB3DbFhh` was Ready, `/login` returned 200 through authenticated Vercel access and an invalid webhook signature returned the required bounded 400 response. The 2 October checkpoint above supersedes the pending lifecycle statement. Production and live-mode Stripe remain prohibited.

## Current commercial-foundation checkpoint

Branch `codex/phase-2-completion` is pushed through implementation commit `ebba44953ec2ee813844ce7ecc5aa5f57a409ad4`. Migration `0076_brand_studio_catalogue_seed.sql` is applied to authorized Supabase staging and ledgered at SHA-256 `cfa889bc6b3d3a75e16c277a3b313d99abc6e75bbc2ae432e471187309444cf7` against that source commit. Hosted verification proves 76 exact migrations, 172 RLS-protected tables, 146 exposed `kxra` functions, one active Brand Studio catalogue record and one active version. The migration imports no identity, fixture entitlement or provider authority.

The founding commercial plan is active in staging with one plan, two versions, six exact feature rows and two Stripe TEST price references. The monthly and annual versions provide Brand Studio access plus 120 generated creative variants and 120 reviewed exports per month with no rollover. Stripe Sandbox product `prod_VMHTknMmr7LV1r` has the approved tax-exclusive prices `price_1ULYzlC84VkhhIRziFf99Grl` (£29 monthly, default) and `price_1ULYyIC84VkhhIRza8JkYHz5` (£290 yearly). Superseded tax-inclusive price `price_1ULYv0C84VkhhIRzivfFjr42` is archived and has zero active subscriptions.

The exact implementation commit passes the full local hermetic contract: 222 core tests, 76 migrations, 172 protected tables, 43 applicable private browser journeys with five intentional skips, both 18-journey marketing runs, restart persistence, a 3,015-row/15-object empty-target restore, all three optimized builds, 72 exact CSP hashes, 129 SRI records, build budgets, a 439-file artifact/secret scan and Lighthouse 1.00 performance/accessibility. GitHub CodeQL run `36803453320` and full CI run `36803453498` pass at the same SHA.

Checkout and customer sales remain disabled. Cancellation, refund and grace-period policy, exact customer documents, restricted billing-worker Stripe configuration, complete test Checkout lifecycle and Preview WAF evidence are complete. Production, live Stripe and `main` remain untouched while the remaining release evidence is completed.

## Current governed-improvement checkpoint

The working branch adds an owner-only Improvement Loop without adding a new autonomous agent or database authority. `improvementLoop()` reads only current governed records under the verified owner/RLS transaction and returns ranked repair, decide, measure, test and review signals. The owner UI links each signal to the existing typed workflow. The policy reports zero automatic consequential actions. Partner navigation and direct API access fail closed.

The public site now explains KXRA as a business operating platform rather than only an AI/venture concept. `/platform` identifies buyer groups and the measured learning loop. ADR 0045 sets `/pricing` at £29 per organisation per month or £290 per year, keeps custom projects and expensive usage separate, and preserves auditable free partner access. Checkout remains disabled. The reviewed publication snapshot remains disabled and hash-bound.

The exact working tree passes the complete hermetic contract: 219 core tests, 75 migrations, 172 protected tables, 43 applicable private browser journeys with five intentional skips, both 18-journey marketing runs, restart persistence, a 3,014-row/15-object empty-target restore, all three optimized builds, CSP/SRI, build budgets, artifact/secret scans and Lighthouse budgets. Migration 0075 records explicit owner approval for customer documents and preserves immutable evidence; independent review is optional. No live provider call, customer contact, paid generation, production deployment or `main` merge occurred. Before continuing commercial activation, read [ADR 0045](../decisions/0045-founding-subscription-price.md), the [pricing research](../research/subscription-pricing-2026-10-01.md) and the [platform review](platform-review-2026-09-30.md).

## Current hosted twelve-project checkpoint

Branch `codex/phase-2-completion` is pushed through commit `dd892636d78d7df3c747fdc8c198bd9177487b55`. The guarded Supabase operator applied and verified migration 0074 and the expanded canonical seed. Hosted staging now verifies 74 migrations, 172 RLS-protected tables, 146 exposed `kxra` functions and twelve canonical projects. The two migration-0074 internal functions remain in `kxra_private` and are not counted as exposed application functions.

Seed history is now explicitly versioned. The existing seven-project `KXRA-CANONICAL-SEEDS-V1` row and exact hash remain immutable. `KXRA-CANONICAL-SEEDS-V2` verifies that predecessor, imports the twelve-project source set atomically and records a separate history row. Unknown profiles, altered predecessor/current hashes, unmanaged canonical rows and provenance drift fail closed. The hosted plan, apply and verify sequence completed successfully; no fixture identity, active legal/commercial state, entitlement, billing record or provider authority was imported.

The exact V2 commit passes the complete local hermetic contract: 219 core tests, 74 migrations, 172 protected tables, 43 applicable private browser journeys with five intentional skips, both 14-journey public runs, restart persistence, a 3,014-row/15-object empty-target restore, all three builds, CSP/SRI, build budgets, artifact exclusion, a 426-file publication/secret scan and Lighthouse 1.00 performance/accessibility for both measured routes. GitHub CodeQL run `36768006957` and full CI run `36768007053` pass at the same SHA. Matching OS deployment `dpl_67omxHuJvqeMw7ypHVE9CQiAcuMY`, marketing deployment `dpl_7cijxTKw2YpPAxmNcwPXTdK42igW` and isolated email-worker deployment `dpl_2A6w5AbcFb8aaq9c6MeDd9y4vbBD` are Ready Preview builds at their stable phase-branch aliases. A later OS Preview repaired only its invalid restricted runtime password; the new deployment is Ready and the credential was not retained.

The controlled iCloud partner completed redemption and onboarding with exactly PROJECT-002 viewer access. Live UI checks passed for assigned-project visibility, direct PROJECT-003 and crafted-ID denial, owner Admin denial and one-project Ask scope. An exact owner approval revoked PROJECT-002; hosted PostgreSQL and the isolated signed-in partner session both immediately returned zero project authority. A second exact approval restored viewer access; the same session regained exactly PROJECT-002 while PROJECT-003 and the crafted UUID remained invisible.

Production and `main` remain untouched. Preview WAF and isolated-cookie hosted HTTP/direct-API revocation evidence are complete; customer release still requires the remaining provider/release evidence and a hosted cross-project file-object test once a safe staged file exists.

## Current venture-intake checkpoint

Work remains on `codex/phase-2-completion`. The canonical local portfolio now contains twelve projects. PROJECT-008–012 cover Wall Printing, Signature Stays Manchester, Clear Aligner Dental, Online Product Commerce and the Auto AI Sales Assistant. Their source claims are classified; unknown commercial facts remain unknown. Each project has its own discovery document, assumption, experiment, blocker, risk, specialist workspace and evidence gate. The new projects grant no partner access and expose no side-effect executor.

Migration 0074 extends the existing transaction-time project initializer. A canonical seed creates all twelve projects, 18 common modules per project, the reviewed specialist module set and exact project gates. The full hermetic contract passes 219 database/domain/HTTP/security tests, 74 migrations, 172 RLS-protected tables, 43 applicable private browser journeys with five intentional skips, both 14-journey public-site runs, restart/restore, all three builds and the CSP/SRI, size, artifact, secret and Lighthouse gates.

The self-contained completion brief at `docs/operations/KXRA-VENTURES-AND-IMMERSIVE-WEBSITE-COMPLETION-BRIEF.md` is the current build instruction for the original KXRA immersive public journey and the five venture validation paths. It supplements earlier approved briefs. It does not authorize invented public proof, autonomous commercial action or production release.

The official Higgsfield TypeScript SDK is installed. `npm run higgsfield:seedance:example` runs the reviewed Seedance 2.5 example only when `.env.local` contains server-only `HF_CREDENTIALS` and the owner explicitly sets the exact one-run billable confirmation. Both missing-secret and missing-confirmation paths were verified fail-closed. No billable request has been made, so video-generation success is not claimed.

Before these records appear in hosted Preview, push the reviewed commit, allow GitHub checks and Preview builds to pass, then use the guarded staging operator to apply migration 0074 and the revised canonical seed. This requires the Supabase administrator password through a local non-echoing prompt; never place it in chat, Git, shell history or Vercel. Hosted verification must then prove twelve projects, exact gates/modules, owner visibility and PROJECT-002-only partner isolation. Production and main remain untouched.

## Current continuation repair

The invited staging identity completed provider password recovery but initially reached `Access unavailable` because its 30-minute browser join intent expired before invitation redemption. Migration 0072 adds a narrow authenticated recovery path tied to the consumed one-use signup challenge and exact verified email, and `/join/finish` uses it only when no valid join intent remains. The hash-bound hosted migration and commit `8140b70` deployment are verified; the invited identity resumed into onboarding with one active PARTNER/ORG_MEMBER organisation membership, one redeemed invitation and exactly PROJECT-002 viewer access.

ADR 0041 parks mandatory NDA acceptance. Migration 0073 retires active NDA requirements, makes the legacy NDA optional and allows Access Review to complete with zero approved agreements. The legal evidence system remains intact: a future explicitly approved required agreement reopens Step 8 and must be accepted by exact version. The clean hermetic contract passes 219 database/domain/HTTP/security tests, 73 migrations, 172 protected-table checks, 43 applicable private browser journeys with five intentional skips, both 14-journey marketing runs, restart/restore, all three builds and the publication, secret, CSP/SRI, size and Lighthouse gates. Commit `3d7d10e` is deployed Ready, GitHub CI and CodeQL pass, and hosted migration 0073 is recorded with the reviewed hash/source commit. The owner workspace loads against the migrated database; the next controlled partner onboarding may continue without an NDA.

## Current checkpoint

Work from /Users/kara/Desktop/P1/The KXRA Group on `codex/phase-2-completion`. Hosted sign-in/database repair, browser-independent password recovery, real owner TOTP enrollment and guarded final owner verification are complete. The owner has one verified KXRA TOTP factor and the database confirms its reference against the exact singleton KXRA owner and bootstrap event. No password, TOTP secret, proof code, token or recovery secret was recorded.

The current PROJECT-002 invitation now opens the correct account form on mobile. Registration failed because Supabase had public signup disabled. Migration 0070 and ADR 0040 add a private, five-minute, one-use invitation challenge plus a narrowly granted Before User Created hook. Direct signup, wrong-email use, replay and invitation-token rotation fail closed in the local contract. Hosted migration and Auth-hook activation are the immediate checkpoint; do not enable email signup until the hook is configured.

The last frozen complete hermetic contract passed 215 database/domain/HTTP/security tests, 70 migrations, 172 protected tables, 43 applicable private browser journeys with five intentional skips, all 14 marketing journeys in both runtime modes, restart/restore, all three builds and the publication, secret, CSP/SRI, size and Lighthouse gates. Migration 0071 and its invited-identity recovery repair require a fresh clean run.

Commit `7e137d8` passes GitHub CI run 36505929242 and CodeQL run 36505929235. Commit `340ffc7` applies the same certificate-verified Supabase TLS configuration to every guarded staging database operator and passes its focused 11-test suite, type checking, full CI run 36507607574 and CodeQL run 36507607508. A fresh hosted account-password sign-in opened the owner-only overview and all seven canonical project gates.

Supabase project `KXRA Staging` (`jlebgsxcvhvpueuibekd`) in `eu-west-2` now verifies all 69 migrations, 171 RLS-protected tables, 146 functions, seven canonical projects and 126 classified source records. The seed contains no local fixtures or activated legal/commercial/provider state. Runtime logins `kxra_app` and `kxra_public_ingress` have exact bounded memberships, no bypass, no ownership and no direct grants. Their distinct generated passwords exist only in matching Vercel Preview secrets.

Vercel projects `kxra-os-staging` and `kxra-marketing-staging` are connected to `Kara221219/kxra-os`, rooted at `apps/os` and `apps/marketing`, include monorepo source and use `npm run preflight:staging && npm run build`. Both Preview deployments for commit `93c116e` are Ready behind deployment protection. The stable phase-branch aliases are `https://kxra-os-staging-git-codex-phas-62bd6c-husainkara-6439s-projects.vercel.app` and `https://kxra-marketing-staging-git-cod-1ab442-husainkara-6439s-projects.vercel.app`. Live probes verify OS login 200, anonymous OS context 401 and marketing home 200.

Supabase Auth uses the exact private phase-branch origin. New email signup remains disabled pending migration 0070 and the Before User Created hook; after both are verified, the provider switch can be enabled while the hook keeps registration invitation-only. Email confirmation remains enabled, TOTP is enabled and AAL1 sessions are limited to 15 minutes. The single staging Auth identity is `husainkara@hotmail.co.uk`, UUID `0d7ff2e1-3d1d-4063-a278-7213a672385c`; the guarded owner bootstrap prepared its matching KXRA owner record. The exact `/reset-password` redirect is saved. Existing obsolete reset callback and `/reset-password/verify` entries can be removed only after the new flow is proven. The default email service is fixed at two emails per hour; correct-flow attempts at 23:45 and 23:52 were rejected with 429 before the successful 00:22:57 request.

The historical hosted-acceptance checkpoint is superseded: the verified AAL2 owner, isolated signed-in partner revoke/restore cycle, direct-API/search checks and exact Preview WAF evidence all pass. Hosted file-object isolation remains limited by the absence of any staged file row.

The first 18-probe anonymous run against `b37d30f` retained a redacted FAIL artifact because Vercel Authentication intercepted all probes with protection-layer 302/401 responses. This is a deployment-protection checkpoint, not KXRA route evidence. Each Vercel project already has a distinct automation-bypass secret. The corrected harness accepts one per project, stores neither and rejects a shared cross-project bypass. Do not disable Vercel Authentication.

That rerun is complete: both Vercel projects reported Ready for `0472b61`, and all 18 protected anonymous probes passed. The PASS artifact records only origins, exact commit, timing, status, body/header hashes and empty findings. Continue with hosted owner/partner/revoked/crafted-project isolation; Vercel Authentication remains enabled.

The branch is not merged and nothing is deployed to Production. Preserve the private `KXRA-GENESIS` package, original source documents and unrelated parent-repository applications. PostgreSQL authorization, tenant/project isolation, Project 004's paper-only boundary, Project 005's demand gate, the Projects 006/007 no-side-effect boundaries and the repository publication boundary remain non-negotiable.

Read, in order:

1. [Phase Completion Brief 02](CODEX-PHASE-COMPLETION-BRIEF-02.md);
2. [acceptance evidence](acceptance-evidence.md) and [progress](progress.md);
3. [architecture](../architecture/system.md), [security](../security/access-control.md), [ADR 0015](../decisions/0015-independent-public-marketing-boundary.md) and the [public marketing threat model](../security/public-marketing-threat-model.md);
4. ADRs 0008–0011 and their threat models;
5. the earlier [Phase Completion Brief](CODEX-PHASE-COMPLETION-BRIEF.md) and root [Final Completion Brief](../../KXRA-FINAL-COMPLETION-BRIEF.md) for preserved requirements.

## Actual delivered state

Final Milestones 1–4 and Phase 2 Slices 0–36 are committed remotely. Slice 37 recovery code and provider-failure handling are pushed through `a94b1bc` and the private Preview deployment succeeded. The branch schema has 172 RLS-protected tables and 146 audited public functions; hosted staging remains at 171 tables until migration 0070 is applied.

The staging recovery redirect allowlist includes the exact-origin `/reset-password**` pattern for the signed intent query. The request route checks provider errors and returns a single non-enumerating temporary-unavailability response while logging only a bounded class and numeric status. After the built-in provider's rolling two-emails-per-hour quota cleared, Supabase accepted one new request at 01:45, sent the recovery email, verified the link, accepted the owner-performed password change, globally signed out the recovery session and accepted a fresh password sign-in at 01:46. The authenticated KXRA owner workspace loaded successfully.

Slice 37 makes recovery independent of the browser that requested the email. The link returns tokens in a client-only fragment; KXRA removes that fragment from history, sends the credentials only with the chosen password, verifies the provider user and signed JWT, requires the newest AMR entry to be a recent `recovery`, validates active KXRA account state, changes the password, records the security event and globally signs out. Ordinary sessions and the general Auth callback cannot grant reset authority.

Slice 36 replaces a permissive release-manifest check with an exact fail-closed legal/commercial/provider/review contract. The owner Admin surface now reports the latest manifest and exact blocker codes. It cannot approve evidence, deploy, publish, charge or contact a customer. Production inputs remain absent.

Slice 35 adds a staging acceptance operator that binds both exact HTTPS previews to the clean pushed SHA and an explicit confirmation, then runs 18 no-redirect anonymous boundary probes. It verifies secure headers, private no-store, staging no-index, absent permissive CORS, fixture/private marker exclusion and public/private route separation. Evidence stores hashes/status only; bodies, cookies and credentials are excluded. Basic hosted smoke evidence now exists; the exact 18-probe acceptance run remains pending owner/TOTP bootstrap and the protected-preview acceptance path.

Slice 34 adds:

- exact accepted-evidence versions and rationales for the ten Genesis scoring factors;
- deterministic coverage and score bounds, with unknown headline scores until evidence is complete;
- optional complete four-dimensional confidence evidence, explicitly separated from success probability;
- hash-bound owner approval, recent-AAL2 execution, stale-state/evidence rejection and immutable superseded history;
- owner assessment/history UI and applied-result visibility limited by active project RLS;
- SQL, HTTP and browser attack/acceptance coverage documented by ADR 0037.

Slice 33 originally added:

- server-derived assurance and factor selection after hosted password sign-in;
- an independent application-actor AAL2 gate for direct private access by enrolled hosted identities;
- a dedicated TOTP challenge surface that accepts only a six-digit proof from the browser;
- the initial exact callback allowlist and browser-bound PKCE recovery design, now superseded for password recovery by Slice 37;
- provider password update, current KXRA account-state verification, explicit partial-failure handling and global sign-out;
- ADR 0036, account-threat-model additions and a complete hosted sign-in/recovery staging acceptance sequence.

Slice 8 adds:

- separate `apps/marketing` source, runtime and optimized build;
- a hash-bound disabled publication snapshot and all required current/preserved routes;
- original layered industry storytelling with reduced-motion/mobile/no-JavaScript treatment;
- three accessible public forms using one origin-bound, HMAC-digested, idempotent, rate-limited write RPC;
- two new RLS tables, one owner-only unverified private inbox and an audit event per accepted submission;
- exact snapshot, source-boundary, artifact/private-marker, SQL/HTTP and 10-scenario public browser evidence;
- ADR 0015, a threat model and a staging/release playbook.

No Trigger.dev task, always-on scheduler or verified notification delivery exists. The isolated email-worker Vercel project and its branch-only staging credentials now have a Ready Preview runtime and a reachable, fail-closed Resend webhook boundary; controlled delivery evidence remains pending. No YouTube token, upload/schedule executor, repository archive fetcher, candidate process runner, Git writer, merge/release route or production scanner exists.

Preserved earlier slices include normalized global identity, selected tenant, exact legal gate, private file/knowledge lifecycle, permission-safe Ask/AI runs, owner control plane, seven project workspaces and Brand Studio. Slices 19–21 provide the local custom-project path through triage, exact proposal, acceptance, payment gate, activation, bilateral changes, milestone delivery/acceptance, invoices and immutable adjustments. Slice 22 adds exact private support, subscription cancellation/withdrawal and personal-data request workflows with isolated internal handling notes. Slice 23 adds a disabled-by-default, address-pinned website-source worker and immutable refresh evidence. Slice 24 adds append-only human source correction and database-enforced stale-lineage blocking through final export delivery. Slice 25 adds encrypted invitation-link custody, a restricted email worker, idempotent Resend transport and signed provider-state reconciliation. Slice 26 adds a restricted billing worker, raw-body Stripe verification and metadata-independent test subscription reconciliation. Slice 27 adds test-only hosted Checkout/Portal session intents, fixed/bounded provider calls, worker-recorded redirect custody and customer billing controls. Slice 28 adds database-derived, idempotent Stripe test-customer bootstrap and worker-recorded mapping. Slice 29 adds a hash-bound, resumable and environment-guarded staging migration operator. Slice 30 adds a canonical-only staging seed profile and operator that excludes all local executable/fixture authority. Slice 31 adds separate exact non-inheriting runtime logins for the OS and public ingress. Slice 32 adds guarded singleton-owner preparation, hosted TOTP controls, AMR-based recent step-up and provider-confirmed global sign-out. Hosted execution of these paths and all other provider acceptance remains pending.

Legal seed records remain `UNAPPROVED_PLACEHOLDER` and inactive. No production legal text, product, price, subscription, customer or credential is seeded.

## Current hosted partner handoff

- The `h***@icloud.com` Supabase identity is email-confirmed. The invitation remains `SENT`, unexpired and unredeemed, with one approved PROJECT-002 grant. No KXRA profile, organization membership or project membership exists yet.
- The mobile callback exposed a hosted-only continuation defect: a verified identity could land at sign-in after a PKCE handoff failure, while hosted password and MFA completion always redirected to `/os` instead of the active invitation.
- The pending repair resumes the encrypted join intent after hosted password or MFA authentication and from `/join/account` when the verified identity has no profile. After its Preview is Ready, the user should sign in with the newly created iCloud account password in the same browser. Expected result: `/join/finish` atomically creates the bounded account and PROJECT-002 viewer membership, then redirects to onboarding.
- After onboarding, complete hosted negative-access acceptance before any revocation: only PROJECT-002 visible; crafted IDs, direct APIs, cross-project files, search and Ask KXRA denied; first-private-access legal gate enforced. Production remains untouched.
- A successful Supabase recovery link currently reaches the KXRA reset form but the deployed route rejects the password change because the invited identity has no profile before redemption. Migration 0071 and the matching route repair are pending deployment. The new database predicate requires a provider-verified identity, matching active invitation and consumed signup challenge, and refuses identities with an existing profile. Apply and verify 0071 before asking the user to request another recovery email.

## Reproduce the evidence

Requirements: Node.js 22, locked npm dependencies, Chromium for Playwright and local PostgreSQL binaries.

```sh
npm ci
npx playwright install chromium --only-shell
npm run test:ci
git diff --check
```

The Slice 27 contract passes the 228-package dependency policy, 162 database/domain/HTTP/security tests, the 66-migration/167-table RLS audit, 46 private-OS runs (41 applicable plus five intentional device-specific skips), 14 public-site scenarios under development and optimized production, database/private-object restart, a 2,697-row/15-object empty-target restore, both builds, exact CSP/SRI, compressed page-asset and optimized Lighthouse budgets and artifact exclusion locally and in GitHub CI run 36282404005. CodeQL run 36282404016 independently passes the exact implementation SHA.

The Slice 28 contract passes the 228-package dependency policy, 164 database/domain/HTTP/security tests, the 67-migration/168-table RLS audit, 46 private-OS runs (41 applicable plus five intentional device-specific skips), 14 public-site scenarios under development and optimized production, database/private-object restart, a 2,697-row/15-object empty-target restore, both builds, exact CSP/SRI, compressed page-asset and optimized Lighthouse budgets and artifact exclusion locally and in GitHub CI run 36284168922. CodeQL run 36284168938 independently passes the exact implementation SHA.

The Slice 29 contract passes the 228-package dependency policy, 168 database/domain/HTTP/security tests, the 67-migration/168-table RLS audit, 46 private-OS runs (41 applicable plus five intentional device-specific skips), 14 public-site scenarios under development and optimized production, database/private-object restart, a 2,697-row/15-object empty-target restore, both builds, exact CSP/SRI, compressed page-asset and optimized Lighthouse budgets, artifact exclusion and a 354-file publication/secret scan locally and in GitHub CI run 36286028336. CodeQL run 36286028353 independently passes the exact implementation SHA.

The Slice 30 contract passes the 228-package dependency policy, 172 database/domain/HTTP/security tests, the 67-migration/168-table RLS audit, 46 private-OS runs (41 applicable plus five intentional device-specific skips), 14 public-site scenarios under development and optimized production, database/private-object restart, a 2,697-row/15-object empty-target restore, both builds, exact CSP/SRI, compressed page-asset and optimized Lighthouse budgets, artifact exclusion and a 359-file publication/secret scan locally and in GitHub CI run 36287286378. CodeQL run 36287286351 independently passes the exact implementation SHA.

The Slice 31 contract passes the 228-package dependency policy, 175 database/domain/HTTP/security tests, the 67-migration/168-table RLS audit, 46 private-OS runs (41 applicable plus five intentional device-specific skips), 14 public-site scenarios under development and optimized production, database/private-object restart, a 2,697-row/15-object empty-target restore, both builds, exact CSP/SRI, compressed page-asset and optimized Lighthouse budgets, artifact exclusion and a 364-file publication/secret scan locally and in GitHub CI run 36289096748. CodeQL run 36289096738 independently passes the exact implementation SHA.

The Slice 32 contract passes the 228-package dependency policy, 184 database/domain/HTTP/security tests, the 67-migration/168-table RLS audit, 46 private-OS runs (41 applicable plus five intentional device-specific skips), 14 public-site scenarios under development and optimized production, database/private-object restart, a 2,697-row/15-object empty-target restore, both builds, exact CSP/SRI, compressed page-asset and optimized Lighthouse budgets, artifact exclusion and a 371-file publication/secret scan locally and in GitHub CI run 36291392558. CodeQL run 36291392562 independently passes the exact implementation SHA.

The Slice 33 contract passes the 228-package dependency policy, 190 database/domain/HTTP/security tests, the 67-migration/168-table RLS audit, 46 private-OS runs (41 applicable plus five intentional device-specific skips), 14 public-site scenarios under development and optimized production, database/private-object restart, a 2,697-row/15-object empty-target restore, both builds, exact CSP/SRI, compressed page-asset and optimized Lighthouse budgets, artifact exclusion and a 375-file publication/secret scan locally and in GitHub CI run 36292883782. CodeQL run 36292883777 independently passes the exact implementation SHA.

The Slice 34 contract passes the 228-package dependency policy, 193 database/domain/HTTP/security tests, the 68-migration/171-table RLS audit, 48 private-OS runs (43 applicable plus five intentional device-specific skips), 14 public-site scenarios under development and optimized production, database/private-object restart, a 2,710-row/15-object empty-target restore, both builds, exact CSP/SRI, compressed page-asset and optimized Lighthouse budgets, artifact exclusion and a 380-file publication/secret scan locally and in GitHub CI run 36295329624. CodeQL run 36295329649 independently passes the exact implementation SHA.

The Slice 35 contract passes the 228-package dependency policy, 196 database/domain/HTTP/security tests, the 68-migration/171-table RLS audit, 48 private-OS runs (43 applicable plus five intentional device-specific skips), 14 public-site scenarios under development and optimized production, database/private-object restart, a 2,710-row/15-object empty-target restore, both builds, exact CSP/SRI, compressed page-asset and optimized Lighthouse budgets, artifact exclusion and a 385-file publication/secret scan. Implementation commit `8dd54b33f930ace148c914f797c9fe1ed77e40fc` also passes GitHub CI run 36297681105 and SHA-matched CodeQL run 36297681123.

The Slice 36 contract passes the 228-package dependency policy, 196 database/domain/HTTP/security tests, the 69-migration/171-table RLS audit, 48 private-OS runs (43 applicable plus five intentional device-specific skips), 14 public-site scenarios under development and optimized production, database/private-object restart, a 2,710-row/15-object empty-target restore, both builds, exact CSP/SRI, compressed page-asset and optimized Lighthouse budgets, artifact exclusion and a 387-file publication/secret scan. Implementation commit `0da4349ae464135d1464d47f784cbab17395d37b` also passes GitHub CI run 36300068294 and SHA-matched CodeQL run 36300068314.

The hosted-staging implementation at `93c116e4e2b4c791b80873d46e6a39fb64547319` passes the complete hermetic contract with 197 database/domain/HTTP/security tests, 69 migrations, 171 protected tables, 48 private-OS runs, 14 marketing runs in development and optimized production, a 2,711-row/15-object empty-target restore, both builds, exact CSP/SRI, artifact exclusion and a 389-file publication/secret scan. Optimized Lighthouse scores are 1.00 performance/accessibility for the tested mobile home and desktop contact scenarios. Guarded hosted checks verify the schema, canonical seed, restricted runtime roles, Ready Vercel previews and the anonymous public/private smoke boundary.

This evidence now proves real owner recovery, password sign-in, TOTP enrollment, guarded database reconciliation and one controlled Resend delivery with signed-webhook reconciliation. It also proves the verified sender domain, restricted sender-credential custody, Ready isolated worker runtime, webhook reachability and rejection of unsigned provider events. It does not yet prove hosted Storage, owner/partner RLS sessions, Stripe, OpenAI, YouTube, Meta, Trigger.dev, PostHog/Sentry, Cloudflare, production repository scanners/sandboxing or hosted backup behavior.

On 29 September 2026 the owner created one controlled 24-hour staging invitation for `h***@icloud.com`, scoped to PROJECT-002 as viewer. A fresh password-plus-TOTP sign-in satisfied the recent-MFA boundary. The owner then used **Resend with new link** to replace the unrecoverable initial token with delivery version 2. Before dispatch, PostgreSQL proved the active invitation was pending and unexpired, the new outbox secret was encrypted, its digest matched the invitation token digest and both delivery versions matched. The restricted worker processed the message once; Resend accepted it and the signed webhook reconciled it to `DELIVERED`. PostgreSQL records one attempt, a provider message identifier, one provider event and no delivery error. No partner account or membership exists until the recipient redeems the link and completes the legal gate.

The isolated `apps/email-worker` deployment target and guarded `kxra_email_runner` role operator are implemented. The worker accepts only a bodyless authenticated trigger, processes at most ten queued messages per invocation and has its own `transactional-email` preflight. Its build rejects OS/public credentials and unrelated provider authority; OS and marketing reject its database, trigger and Resend credentials. The clean hermetic contract passes 209 database/domain/HTTP/security tests, the 69-migration/171-table RLS audit, 43 applicable private browser journeys, all public journeys in both runtime modes, restart/empty-target recovery, all three builds and security/performance scans.

Vercel project `kxra-email-worker-staging` is connected to `apps/email-worker`. Resend domain `mail.kxra-group.com` is verified, and a domain-restricted sending key is stored only in the worker's `codex/phase-2-completion` Preview scope. The restricted database login, worker trigger secret, shared encryption key, Resend webhook signing secret and official Supabase CA are also branch-only secrets. `kxra-os-staging` has only the shared encryption key and email capability settings; `kxra-marketing-staging` has no email-worker authority. The Supabase role and audit table pass exact safety, membership, ownership, direct-grant and RLS checks. The deployed worker accepts zero-length authenticated triggers and rejects body-bearing requests. Commits `624e0f0`, `a7b9405`, `83aef49` and `7a1ec10` corrected empty-body handling, added credential-safe failure stages, classified safe connection failures and removed URL SSL overrides that conflicted with the verified CA. The final `7a1ec10` Preview is Ready. Resend webhook `455effca-0df1-444f-aff7-84c164237fb0` points to the stable worker branch alias through a worker-only Vercel automation bypass while Preview protection remains enabled. Live probes returned `405` for `GET`, `400` for an unsigned webhook and `401` for an unauthenticated process trigger, and the controlled send plus signed delivery webhook completed successfully.

This checkpoint does not prove partner isolation. Complete redemption with the controlled identity, verify the legal gate fails closed, then prove PROJECT-002-only HTML/API/file/search/Ask access, crafted PROJECT-003 denial and database-backed revocation. Do not activate a placeholder NDA to finish that test.

## Next implementation slice

Continue Final Milestone 10 production quality without deploying:

0. **Completed 29 September 2026:** the OS branch Preview alone now uses the Supabase transaction-pooler endpoint for the same `kxra_app` role on port 6543 with `sslmode=verify-full`. Reviewed commit `4ef52ea447d0ef094cc8942a29cc9efe743549ea` passed GitHub CI `36633056144` and SHA-matched CodeQL `36633056141`, redeployed as `Ba8ijYpKGA2EW3roAGUYYvUstMLk` and reached Ready. Three stable-alias onboarding reloads produced no application or connection-session error; the deployment log showed zero warning, error or fatal events. The controlled identity is no longer eligible to repeat onboarding, so legal Step 8 remains proven by the earlier fail-closed checkpoint rather than bypassed or reaccepted;

1. complete the remaining hosted HTTP acceptance in a genuinely isolated partner cookie jar: direct API, cross-project files/search/Ask and active-session denial during a bounded revoke/restore cycle; the database-backed revoke/restore and UI crafted-project checks already pass. Keep the exact Preview WAF rule in log mode and collect representative traffic before considering a rate limit;
2. activate Brand-source acquisition only as a separately credentialed worker using the [staging playbook](../playbooks/brand-source-acquisition-staging.md) and prove real egress/TLS/failure behavior;
3. complete replay-denial, invitation-revocation and post-acceptance trigger/key-rotation evidence for the delivered controlled invitation using the [transactional email playbook](../playbooks/transactional-email-staging.md);
4. add human assistive-technology, field Web Vitals and broader provider-failure/load evidence;
5. repeat recovery against authorized staging with encrypted provider backups;
6. keep deployment/publication disabled until legal, public-copy, provider and owner approval.

## Security invariants

- Verify server identity, active account and selected organization before retrieval. The organization cookie is a selector only.
- Set `request.kxra.org_id` from verified membership inside each transaction. Never accept tenant/project authority from request, JWT or model fields.
- Require one authorized project for project-bound retrieval and reauthorize before bytes, model context, export, intent or provider delivery.
- Treat files, website snapshots, repository content and model output as untrusted evidence without instruction or tool authority.
- Require an exact approved legal version only when an approved requirement is active; placeholders cannot activate.
- Calculate entitlement, usage and money in deterministic database/domain code.
- Subscription access never authorizes custom implementation.
- Brand Studio export never authorizes publication.
- PROJECT-006 approval never authorizes upload while the adapter is disabled; creator and final reviewer must differ.
- PROJECT-007 assessment never proves safety; proposal approval never authorizes execution, merge, release or deploy.
- Every new table needs RLS/policy and every function/route needs negative access tests.

## Owner/provider connection order

The hosted owner identity gate is complete. Before staging can become customer-ready, complete these bounded steps in order:

1. run hosted owner/partner/revoked/crafted-project isolation acceptance using the verified owner and one bounded staging partner;
2. complete and owner-approve exact Terms, Privacy, Cookie, Data Processing and Custom Project documents before customer release; independent legal review is optional and risk-based, and an NDA remains parked unless demonstrated need changes that decision;
3. create the private Storage bucket and production scanning/extraction service identities;
4. configure Stripe test products/prices at £29 monthly and £290 yearly, then verify checkout, webhook and reconciliation evidence before any live-mode work;
5. configure Resend and DNS only after approved sender copy and domains;
6. configure OpenAI project/data controls and explicit budgets;
7. configure YouTube OAuth for the exact Finance Unfolded account only when the disabled local intent contract is accepted;
8. configure Meta WhatsApp, Trigger.dev, PostHog, Sentry, Vercel and Cloudflare in separate staging acceptance slices.

Never paste secret values into chat or Git. Use the provider dashboards and Vercel/Supabase secret stores referenced by the relevant future playbook.

## Current invitation repair handover

- The fragment repair and the later query repair were both delivered successfully but did not reach token exchange on the recipient's private iPhone browser. Provider inspection proved delivery version 3 contained the complete `/join?token=...` link, and Resend click tracking is disabled. Mobile link-tracking protection removing the query is the evidence-backed working diagnosis, not a confirmed Apple internal decision.
- The branch now generates `/join/<one-time-token>` links, accepts legacy query and fragment links, removes path/query bearers from browser history immediately before exchange, and applies private no-store/no-referrer headers to every join route.
- The path bearer can appear in the initial Vercel access path. Its exposure is bounded by short expiry, one-time database exchange and immediate browser-history removal; application logs must never retain it. A future selector/challenge design can remove this hosting-log tradeoff after staged onboarding is proven.
- Provider inspection exposed the delivery-version-3 bearer to an operator tool, so that version is compromised and must not be reused. The owner must use **Resend with new link** once after matching OS and email-worker Preview deployments are Ready.
- The complete local acceptance contract passes: 214 code/database/API tests, 171-table RLS verification, 43 applicable private browser journeys with five intentional skips, 14 public journeys in both modes, restart/restore, all three builds, artifact/publication/secret scans and Lighthouse budgets.
- Process exactly the replacement queued delivery, then verify exchange, account onboarding, PROJECT-002-only visibility, crafted/cross-project denial and immediate revocation. Do not reuse any earlier email link.
- Production remains untouched. Exact owner-approved customer documents remain a release input; solicitor approval is not a release blocker under ADR 0044.

## Private business-readiness artifacts

The ignored private business pack contains the Customer Discovery Pack, tracker and Solicitor Brief alongside the business plan, decks, financial model and playbooks. They are not public-repository content. The solicitor brief is an instruction pack, not legal advice or approved customer-facing terms.

## Public landing-page handover

- The marketing home page now uses a CSS perspective/depth journey implemented by `apps/marketing/components/ImmersiveJourney.tsx` and the public snapshot content in `apps/marketing/app/page.tsx`. Keep the four `.layer` chapters because no-JavaScript, reduced-motion and reflow acceptance depends on all content remaining available.
- Do not replace the progressive enhancement with a WebGL-only experience. Any future 3D or generated-video layer must keep the current HTML narrative, motion preference, keyboard access, 320px reflow and 140 KiB gzip route budget.
- The supplied generated references are aesthetic inputs only. Do not publish their Dola AI watermarks, malformed text, staged team portrait or any unverified performance/customer claims.
- No Higgsfield top-up is needed for the current build. A later Seedance request is billable and must use the guarded server-side example, a locally entered credential and an explicit one-run confirmation.
- The next provider-independent checkpoint is the automatically generated Vercel Preview for this branch. Production promotion still requires the release blockers and explicit approval already recorded in this handover.

## Customer-document approval decision

- ADR 0044 records the owner's decision that solicitor approval is not a technical or commercial release prerequisite for customer documents.
- Public sales still require exact Terms, Privacy, Cookie, applicable data-processing and Custom Project documents that match the implemented product, are versioned and hashed, and receive explicit owner approval in the release evidence.
- Independent legal review is optional and risk-based. Existing clinical, financial and other regulated project-specific hard stops remain unchanged.
- The mandatory NDA remains parked. No placeholder is approved or active, and this decision does not authorize production publication or customer sales.
- A desktop/mobile browser regression verifies that Pricing, Privacy and Terms require owner approval without reinstating a universal solicitor gate. The complete disposable verification contract passes.

## Hosted owner-approval migration checkpoint

- Supabase staging migration 0075 is applied. The hosted schema now has `owner_approval_reference`, `owner_approved_at` and `independent_review_reference` on `kxra.legal_documents`, the validated `legal_documents_approved_by_owner` constraint, the `legal_document_owner_approval_normalize` trigger and its restricted normalization function.
- The same transaction backfilled existing approved documents. A subsequent guarded verification found no approved document missing owner approval evidence.
- `public.kxra_schema_migrations` records `0075_owner_approved_legal_documents.sql` with SHA-256 `85e103d36858161c632db520547f836abb9aa31a081eac806719f9cba5ab5ef7` and source commit `bc6120ca6fa5c2d2aa57f64fcb8f3e6cae95f33c`.
- Both SQL Editor transactions reported success. Production was not touched. The database password was reset after it was accidentally entered into an ordinary local terminal; the replacement password was never provided to Codex or used by the application.
- Exact owner-approved customer-document content, commercial limits, tax treatment and Stripe test-mode evidence remain release blockers. Migration 0075 removes the obsolete universal solicitor-approval dependency; it does not approve placeholder documents or authorize public sales.

## Founding-plan activation checkpoint

- ADR 0046 fixes the launch-candidate contract at £29 monthly or £290 yearly for one customer organisation. Both intervals include Brand Studio, 120 generated creative variants and 120 reviewed exports each month; unused units do not roll over.
- Ask KXRA, generated media, high-cost research, integrations and custom-project delivery are excluded until separately approved and priced. The public snapshot says this explicitly and remains review-only with checkout disabled.
- `staging:founding-plan:plan|apply|verify` now binds the exact Supabase staging project, two distinct Stripe TEST price IDs, the clean pushed phase branch and an apply-only confirmation. It creates one plan, two active versions, six deterministic feature rows and two TEST price mappings in one transaction and rejects existing mismatches rather than taking them over.
- Stripe Sandbox product `prod_VMHTknMmr7LV1r` exists. Use only `price_1ULYzlC84VkhhIRziFf99Grl` (£29 monthly, default) and `price_1ULYyIC84VkhhIRza8JkYHz5` (£290 yearly). Both are tax-exclusive prices; no VAT is currently added because the owner confirmed that KXRA is not VAT registered. The superseded automatically tax-inclusive monthly price is archived with zero active subscriptions.
- Migration `0076_brand_studio_catalogue_seed.sql` is applied and ledgered in authorized Supabase staging. Hosted verification proves 76 exact migrations, 172 RLS-protected tables, one active Brand Studio tool/version, one active founding plan, two plan versions, six feature rows and the two approved TEST price mappings. Implementation commit `ebba44953ec2ee813844ce7ecc5aa5f57a409ad4` passes GitHub full CI `36803453498` and CodeQL `36803453320`.
- Cancellation/refund/grace policy, customer-document approval, restricted billing-worker Stripe configuration, staging billing acceptance and Preview WAF observation are complete. Remaining release evidence is still a separate gate. Live mode stays disabled.

## Customer-document approval checkpoint

- `apps/marketing/content/legal-draft-v1.json` is the canonical source for Terms, Privacy, Cookie, Data Processing and Custom Project terms. The public `/legal` index and five document routes render only this reviewed content.
- The exact version 1 pack is owner-approved and imported in hosted staging. Terms and Privacy are active customer requirements; Cookie remains a notice, and Data Processing and Custom Project terms apply only when relevant. Acceptance remains version-bound and auditable.
- The registered entity details are KXRA GROUP LTD, company number 17435511, registered office 66 Paul Street, London, England, United Kingdom, EC2A 4NA. The launch scope is business customers only.
- ADR 0047 is accepted. The owner approved customer-document pack version 1 at SHA-256 `8277d2cbad017feaf4fea238d9eecedd1e7cfff0aaab6fa80fca5a239a8783a9` and confirmed that KXRA is not VAT registered. The current £29 monthly/£290 annual price therefore has no VAT added. The guarded import was applied to authorized Supabase staging after a clean preflight proved 76 migrations, zero target documents, zero active requirements and zero incomplete approvals. Independent database verification returned five exact approved documents, two exact active customer-only requirements and two active requirements in total. Cookie remains a notice; Data Processing and Custom Project terms apply only when relevant; NDA remains parked. Release-manifest binding and Stripe end-to-end acceptance remain pending.
- The owner confirmed that KXRA is not VAT registered. The current £29 monthly/£290 annual plan does not add VAT; revisit pricing and Stripe Tax before charging VAT or after any registration-status change.
- The long documents are script-free server HTML with one static stylesheet. This preserves readable content under the strict CSP and reduces the exact CSP from the rejected 9,549-character header to 3,717 characters with 64 hashes.
- The complete fresh GitHub contract passes implementation commit `b0ca8fa1d1e0a0cd14f2a78d10b8ba40d6bfcb46`: full CI run `36861911207` and SHA-matched CodeQL run `36861911192`. It covers 223 core tests, 76 migrations, 172 protected-table checks, 43 applicable private browser journeys with five intentional skips, both 18-journey marketing runs, restart/restore, all three builds, CSP/SRI, budgets, artifact exclusion, publication/secret scanning and dependency audits.

## Current public-ingress handover — 3 October 2026

- Branch `codex/phase-2-completion` contains the verified public-form fallback and database TLS repair through commit `29d7600`. Do not merge or deploy Production yet.
- Marketing Preview deployment `dpl_3YtRnnXwEZokXchG6n3LX2foYySX` is Ready at the stable phase-branch alias. Its branch-only CA secret is the official Supabase Root 2021 certificate; no credential value or certificate body is stored in Git or these records.
- The live Preview enquiry endpoint returned `202 Accepted`. Supabase contains receipt `46d33e37-7a02-4b2b-bc13-29a130cbf069` as an owner-only `CONTACT`, status `UNVERIFIED`, source `/contact`. The record is synthetic and requires no response.
- Root cause of the prior 503 was application-level SSL option precedence: URL `sslmode` replaced the explicit verified CA object in the marketing route. The route now uses `databaseConnectionString(...)` to strip URL SSL controls before applying `databaseSsl()`.
- Safe diagnostics may log only bounded error class, public certificate metadata and endpoint/username mode. They do not log credentials, URLs, form content or source addresses.
- Local acceptance is green: 234 core tests; 80 migrations and 172 RLS tables; 43 private browser journeys with five intentional skips; both 18-test public runs; restart/restore; all three optimized builds; CSP/SRI, size, artifact and secret gates; Lighthouse 1.00 performance/accessibility.
- Ordinary protected-browser attempts incremented Vercel Firewall `Logged` to 12 for the exact rule, host and `/api/enquiries` path. The rule stayed non-blocking. Supabase still contains exactly one matching accepted synthetic record, so the repeated/rejected observation attempts created no duplicates. Keep the rule in log mode; the synthetic sample is not sufficient evidence for a rate limit.
- GitHub full CI run `37080911556` passed in 14m48s at documentation commit `31d8ee0`; the associated CodeQL run `37080911548` also passed.

# Production foundation operator prepared

The production database initializer is now followed by `scripts/production-bootstrap.mjs`. This second guarded operator imports the twelve canonical projects and registers, installs the owner-approved customer-document pack and provisions the restricted `kxra_app`, `kxra_public_ingress`, `kxra_email_runner` and `kxra_billing_runner` logins. It refuses Vercel execution, a dirty or unpushed tree, a non-production project, incomplete migrations, unmanaged canonical state, unsafe role takeover, reused/weak passwords or a mismatched source commit. Production remains unmodified until the exact release commit passes CI/CodeQL and the operator receives credentials locally.

Local verification is complete: 248 database/domain/HTTP/security tests, 82 migrations, 174 protected tables, 43 applicable private browser journeys, two 18-journey public-site runs, restart/restore, all three builds, CSP/SRI, artifact and secret scans, build budgets and tested Lighthouse performance/accessibility all pass.

# Production infrastructure checkpoint — 6 October 2026

- The production Supabase project is `lhbgeucifxxcdoyrnesf`. SSL enforcement is enabled. Guarded migration/bootstrap verification completed with the production schema, RLS, twelve canonical project/register records, the approved customer-document pack and separate `kxra_app`, `kxra_public_ingress`, `kxra_email_runner` and `kxra_billing_runner` login roles.
- Supabase Auth uses `https://app.kxra-group.com` as the site URL and permits only the expected callback and password-reset routes on that origin. The public publishable browser key and private connection credentials are configured in their appropriate Vercel environments; no secret value belongs in source, documentation or terminal output.
- Isolated Vercel production projects exist as `kxra-os`, `kxra-marketing` and `kxra-email-worker`. Their roots are `apps/os`, `apps/marketing` and `apps/email-worker`; all use Node 22 and the repository build wrappers.
- Billing, email delivery, AI, WhatsApp, storage and telemetry are still off. Do not label those workflows live until provider credentials, webhooks, negative-path tests and hosted acceptance are complete. The current billing worker intentionally rejects Stripe live-mode events and sessions.
- The first domain-free production deployment uploaded no code. The local Vercel packager encountered `.runtime/socket/.s.PGSQL.55439` before upload. `.vercelignore` now excludes runtime sockets, credentials, source documents, tests, database sources and other non-runtime material, while retaining only required application/build source. `scripts/verify-production-artifact.mjs` enforces this boundary.
- Next sequence: pass the full local contract; commit and push the boundary repair; obtain exact-SHA CI and CodeQL success; deploy all three projects without domains; run hosted health, authentication, access-isolation, legal/pricing and public-form acceptance; then connect domains. Live Stripe, email and external messaging require separate controlled activation after their own evidence passes.
- Deployment-boundary commit `043ad7669a7a42c55cc2e2350aa83e4e9ed65616` passed GitHub CI `37390644891` and CodeQL `37390644966`. Its OS deployment `dpl_6K9ensTDAGMKoybVYrSXAbv73Gi3` and email-worker deployment `dpl_C5W8utLUoxQzah5QWzvqwJpHoWPM` reached `READY` behind Vercel Authentication. No custom domain was assigned.
- Marketing deployment `dpl_BUCMJiyqymCKL2hkSjT3bHfqLoVw` failed before promotion because Vercel appended a deployment query marker to static chunk URLs and the SRI post-processor looked up that decorated URL in a path-keyed manifest. `scripts/build-marketing.mjs` now normalizes the asset to its immutable path before lookup and keeps the fail-closed missing-SRI behavior. The hosted-shaped local build, CSP/SRI check, artifact boundary and secret scan pass. Redeploy all three services from the repaired exact commit after GitHub gates pass so the production set has one source identity.

# Current production handover — 6 October 2026

- The repaired exact commit is `bd7268fe2d60c6d76cbee7708a3fe97ea74c52e8`; GitHub CI `37392427505` and CodeQL `37392427696` pass. Production deployments are OS `dpl_5DBa2es7JzBR4hZonaAQ2vjPsEgU`, email worker `dpl_AhQPJ6ZYcowmChL54yqohcmGXyYm` and final marketing `dpl_2DpvXQST2m7SRW6P6orfgdSc2BYe`.
- Vercel Toolbar is off for production marketing deployments. The final deployment has no injected toolbar and all seven SRI attributes match downloaded script bytes. `KXRA_MARKETING_ORIGIN=https://kxra-group.com` is set; wrong-origin requests return 403 and correct-origin malformed requests reach the application schema gate and return 400.
- All three deployments remain behind Vercel Authentication. `kxra-group.com`, `www.kxra-group.com` and `app.kxra-group.com` are not attached. Namecheap email MX/SPF records exist and must be preserved during the later web-DNS change.
- Production Auth has no users. Use `production:owner:plan|apply|verify` for the first owner. It requires the exact production project, pushed source SHA, confirmed Auth UUID/email, local verified-TLS database connection and an apply phrase `OWNER:<project-ref>:<auth-user-id>:<source-commit>`. Final verification requires verified MFA. Do not insert an owner manually or reuse the staging UUID.
- Intended next sequence: pass full CI on the production-owner change; create the production owner Auth invitation only at the final confirmed account action; apply owner preparation; complete MFA and verify; attach domains and preserve mail DNS; remove production deployment protection at the explicit public cutover; submit and verify one synthetic enquiry; run production owner/anonymous/partner isolation; then address live Stripe and email as separate gated activations.
- Billing, email, AI, WhatsApp, Storage and telemetry remain disabled. Stripe remains test-only and code rejects live-mode events and sessions. No customer should be invited and no public claim should say KXRA is taking payment yet.

## Production release superseding the pre-domain handover — 6 October 2026

- DNS is attached without altering the existing Namecheap mail records: apex `216.150.1.1`, `www` CNAME `9615c6c50afd3064.vercel-dns-016.com.` and `app` CNAME `6300ef1703722cdf.vercel-dns-016.com.`. Public resolvers return the expected records.
- Commit `395a1509d37159916050638e75925e0437d607f5` passes full CI `37399310301` and CodeQL `37399310235`. Exact-commit production deployments are `dpl_GGxucawiGLuBX6WYmCjMDhM4ujxK` for OS, `dpl_BZSuJJKDTkuDfhgg3Ncvdg4GKQnN` for marketing and `dpl_8NBG1fSCA65PV87mYJhHsWGgFR3D` for the email worker; all are `READY`.
- `app.kxra-group.com/login`, `kxra-group.com` and `www.kxra-group.com` are reachable publicly over HTTPS. Anonymous private context is denied with `401`, `/os` redirects to login, and the public site carries the expected CSP, HSTS, frame and content-type protections.
- Production public ingress passed live negative and positive checks. Wrong origin returned `403`, malformed same-origin input returned `400`, and the bounded synthetic contact returned `202` with receipt `8e37b4d2-43b4-48a6-9dce-9e399319f807`. Treat that row as test evidence and do not contact it.
- The email worker remains deliberately non-public and delivery-disabled. Live billing, external email, AI, WhatsApp, Storage and telemetry are still separate acceptance gates; Stripe remains test-only.
- Production Auth still has zero users. The Supabase invitation dialog is open but unsubmitted. The next action requires owner confirmation to send one production invitation to `husainkara@hotmail.co.uk`. After the owner accepts it, capture the new production Auth UUID, run `production:owner:plan|apply|verify` with local password entry, enroll MFA, and execute authenticated owner/partner/revoked/crafted-project production isolation acceptance.

## Current handover — 8 October 2026: design and revenue direction supersede invitation next step

- Owner said **No** to continuing the production invitation. Do not send it as a continuation of the earlier handover. Current task is the immersive landing page and a realistic first-income blueprint, using 2–4 hours/day, no buyer network, no reliance on past work and a £10K MRR target.
- Local changes on `codex/phase-2-completion`: home page, `ImmersiveJourney.tsx`, new `JourneyWorld.ts` and `cinema.css`, marketing development-indicator setting and public browser tests. Existing work and the two source PNGs are preserved. No production push/deployment has happened for this change.
- Local review: optimized page at http://127.0.0.1:3221; development preview at http://127.0.0.1:3220. Private blueprint at http://127.0.0.1:3222/execution-blueprint.html while its local server runs. Durable files are under `.runtime/revenue-sprint/` (ignored, must not be uploaded with the platform). Final local screenshots: `.runtime/cinema-final-desktop.png` and `.runtime/cinema-final-mobile.png`.
- Tests: 18 selected optimized-browser tests pass, TypeScript/build/CSP/SRI/bundle/publication/source-boundary checks pass; Lighthouse mobile home 0.99 performance / 1.00 accessibility, LCP 2011ms, CLS 0, TBT 2ms. Full database/private-platform and real form storage journeys were not rerun because they were unchanged. No new hosted acceptance is claimed.
- Proposed service economics are a validation experiment: £500 two-listing pilot, then £1,000/month four-listing content desk. Two pilots are £1K one-off revenue, not MRR. Ten retained clients at £1K are £10K MRR before costs. Price, demand and retention are unvalidated. Keep the existing approved software pricing unchanged until a separate decision.
- Next useful commercial step: owner completes the timed demo, qualifies six agencies and starts discovery; no new subscription or provider connection is needed for that test. Next design step: review the local cinematic page, then use the normal exact-commit release process if publication is authorised. Do not combine a design release with activating billing, AI or owner provisioning.
- No Higgsfield request was necessary; no credits spent. The scene is procedural perspective graphics with HTML text, not photorealistic video. The sample pack contains cards/captions/storyboard; video export is still a timed owner delivery exercise.

## Latest release work — 8 October 2026

The owner now authorises production publication of the cinematic marketing update and Video Studio. Do not re-open the declined production-owner invitation. Target only Vercel `kxra-marketing` (project `prj_nU8o2KmenNOaqedmW474a0EdSOvI`, team `team_rcuJ4xQGKvLPetIFH3ceILH6`); root `.vercel` points to OS staging and must not be used implicitly. CLI authentication verified; connector access returned 403. Use an exact pushed commit after CI/CodeQL, deploy without domain first, inspect, then promote. Exclude untracked source PNGs and all `.runtime` material.

Video Studio is local-device photo rendering, not hosted upload or AI walkthrough generation. Six browser acceptance tests pass; sample MP4 exists in marketing public assets. See video-studio.md for limitations. Private launch pack at `.runtime/revenue-sprint/launch-pack.html` contains ten researched agencies, draft emails and operating templates. Nothing has been sent and no prospect has expressed demand. Deployment is pending at this checkpoint.

The initial release gate passed full application verification but failed the separate dependency audit. Do not deploy `fed9966` or earlier candidates. Patched versions are Next.js 15.5.27, sharp 0.35.5 and retained PostCSS 8.5.28; all-dependency audit now passes. Use the subsequent patched commit for release. Exact candidate source must come from `git archive`, avoiding root staging linkage and untracked source images.

## Authoritative current state — live marketing release

- Live runtime source: `0b35187e051b16a8548a640a4911ead706be00df`; marketing deployment `dpl_3V4eb6sus2QUoGJhFPTb2VyGpzxw`. CI `37824449616` and CodeQL `37824449557` pass, including clean dependency audits. Domain promotion completed successfully.
- Live pages: https://kxra-group.com and https://kxra-group.com/video-studio. Demo: https://kxra-group.com/samples/kxra-property-demo.mp4. Fourteen targeted live desktop/mobile tests pass; a real synthetic-photo export plays with no browser errors.
- Rollback reference: prior marketing deployment `dpl_BZSuJJKDTkuDfhgg3Ncvdg4GKQnN`. Do not roll back casually: it predates the dependency patches. OS and email-worker deployments were not changed by this marketing promotion.
- The documentation-only follow-up commit records these results; the deployed runtime SHA above remains the exact verified source. All local tracked source work is committed. The two original user PNGs remain untracked/private.
- Private launch pack: `.runtime/revenue-sprint/launch-pack.html`, ten prospect records in `manchester-prospects.json`, plus existing execution-blueprint.html. Draft outreach only; no contacts sent. Validate buyer need, budgets, entity/recipient and rights before outreach/production. Work-order placeholders require completion before contracting.
- Next product expansion is authenticated persistent client projects and approved managed delivery if demand warrants it. Current photo processing stays on the device. The paused production owner invitation and disabled billing/email/AI/WhatsApp/Storage integrations remain separate unfinished work, not part of this completed public release.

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

## Latest local checkpoint — 16 October 2026: workrooms and retired studios

This section supersedes older studio sale/navigation descriptions. Both studios were explicitly removed at the owner's request. Local source now retires their routes/APIs and pauses new subscription checkout while preserving records and billing portal/history. Existing approved legal bytes and provider subscriptions are unchanged; reconcile active commitments before deploying retirement.

New modules: packages/workrooms, apps/os/lib/workrooms.ts, WorkroomForms.tsx and WorkroomViews.tsx. They reuse existing project memberships and versioned notes; no migration. Private owner reviews do not call an AI provider and must not be described as autonomous agent deliberation. The operating-model page connects the existing eight-C registers. The owner library links the four supplied videos; the REA review transcript remains unavailable.

Read ADR 0055 and docs/workrooms/README.md for exact implemented scope, bounds, evidence and acceptance criteria. Existing uncommitted business-sprint and cinematic marketing work is preserved. Do not include source documents, reference screenshots, runtime files or secrets in a future publication. No production change occurred in this increment. Test results follow below.

Final local verification: full isolated CI PASS on 16 October 2026: 257 service/security tests; 48 private browser journeys with 6 intentional skips; 42 public journeys in each development and optimized-production run; 82 migrations/174 protected tables; restart and empty-target restore; all three builds; CSP/SRI, bundle budgets and 546-file publication/secret scan. Lighthouse mobile home 98 performance/100 accessibility, desktop contact 100/100. `git diff --check` passes. See docs/workrooms/verification.md. No production deployment or provider activation.

Local inspection previews are running at http://127.0.0.1:3243/ (optimized marketing) and http://127.0.0.1:3244/os/workrooms (synthetic owner, isolated `.runtime/workroom-preview`). The workroom preview uses PostgreSQL port 55439 and `.next-sprint-preview`; its development process may regenerate local Next type configuration on a later restart. No real credentials are needed for this preview.

## Current continuation: team-and-agent workspace — 16 October 2026

Read ADR 0056, docs/workspace/README.md and docs/workspace/completion-matrix.md first. Current user direction replaces the manual advisory/workroom product with a Kylon-like team/agent workspace; preserve the current visual design. No production deploy, real credentials, external sends or trading under the latest AGENTS instructions.

Uncommitted implementation on codex/phase-2-completion at baseline ab19693; substantial earlier changes are preserved. New migration 0083 is local/unreleased. It adds eight protected tables and thirteen exposed functions. New dispatch/credential/completion functions require the `kxra_app` session login as well as scoped authenticated identity; do not test deployment with a broad alternate runtime login.

Primary new code: packages/workspace/provider.ts, apps/os/lib/team-workspace.ts, apps/os/components/TeamWorkspace.tsx, apps/os/app/api/team-space/[[...path]]/route.ts. Existing /os/workrooms and /os/advisory-board preserve history. /os/workspace is the new main entry. Both studios remain retired. New protocol adapters are contract-tested; fixture requests are prominently synthetic. No live provider success claim is justified yet.

New secrets are documented only in .env.example: server-only KXRA_MODEL_VAULT_KEY and operator-approved KXRA_MODEL_ENDPOINTS. No real values were accessed. Run protocol testing with fake transports; run actual local integration through the guarded fixture runtime. Never bypass local-mode rejection of real credentials.

Validation evidence: .runtime/workrooms/team-ci.log (ignored). Targeted browser tests passed for desktop and mobile after fixing selected-message timestamp precision. Final full-suite result must be read from that log before claiming completion. The next work is consolidation with existing task/run/approval surfaces, room-scoped files/retrieval and versioned skills, then durable approved tool workflows; use the matrix's acceptance tests. No implicit production authorization.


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

## 19 October continuation — read before resuming parity work

Current working branch remains `codex/phase-2-completion`, recovered HEAD `ab196932bc44e1c8fdf7d119a2f082c36bc9d5b0`. Preserve all pre-existing dirty work. No staging/commit/push/deploy was done. Current design stays; Brand/Video Studio remain removed, subscription checkout paused and no parallax implementation requested.

Read `docs/workspace/kylon-public-audit-2026-10-19.md` and `parity-plan.md`. The research thread supplied a 521-route public discovery/200-page read audit with representative controls, not verified private backend operation. The route manifest, screenshots and raw extraction have not been transferred to this checkout. The stored reference is structured from the supplied audit; never publish raw competitor extraction or copy proof/legal/assets.

New code in `team-workspace.ts`, team-space API and `TeamWorkspace.tsx` removes the 100-message history cutoff. GET `/api/team-space/:room/messages?before=:messageId` returns chronological pages of at most 100, `next_before` and up to 100 run receipts for those messages. Cursor and room are checked under RLS, database timestamp precision is retained and unknown/cross-room cursors return unavailable. No schema change. Loaded older messages remain in UI across refresh and can be selected as thread roots; full reload returns to newest page.

Final full isolated CI passed (exit 0) in `.runtime/workspace-parity/2026-10-19-final-ci.log`: 264 service/security tests, 52 private journeys (six intentional skips), 42 public journeys in each development/optimized run, all three builds and security/budget checks. Migration/RLS: 84 migrations/182 protected tables. Restore: 3,557 synthetic rows and 15 objects, measured 3 seconds. The initial sandboxed launch failed to bind loopback (`EPERM`); approved escalation used the normal disposable fixture CI. No production access involved.

Initial CI failed only the desktop history test's implicit Thread label; explicit `aria-label="Thread"` fixed it. Final desktop/mobile history tests pass (11.5/11.6 seconds). Preserve the initial failed log `2026-10-19-ci.log` and `first-history-failure/` for diagnosis; do not call them a full CI pass. Tests cover 205 equal-timestamp messages, cursor traversal, historical synthetic output, denied access/revocation, failed fetch/retry, old root and refresh. Older loaded pages remain snapshots; reload/retrieve to refresh older run states. CI stopped its own test services and restored generated Next configuration.

Continue with the design-only contract in `docs/workspace/room-knowledge-next.md`, then immutable executable skills and provenance memory, then durable approved execution. Existing file scan/index and guarded delivery are reusable foundations, but project/record visibility alone is insufficient for private-room files. Never let an owner-only source become room-readable through a generated answer; admission, completion and historical derived-output reads need provenance-aware checks. The first safe attachment slice should use already project-shared indexed files in the same project. New private-room uploads require a complete policy design covering all file/search/download/export paths. Existing governance registers are not executable skills. No real credentials, external sends, trading or hosted activation are authorised. Full parity remains incomplete.

### Superseding room-knowledge stage — 19 October 2026

The preceding design-only status is superseded for **shared-file retrieval and reviewed instruction skills**. Migration `0085_team_knowledge_and_skills.sql` adds three protected tables and six exposed narrow functions (expected totals: 85 migrations, 185 protected tables, 167 exposed functions). No applied historical migration was rewritten; no hosted database was changed. New source: `apps/os/lib/team-knowledge.ts`, `RoomKnowledge.tsx`, shared `TeamActionForm.tsx`, and extensions to the room runner/API/page. Existing earlier dirty source and design remain preserved.

Only already project-shared current indexed files may be attached. Search, selected evidence, guarded downloads, pinned source hashes and derived-output RLS are implemented. Reviewed instruction versions are immutable and individually attached to agents; no arbitrary code/tools or automatic governance-library execution exists. Run provenance is stored as bounded typed arrays on the authoritative run row and validated inside trusted DB admission. Revocation/current-version/lifecycle checks apply before provider dispatch, at completion and on historical/global reads. The UI filters cached derived output on refresh. Message-only mode excludes files/skills. See `docs/workspace/room-knowledge-next.md` for actual boundaries.

Focused CI passed (nine service/provider/security checks, six desktop/mobile journeys, OS build) in `.runtime/workspace-parity/knowledge-focused-2.log`. Full regression with final tenant/version/cache cases is pending in `.runtime/workspace-parity/knowledge-full-ci.log`; read its terminal result before claiming complete acceptance. `node scripts/ci.mjs --team-workspace` is an optional disposable focused check, explicitly labelled **not full platform CI**, using `.runtime/team-ci`; ordinary `npm run test:ci` retains all platform gates. Do not run them concurrently in the same checkout because Next generates shared type configuration.

Next unblocked scope: typed, expiring room memory with provenance/review/deletion, then durable draft jobs with leases, cancellation, crash reconciliation and scheduling tests. Private-room uploads require a complete original file/record policy design. Live providers, external actions, hosted scanning and deployment remain blocked by current instructions. No commit/staging/push, real credentials, external sends or trading.

### Knowledge-stage final evidence and next active scope

`knowledge-final-ci.log` exited 0: 267 service/security tests, 54 private journeys with six intentional skips, 42 public journeys in each development/optimized mode, all builds and recovery/security/budget checks. The initial `knowledge-full-ci.log` failed only the dashboard's stale 182-table assertion; exact expectation 185 now passes. Current verified knowledge inventory: 85 migrations / 185 protected tables / 167 exposed functions. See workspace verification for exact metrics and limits.

The existing Unix-socket fixture preview received only migration 0085 after CI. A guarded transaction compared all original-column checksums and preserved 182 legacy tables / 1,397 existing rows; no seeds/reset. Receipt: `.runtime/workspace-parity/preview-0085-result.json`. Its HTTP process is stopped (health connection refused), so do not claim `3244` is currently serving. No hosted migration, credentials, commit, push, deployment or external action occurred.

Parent explicitly authorised continuing with permission-scoped agent memory after this verified stage. Implement only room scope with typed entries, human review, expiry/removal, source provenance and revocation across retrieval/summary/run admission/completion/history. No cross-room/company memory summaries, private sharing, real providers or external sends. Current knowledge checks do not validate subsequent memory changes. Durable draft execution is the next dependency after memory, ahead of schedules/tools/bridges.

### Superseding memory implementation checkpoint — 19 October 2026

Room memory is implemented in migration 0086, `team-memory.ts`, `RoomMemory.tsx` and team runner/API/UI paths. Shared `team-room.ts` preserves the original room query and avoids service import cycles. Review/opt-in/expiry/removal/provenance are documented in `docs/workspace/room-memory.md`. Entries stay in one room/agent; only successful same-agent room runs with no memory inputs can seed provenance. No recursive summaries or broad sharing. Removal conceals retained fingerprints and redacts title/body. Provenance gates historical derived output as well as new dispatch/publication.

Focused verification passed: 14 service checks, eight desktop/mobile journeys, OS build; inventory 86/186/170. Full current regression is running at `.runtime/workspace-parity/memory-final-ci.log`, including subsequent wrong-hash/agent/bounds/session negatives. Read its terminal result before claiming full acceptance. Existing preview received only migration 0086 through a guarded transaction: 185 original tables / 1,397 rows unchanged, no seeds/reset, receipt `preview-0086-result.json`. Web restoration is pending after CI because Next shares generated type configuration.

Next unblocked stage is durable draft jobs with server-resolved requester authority, leases, cancellation, crash reconciliation and explicit no-blind-retry handling at the provider boundary. Current request-bound execution and display-only stale-run status are not durable jobs. Schedules/tools/bridges depend on that protocol. No hosted provider/migration/deployment or external sends are authorised. Branch and HEAD remain unchanged; no unrelated work was staged or discarded.

### Memory-stage full regression accepted

`memory-final-ci.log` exited 0: 271 service/security tests, 56 private journeys plus six intentional skips, 42 public journeys in each mode, all three builds and all recovery/security/budget checks. Current inventory is **86 migrations / 186 protected tables / 170 exposed functions**. Restore covered 4,737 synthetic rows and 29 objects in 3 seconds. OS gzip 175.2 KiB; publication scan 578 files. Current exact measurements and remaining limits are in workspace verification. Earlier pending-memory statements are superseded for this bounded slice.

Migration 0086 has now been applied to the existing fixture preview as well as disposable CI. Preserve its applied history; make subsequent schema changes additively in 0087 rather than rewriting 0085/0086. The original-column checksums of 185 prior tables / 1,397 rows matched before/after 0086. The guarded existing-store launcher deliberately skipped `scripts/database.mjs start`, which would refresh fixture/profile seeds. Preview process receipt is `.runtime/workspace-parity/preview-running.json`; UI/API smoke verification is in progress. No hosted configuration, credentials, source publication or external action was used.

Preview smoke is now accepted: http://127.0.0.1:3244/os/workspace, normal synthetic sign-in, anonymous 401, 11 existing rooms, knowledge/memory API 200 and Memory UI. `preview-smoke-result.json` and visually inspected `memory-preview.png` are local evidence; no new demo records/model calls. Generated Next configuration was restored. These are ephemeral Next/file-worker processes, not installed OS services/schedules or credentials. Parent requested continuing with durable task execution/scheduling or its prerequisite. Next active scope: durable draft jobs with leases, scoped admission/rechecks, idempotency, cancellation, safe retries/crash states and honest local-only adapter boundaries. Do not add system persistence or external scheduler authority.

### Natural handover boundary requested by parent

Retrieval, reviewed instruction skills and memory are implemented and verified; the full parity task remains active. Continue in a fresh turn using `docs/workspace/durable-execution-next.md`. Its concrete schema proposal is preserved as `docs/workspace/durable-draft-jobs-proposal.sql`, explicitly **unverified and unapplied**. It was moved out of the automatic migration directory before handover; the executable migration inventory remains 86 and the preview is unchanged. Do not describe durable execution or scheduling as implemented. Review/refine the proposal, extract the current runner's exact context preparation, build the guarded fixture drain/worker and Jobs UI, then prove concurrency/idempotency/fencing/retries/cancel/restart/scope withdrawal before promoting an additive 0087 and updating exact inventory assertions.

No extra memory CI rerun is needed for these documentation-only handover changes. Latest preview health still matches its unique receipt, and HEAD remains `ab196932bc44e1c8fdf7d119a2f082c36bc9d5b0` on `codex/phase-2-completion`. No staging, commit, push, deployment, hosted migration, OS persistent access, real credential or external send occurred. The normal preview remains running with preserved existing data.

### Durable implementation resumed

Parent requested actual continuation. Current implementation/limits are in `docs/workspace/durable-execution.md`; executable migration 0087 now exists and remains unapplied to the preserved preview. The SQL proposal remains historical design material. `team-jobs.ts`, shared runner helpers, Jobs UI/API and `scripts/team-job-worker.ts` provide the local fixture vertical slice; focused verification is active in `jobs-focused-2.log`. The first run passed three new scenarios and failed a fixture's missing explicit tenant selection after a temporary second membership; correction preserves the 428 guard. New source is not yet accepted by full CI.

Owned preview app/file-worker processes were stopped only after verifying the unique health receipt, to avoid Next-generated configuration races with CI. Database and files are preserved. Do not use the normal bootstrap launcher on that store: it refreshes seeds/profiles. After tests, upgrade only 0087 with original-column checksum preservation, then restore the guarded existing-store app/file worker and smoke it. No system service, persistent access/credential, external account/send, checkout, push/commit or deployment is authorised. Full parity remains active; recurring/DST/webhook schedules and hosted execution are not claimed.

### Durable focused verification passed

Focused run 4 exited 0: 19 service checks, ten desktop/mobile journeys and OS build. Expected inventory 87/188/176. Corrected defects: queued/leased cancellation called the old run-cancel function before a run existed; browser test entered UTC text into a browser-local due field. The implementation retains cancellation versions/fences, adds explicit UTC receipts and tests concurrent claim/cancel and finish/cancel, retry/exhaustion, active-job limits, real worker-process recovery and scoped source/identity withdrawal. The original failed evidence remains in `.runtime/workspace-parity/jobs-focused-{1,2,3}.log` and `jobs-focused-3-browser-failure/`.

Full current CI is active in `jobs-final-ci.log`. All 276 service/DB/HTTP/security checks pass, including later SQL NULL-version/claim guards and a positive/negative attempt-read case proving an organisation owner cannot bypass private membership. Browser and remaining gates must still complete before final acceptance. No further executable source changes are planned during that run. The preserved preview is paused, not reset; its receipt now says `stopped_for_job_ci`. After acceptance, use `apply-fixture-preview-0087.mjs` (expected old schema 0086, 186 original tables) and the updated existing-store launcher/smoke scripts. Do not run bootstrap or change earlier applied migrations.

### Durable stage final handover

Full `jobs-final-ci.log` exited 0: **276** service/security tests, **58** private journeys plus six intentional skips, **42** public journeys per development/optimized mode, all three builds and every recovery/security/budget gate. Inventory **87/188/176**. Restore: 5,324 synthetic rows / 38 objects / 3 seconds; OS gzip 176.7 KiB; scan 587 files. Workspace verification records precise limits and failures/fixes. No cancellation fence, quota or scope guard was weakened to pass tests.

The preserved preview is restored at **http://127.0.0.1:3244/os/workspace**. Only 0087 was additively applied, preserving all original columns of **186 tables / 1,397 rows** with no seeds/reset. Receipts `preview-0087-result.json`, `preview-running.json` and `preview-smoke-result.json` are under `.runtime/workspace-parity`. Smoke proves normal synthetic sign-in, anonymous 401, 11 existing rooms, knowledge/memory/jobs APIs and both Memory/Jobs tabs; screenshots were inspected. No demo jobs/model calls or agent worker were activated there. Its Next/file-worker are ephemeral task-owned processes, with no OS service, credential or persistent access installed. Do not run the normal bootstrap launcher against this store; it refreshes fixture/profile seeds.

Continue the full parity task from **`docs/workspace/remaining-parity.md`**, which maps all audit families into verified, locally implementable and decision/external activation work. Highest-value next slice is **0088 recurring local schedules**: exact approved definition/version, unique occurrence ledger, scoped context-selection rule, IANA gap/fold behavior, overlap/catch-up/budget/kill-switch semantics and pause/revoke fencing through the existing HTTP fixture worker. Then scoped redacted audit export and one complete operational app template. This is concrete remaining work, not an implementation claim. Existing one-off jobs remain fixture-only; hosted execution is visibly inactive. Never apply the superseded SQL proposal or rewrite applied 0085–0087.

At this natural verification/handover boundary, all executable source for the delivered slice is tested and preview data is preserved. HEAD remains `ab196932bc44e1c8fdf7d119a2f082c36bc9d5b0`, branch `codex/phase-2-completion`; all original dirty work remains. No staging, commit, push, deployment, hosted migration, real credential or external send. No need to repeat full CI merely for these final documentation updates. Full Kylon parity is unfinished and remains active.

### Resumed recurring schedule stage — verification pending

No partial schedules or duplicate worker were found on reconnect. The preserved preview receipt is now `stopped_for_schedule_ci`; original store/data untouched. Additive `0088_team_recurring_schedules.sql`, `team-schedules.ts` and `RoomSchedules.tsx` add reviewed immutable daily fixture definitions, early-fold/skip-gap timezone resolution, unique occurrence/tick ledgers, fixed context, latest-due-day catch-up, overlap/budget controls and pending/late-publication fences. `drainTeamJobs` ticks before the existing claim; no worker identity, external action or OS persistence added. Inventory expected **88/191/179**, not yet accepted. Contract: docs/workspace/recurring-schedules.md.

Focused attempt 1 could not bind loopback inside the sandbox (EPERM, before startup). Normal reviewed harness escalation succeeded. Attempt 2 passed 22/23 service cases; invalid IANA timezone triggered arithmetic before validation and returned 503. Fixed by a separate SQL timezone guard and API valid-date refinement. Attempt 3 is active; do not use historical 0087 green CI for this source. Still run full CI and guarded checksum-preserving preview migration/restoration after acceptance. Do not apply the proposal SQL, reset the preserved store or stage unrelated changes.

Parent supplied approved pilot direction: **£49/month/workspace, five people, customer-paid AI provider**, optional **£199 setup for one workflow/onboarding**. Implement packaging/entitlements next while charges remain disabled; ten rooms/250 monthly drafts are a proposal, not approved public commitments. VAT, cancellation/refunds and exact service/usage limits remain decisions. Fresh access investigation confirms the corrected existing account; no invitation required/sent. Separate isolated recovery task owns production identity/membership/MFA work. Historical targets and stale empty-production assumptions are reconciled in launch-readiness.md; no production mutation or credential use here.

### Current handover: 0088 accepted locally, preview restored

**Complete local slice:** reviewed immutable daily fixture definitions, pinned context, IANA early-fold/skip-gap, unique tick/occurrence admission, latest-due-day catch-up, overlap/queue/occurrence budgets, pause/revoke/source/session fences and redacted creator-only CSV. Review fingerprints disappear after actual approved-memory deletion; pending controls precede >100 later archived records. The history button now waits for hydration, preventing reload dead-clicks. Current contract: docs/workspace/recurring-schedules.md; remaining families: remaining-parity.md.

**Evidence:** `schedules-final-ci.log` exited 0: 283 service/security tests, 58 private journeys + six intentional skips, 42 public per development/optimized mode, all three builds and dependency/CSP/SRI/publication/artifact/secret/bundle/restart/restore/Lighthouse gates. Restore: 191 tables / 6,126 synthetic rows / 43 objects / 3s. Later narrow workspace privacy/catalog hardening separately passed `schedules-hardening-ci.log`: 28 service checks, 10 browser journeys, migration/RLS and OS build. Current artifact/budget/secret checks pass afterward; OS gzip 178.9 KiB / 200, marketing 118.8 / 140, 598-file scan. Verification.md distinguishes the exact separate source phases and retained failed evidence; do not conflate them into a later full-platform run. Final copy-only placement wording received formatting/preview smoke.

**Preserved preview:** http://127.0.0.1:3244/os/workspace. Guarded 0088-only upgrade proves all original columns in **188 tables / 1,397 rows unchanged**, no seeds/reset/bootstrap. `preview-0088-result.json`, `preview-running.json`, `preview-smoke-result.json` and inspected screenshots under `.runtime/workspace-parity`. Health-bound run ID `local-preview-dff86c01-d9e1-44f7-9c61-760e6984b135`; recorded app PID 77722 / file worker PID 77737 are ownership hints, never blind kill targets. Recheck matching health/receipt first. No agent worker/demo jobs/model calls activated. Never run the bootstrap launcher against this preserved store. Next schema change is **0089**; do not rewrite applied 0085–0088. 0088 source SHA256 `14b75f7fdb60a2ed9923e4e678ab00b480bc92a56051581a61ef98f4ff982487`.

**Continue broader work:** cursor catalog/history pagination (active-first is delivered), a complete local CRM conversion workflow, then approved pilot offer/five-person entitlement and deterministic usage/lifecycle fixtures. `pilot-offer-implementation.md` prepares the bounded work. User approved **£49/month/workspace/five people, customer-paid AI provider and optional £199 setup**. Ten rooms/250 monthly drafts, VAT, cancellation/refunds and service details are not approved published commitments. Charges remain disabled. No hosted worker/webhook/weekly/calendar engine, real provider/coding bridge/general tools acceptance, complete catalog/help, live billing or full parity claim. Actual owner recovery is an isolated separate task; no invite needed/sent here. Historical/staging bindings and stale empty-production assumptions are reconciled in launch-readiness.md and the production playbook warning. Do not duplicate recovery or deploy from this dirty checkout.

HEAD `ab196932bc44e1c8fdf7d119a2f082c36bc9d5b0`, branch `codex/phase-2-completion`, no stage/commit/push/deploy, all unrelated dirty work retained. No production migration, real credentials, financial account, external send, trade or persistent OS service/access grant.

### 20 October active continuation — acceptance still running

Do not mistake the prior 0088 final message for the end of the launch work. Current code adds active-first native timestamp/UUID catalog pages and abort/dedup/retry UI; 0089 room CRM capture → exact reviewed proposal → atomic account/opportunity conversion with idempotent receipts; and 0090 opt-in local FIXTURE pilot lifecycle, frozen WORKSPACE_PILOT_V1 metadata, actual membership/invitation five-person reservations and cancellation/admission/publication fences. Configurable 10-room/250-draft figures remain explicitly unapproved/unforced proposals. Price/tax/setup are not a real checkout/subscription.

`launch-focused-5.log` exited 0: 31 service checks, 14 desktop/mobile journeys and OS build. Additional hosted-mode/forged-body denial, stale lifecycle version and offer/event immutability assertions run in full acceptance. First full `launch-full-ci.log` passed 287/288 service cases; its sole failure was an anonymous SELECT test expecting empty rows instead of the new pilot tables' stronger 42501 grant-level denial. Corrected the assertion without granting access. Current full `launch-final-ci.log` is active (session95887 at this checkpoint). No source changes are planned during it. Earlier focused failures and fixes are retained, including the actual current invitation-state mismatch and an explicit UUID/text fixture cast; do not mislabel the obsolete lowercase state issue as a demonstrated snapshot race.

Preserved preview is **stopped_for_catalog_workflow_ci**, still schema0088 /191 tables /1,397 rows. 0089/0090 have not been applied there. Prepared guarded upgrader `.runtime/workspace-parity/apply-fixture-preview-0090.mjs` expects88/191 and atomically applies89+90 while hashing all existing columns/rows; expected195/184 afterward. After full acceptance update the existing-store launcher to90, run the guarded additive upgrade (never bootstrap), restore the preview and read-only smoke Workflow/Pilot surfaces without creating demo records or assigning a pilot. Do not rewrite applied0085–0088. Current contracts: catalog-pagination.md, operational-workflow.md, pilot-local-contract.md. Staging approvals/prerequisites: docs/operations/staging-release-sequence.md, with local staging project IDs and the historical third target identified. No remote mutation, credential, send, spend, deployment, billing activation or duplicate owner handoff.

### Latest active verification checkpoint

Current run is **launch-final-2-ci.log**, session37131 at this checkpoint. All **288** service/security tests and 90-migration RLS verification pass. Desktop new conversion/catalog/pilot/history journeys pass; remaining browser/build/recovery gates continue. The superseded `launch-final-ci.log` passed287/288 but caught a five-second job-catalog timeout on the full dataset. An owned disposable-store EXPLAIN identified a nested-loop protected-run SeqScan in team_job_run for unused reserved IDs. Additive0090 now performs primary-key existence lookup before the unchanged room/provenance checks. `catalog-query-profile.json` proves the same101-row query in512ms under the unchanged5000ms timeout, without seeds/reset. No old migration, RLS guard, quota, timeout or fixture assertion was weakened. Full source is frozen during this run. Do not launch another CI/worker or apply the preview upgrade until this current run finishes.

## 20 October — catalog/workflow/pilot accepted, preview restored

Full `launch-final-2-ci.log` exited 0: **288** service/DB/HTTP/security tests, **62** private browser journeys plus six intentional skips, **42** public journeys in each development/optimized mode, all three builds and all recovery/security/budget gates. Current inventory: **90 migrations / 195 protected tables / 184 exposed functions**. This is local fixture acceptance, not hosted or payment-provider acceptance.

Evidence: `.runtime/workspace-parity/launch-final-2-ci.log` ends `Hermetic CI PASS`. Restore verified **195 tables / 7,214 synthetic rows / 51 objects / 3 seconds**. OS gzip181.1KiB/200, marketing118.8/140. Secret scan612files/6patterns; artifact isolation excludes21fixture markers/12private-local source classes; CSP71hashes/116SRI scripts. Mobile Lighthouse98performance/100accessibility, LCP2361ms/CLS0/TBT42ms; desktop100/100,LCP431ms/CLS0/TBT0. Focused5 independently passed31service/14browser/OSbuild; full288 includes later anti-spoofing/stale-version/frozen-offer/receipt assertions.

New DB/HTTP/browser coverage proves exact CRM review/source edit invalidation/concurrent replay, private-owner/cross-tenant/membership-withdrawal and direct-DML denial; two-page >100 catalogs/stale-band409; actual invitation/membership five-seat concurrency/held acceptance, cancel/work/publication gates, queue cancellation/schedule pause on next authorised drain, lifecycle/expiry/reconcile, hosted/forged-mode denial and immutable offer/event receipts. No quota reset or extra model runs used to pass acceptance.

Retained failures: focused1 legacy fixture provider tag required a server-auth/environment-derived transaction execution marker; focused2/3 obsolete lowercase invitation-state predicate missed current PENDING/SENT/DELIVERY_FAILED holds (not a demonstrated snapshot race); focused4 UUID/text fixture parameter needed explicit casts. First full run expected empty anonymous pilot SELECT instead of correct42501; assertion strengthened, no grant added. Second full run exposed a5s catalog timeout. Additive0090 point lookup in team_job_run preserves room/provenance checks; owned disposable-store EXPLAIN identified the old nested-loop protected-run SeqScan. `catalog-query-profile.json`: same101rows now512ms under unchanged5000ms. Failed logs retained; no old migration/RLS/quota weakened.

Preview: http://127.0.0.1:3244/os/workspace. `preview-0090-result.json` proves **191 original tables / 1,397 rows unchanged** under original-column checksums, with no seeds/reset/bootstrap; resulting inventory195/184. `preview-smoke-result.json` passes normal synthetic sign-in, anonymous401,11existingrooms and knowledge/memory/jobs/schedules/workflow/pilot APIs/UI. Screenshots inspected. Workflow records remain empty and pilot unassigned; no model/provider call or job worker. Current run ID `local-preview-0eac598a-3c1d-484e-a6e2-461061e00c83`; PIDs89251/89258 are hints only: match live health and receipt before stopping. App/file worker are ephemeral. Never use normal bootstrap launcher on this store.

Frozen applied hashes:0089 `460e9f735724d1c92edd02f29580a1e51b0019a2c8a96ec632eedaaf9ffdb4d7`;0090 `08f134803f79a2a25cbd6907319f2cee0f63e9ebf6f439ca9c579363247300cc`. Do not rewrite applied0085–0090; next0091. Branch codex/phase-2-completion/HEADab196932bc44e1c8fdf7d119a2f082c36bc9d5b0 unchanged; all unrelated dirty work retained; no staging/commit/push/deploy.

Next: remaining-parity.md and staging-release-sequence.md. Actual signed Stripe pilot mapping/test-provider lifecycle, hosted workers/providers/scanning, owner secure handoff and legal/service/usage decisions are still gates. No actual subscription/invoice/payment/credentials, remote migration, external send/spend, persistent OS service/access grant or production operation occurred. Full parity is not claimed. Earlier active-run/paused-preview checkpoints above are historical.

### Active0091 pilot Stripe test continuation

Current source is under focused verification in stripe-focused-1.log; do not claim accepted/deploy or mix0091 runtime with0090schema. Four new RLS tables and one KXRA RPC, expected91/199/185. Contracts: docs/workspace/pilot-stripe-test.md. Preserved preview app/file worker stopped only after matching health/run receipt; DB remains0090 with existing data. After acceptance apply only additive0091 via original-column checksum guard, no seeds/bootstrap, then restore and smoke. Existing complete local fixture slice remains historical acceptance, not current Stripe validation. No real credential/provider call/write/send/charge/deploy. Parent reports staging ledger82 matches source; Vercel team-list403 denied (do not bypass), secure TLS operator/CA/backup prerequisites absent. Inspector handles candidate inventory; provide accepted source manifest on freeze, not broad staging of active work.

###0091 latest source freeze for full verification

Full `stripe-full-1-ci.log` is running(session71059 at checkpoint); no executable edits planned unless a real failure is found. Focused2 green37/14/build is historical; focused3 passed38service/RLS but caught a mobile post-reload tab hydration dead click(13/14browser). Fixed native tab disabled-until-ready; preserved actual trace/context and assertions. Full source also uses an explicit immutable provider event trigger. Current local preview stays paused at0090, no database reset/data change. Await full acceptance before guarded0091-only upgrade/restoration. Parent will assemble dependency-complete candidate after accepted freeze; no blanket stage/reset of this active tree.

## 20 October final 0091 handover — no further feature writes

Full `stripe-full-1-ci.log` exited 0: **295** service/DB/HTTP/security tests, **62** private browser journeys plus six intentional skips, **42** public journeys in each development/optimized mode, all three builds and every recovery/security/budget gate. A subsequent **SQL-only session-read policy** change passed one focused test with **eight boundary assertions**, migration/RLS verification and type checks; runtime JavaScript was unchanged after the full run. Current inventory: **91 migrations / 199 protected tables / 185 exposed KXRA functions**. These are separate source phases, not a claim of a second full-platform run after the policy change.

**Exact source/evidence distinction:** full-run delta/migration bytes are pinned in `.runtime/workspace-parity/stripe-full-1-source-manifest.json`; `stripe-full-1-ci.log` ends Hermetic CI PASS. Afterwards, only the private stored-session SELECT policy was tightened from current-owner to current fresh-MFA requester, with eight assertions added in tests/pilot-stripe.test.ts. `.runtime/workspace-parity/stripe-session-policy.log` and `stripe-session-policy-result.json` pass all eight boundaries and91/199RLS on the strictly identified owned disposable CI store. It was restarted without bootstrap/seeding/reset, tested and stopped. RuntimeJS stayed unchanged; typecheck/artifact/bundle/secret checks pass afterward. No second full-platform run is claimed after that SQL-only change. The final candidate must still be validated against its exact assembled source.

Full-run restore: **199 tables / 7,349 synthetic rows / 51 objects / RTO 3s**. OS gzip181.8KiB/200; marketing118.8/140. Secret/publication620files/6patterns. Artifacts exclude21fixture markers/12private-local source classes; CSP71exact hashes/116SRI references/4119header chars. Mobile Lighthouse97performance/100accessibility,LCP2427ms/CLS0/TBT108ms; desktop100/100,LCP428ms/CLS0/TBT0. These are local synthetic results, not staging/production recovery or provider acceptance.

**Failures/fixes retained:** focused1 new service tests passed but migration verification caught absent explicit deny policy on ungranted pilot_stripe_config; added deny policy, no grants opened. Focused2 passed 37service/14browser/RLS/OSbuild. Focused3 passed38service/RLS but13/14browser: mobile post-reload Jobs click preceded hydration; persisted run was successful and Conversation remained selected. Trace/context/screenshot saved in stripe-focused-3-mobile-failure. Native tabs now wait for existing ready state; full desktop/mobile job journeys pass, with no increased timeout or weakened assertion. Explicit immutable provider event guard also passed full CI.

**Delivered:** strict test-only account/price/product/customer/portal protocol validation, checkout/portal/reconciliation API/UI behind reviewed empty/disabled config, separate signature webhook, exact event replay, stale/tied event handling and invalid-offer denial quarantine, canonical version-fenced reconciliation, terminal cancellation, actual five-person pending/membership/invitation holds, current customer mapping checks and work/late-output fences. No body-selected identity/role/price/customer grants. Hosted readiness remains unavailable and fixture simulation cannot mutate provider mode. Legacy checkout410/livemode:false retained.

**Preview restored:** http://127.0.0.1:3244/os/workspace. `preview-0091-result.json` proves every original column/row in **195 tables / 1,397 rows unchanged**; no seeds/reset/bootstrap. `preview-smoke-result.json` passes normal synthetic sign-in, anonymous401,11existingrooms and all knowledge/memory/jobs/schedules/Workflow/Settings surfaces. Pilot remains unassigned; no demo record/provider/model call or agent/job worker. New runID `local-preview-11907ba9-c604-4175-bcc6-db3cf20e8f1d`; appPID99075/filePID99081 are ownership hints only: match current health/receipt before stopping. App/file worker are ephemeral. Never run normal bootstrap on this preserved store.

**Freeze:** additive0091 SHA256 `b4069d0b59b2204856e05aaa1b05f0eee5e618ec4297dd81cf512f2449cca6d2`. Applied0085–0091 frozen; next0092. Final selected file/hash manifest: `.runtime/workspace-parity/stripe-source-manifest.json` (content aggregate, not a Git commit SHA; scope is this delta plus reconciled docs). Parent's dependency-complete inventory must retain earlier workspace/runtime, business-sprints imports and referenced public media; exclude actual.env/.vercel/.runtime/traces/private/root referencePNGs and separate auto-apply helpers. See release-artifact-contract.md and staging-release-sequence.md. Branch codex/phase-2-completion and HEADab196932bc44e1c8fdf7d119a2f082c36bc9d5b0 unchanged; unrelated dirty work retained. No stage/commit/push/deploy here. Parent assembles/validates a separate candidate before its later reviewed scoped commit/push.

**Blocked/pending:** Vercel project-list read for team_rcuJ4xQGKvLPetIFH3ceILH6 returned403 via parent; action is denied, user account/team repair pending, no alternate route attempted. Parent's stagingjlebgsxcvhvpueuibekd read-only ledger inspection found82matching hashes; apply0083–0091 remains pending clean candidate, existing secure TLS operator/CA and backup/isolated-restore evidence. Worker project ID and owner secure handoff/MFA remain separate/pending. Actual Stripe test configuration/delivery, invoice/refund accounting, approved VAT/cancellation/refund/setup/service/usage decisions and hosted providers/workers/scanner acceptance remain unaccepted. No real credentials, provider account writes/objects, external sends/spend, persistent service/access grant, remote migration/deployment or live charges. Full parity/live revenue readiness is not claimed. No further feature slice after this final freeze.

##22October2026 — new reference-led candidate, first local slice

Continue in `/Users/kara/Documents/Codex/2026-10-19/task/kxra-reference-baseline`, branch `codex/reference-baseline`; preserve previous source/release checkouts. The supplied screenshot was inspected and parent reference specification received. Loopback marketing preview is3277. Implemented new static architectural hero/split headline, grouped accessible menus/request dialog, homepage sequence, sample workspace interactions and searchable explanatory catalogs; see `docs/workspace/reference-baseline-2026-10-22.md` for verified scope and remaining dedicated journeys. No3D/parallax or restored studios. Product/backend/connector availability is not inferred from public samples. Source-only preparation; no new release authority. Live marketing remains5ed7401/deployment52TezPimpsoyyLTvjJrc6NEaLsq4. Staging build holds and unanswered recovery exclusion remain separate gates.

##22October2026 — reference journeys batch2

Continue in the same isolated candidate/branch. App gallery now leads to six dedicated interactive sample details; partners have an actual learning/toolkit/application path; help has searchable category/article/related journeys.57 authored routes tested200. Expanded static catalog required per-route CSP hashes instead of one oversized global policy; strict CSP/SRI and negative checks pass without hosted setting changes. Local production-mode browser9PASS/1skip;3278test server stopped,3277preview retained. Representative Library screenshot `libfile_4d47971056988191b2b602cb5621402e` is available for parent inspection/delivery. Full scope/evidence/remaining work in `docs/workspace/reference-journeys-2026-10-22.md`. No actual persistent app/provider work is claimed by samples; no hosted mutations or staging-hold restoration.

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

### Paid-proof refresh 0110 source handover (2026-10-24)

`npm run worker:paid-proof-refresh` accepts only `--once`, requires
`KXRA_PAID_PROOF_REFRESH_ENABLED=true` (example defaults false), NODE_ENV=production,
existing private billing-runner DB and Stripe settings, KXRA_ORIGIN and the correct
runtime project. DB attestation selects the approved mode-bound scope; LIVE is
production and STAGING_SANDBOX is staging. No runtime account/catalogue IDs are
invented and raw sandbox livemode stays false. No loop, provider POST or retry is
implemented.

After separate activation/legal/tax approval, the operator must invoke the bounded
once command regularly, normally every 30 seconds, with enough capacity to cover
the due set. Discovery starts refreshing 60 seconds before expiry (proof TTL never
exceeds 300 seconds). A failed attempt holds its two-minute lease; access expires
closed if refresh does not succeed in time. Do not interpret one successful run as
ongoing freshness or a scheduler being installed. Expired claims re-enter due
discovery, and both reservation and commit lock the binding before checking lease
ownership to prevent a concurrent claimant stealing a checked lease.

Owner should apply/review 0107 before 0110, then run sequential local DB concurrency,
RLS, lease-expiry, generation-race and full migration checks. This handover is source
readiness only; no migrations, provider calls, approval records or activation were
applied here. Pure regression command: `node --import tsx --test tests/live-paid-refresh.test.ts`.

### Workspace terms publication prerequisite

The new `/legal/workspace-terms?sha256=...` route has an empty published catalogue
and returns uncached 404 until the owner approves exact text bytes and their public
release in an explicit source commit. No legal content, VAT decision, agreement,
provider setting or billing activation was supplied. See
[workspace terms publication](workspace-terms-publication.md).


### Integrated paid-launch release gates, 2026-10-24

Local implementation is frozen through migration 0112. The new worker routes do
not configure a scheduler/trigger secret or enable provider work. Checkout and
portal URL delivery requires durable canonical receipts plus authenticated
generation fences; receipts alone never grant access. Peer review fixes cover
portal generation drift and the refresh executor's pinned database target.

Keep 4c93f44 segmented full-pipeline evidence distinct from the narrow 0b48a0f
header repair and its rebuilt verification. Preserve the PostgreSQL-tool mismatch
failure, generated Next configs, original tsconfig edit and private backups. Do
not equate local fixtures or old 82→97 limited recovery with current hosted
acceptance. The empty public terms route must be tested through assembled
middleware/framework headers, not only its handler.

Fresh read-only staging metadata matches all 82 applied migration hashes against
112 source migrations: 30 anticipated pending, not a guarded accepted plan. Three
staging holds remain exit 0; production projects remain Git-unlinked. No env-list
endpoint/environment values were accessed. Before rollout: exact-source public
CI/CodeQL and shared phase approval, current limited recovery/migration rehearsal,
guarded staging plan/apply, hosted Auth/email/workspace/two-tenant/provider tests.
The disabled recovery preparation remains disabled; old helper/source pins and
limited-copy scope are preserved. Conditional hold restoration follows database
gates, never precedes them.

Owner decisions remain VAT registration and inclusive/exclusive presentation;
exact legal/trial/refund/cancellation/usage terms; sandbox provider resources,
scoped webhook/runner/trigger credentials and scheduling/test budgets. Existing
£29/£79/£199 catalogue with 1/5/15 seats is already created; do not recreate or
change legacy FinanceVision records. Catalogue approval grants none of those
other decisions. Keep checkout disabled until actual provider/hosted acceptance.


### Test-only CodeQL repair handoff, 2026-10-24

The local branch based on 856621a targets only new test-source alerts 29–38. Fixture
JSON now opens O_RDONLY|O_NOFOLLOW|O_NONBLOCK before descriptor metadata checks,
limits reads to 16 KiB, rejects invalid UTF8/non-object JSON and closes on every
exit. The eight native callers keep all prior isolation/identity checks. Rendering
tests use parse5 and complete URL components; no runtime authorization changed.

Focused pure acceptance is 32/32, with full TypeScript and formatting passes. Root
must run affected native fixtures sequentially and obtain exact-revision public
publication approval before any remote verification. Do not claim the scan alerts
resolved until the new exact SHA is analyzed. No older alerts, frozen source,
held deployments, credentials or hosted state changed.


The rendering follow-up explicitly retains the original forbidden-marker byte
invariant in addition to parsed URL checks. Protocol-relative, slash-escaped JSON,
comment/text and marker-containing lookalike cases fail that privacy assertion;
no URL host allowlist is implemented by this helper. Only three rendering test/
helper files plus these documents changed after 8604816; native fixture source and
all application, schema and workflow files remain identical.

### CRM review test synchronization — awaiting owner browser acceptance

This combined local candidate inherits test-only CodeQL repair b2d88b4 and adds
exact approval-acknowledgement regression coverage. Approval click completion is
not HTTP transaction completion. The browser test therefore checks an intentionally
held request's pending state, then exact 201 acknowledgement and persisted action
revision before applying its unchanged five-second UI assertion. The controlled
six-second network hold is not a rendering-settle sleep or a production latency
claim. All original 90-second test, execution/reload/one-receipt/three-record and
viewport assertions remain. No automatic retries or application changes were added.

The actual remote failure mechanism remains unproven: the terminal log exposes
a missing Execute control, while mutation status/timing and browser trace were
not uploaded. Three fresh local baseline mobile cases passed. Do not claim this
local synchronization change has resolved remote CI before exact-source rerun.
Root must run the gated case on desktop/mobile, then full private browser
acceptance and review any failures without weakening authority/version checks.
No public publication, hosted data/security/billing/deployment or staging-hold
change is authorized by this handover.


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


## 29 October — private recovery-confirmation diagnostics (local only)

Source base is exact deployed `09c2f14abba1a3b5e1de06eb1acd4c4ad72adc2d`. The isolated candidate adds one finite private confirmation-result event: fixed stage/reason/provider category, bounded numeric status, and credential state (`NOT_ATTEMPTED`, `ATTEMPTED_UNCONFIRMED`, or `PROVIDER_CONFIRMED_CHANGED`). No request/response bodies, identities, URLs, password/token/secret values, digests, arbitrary provider text or stack traces are emitted. Logger throws, rejected promises and hostile thenables are contained. Public statuses/bodies, existing guards, provider/database call order and local fixture behavior are preserved. Request-email logging and normal-login behavior are unchanged.

Actual baseline and candidate handlers execute with identical synthetic dependencies in differential tests. They cover guards, all four reauthentication/MFA-related mocked 401 codes at verification/claims/session/update stages, eligibility, update rejection/transport/identity ambiguity, post-update audit/sign-out errors, local fixture paths, default logging, planted-secret exclusion and writer failure isolation. The affected recovery/Auth transport/MFA tests pass **89/89**, with zero skips/failures; full root typechecking and formatting pass. The OS production build passes under a network-denied macOS profile with writes confined to this checkout and temporary directories. OS bundle budget passes: 15 pages, largest 204074 gzip bytes of 204800; the existing 21 fixture markers have zero hits across 297 OS artifact files. Source publication/secret scan passes 910 candidates. These are focused local results, not the complete database/browser/three-app CI suite or hosted acceptance. The initial two synthetic failures and nested-sandbox startup failure were retained outside source; the corrected harness and supported restricted build completed.

A definite existing behavior defect was exposed: after successful `PASSWORD_CHANGED` audit write, `auditRecorded` is never set true. Existing profiled users therefore receive `Password changed; sign-in is required` even when update/audit/sign-out succeed. This diagnostic slice deliberately preserves that public behavior and records `AUDIT_RESULT_UNACKNOWLEDGED`, distinct from a failed audit write. A separate repair should set the acknowledgement after successful write and verify both success/failure paths, but is not included here. This defect does not establish the cause of the owner's different `Reset unavailable` report.

The approved metadata aggregate had nine Auth events, all operation `OTHER`; one 401 matched the combined reauthentication/MFA category. It cannot be tied to a specific handler stage, identity or password-update outcome. The normal-login message also remains ambiguous: production `credentials` maps provider `invalid_credentials` or `user_not_found` to the same text. It does not establish account absence or unchanged password. No live retry, identity lookup, reset email, additional hosted query, MFA/reauthentication weakening or settings change occurred. The independent source review found no must-fix; hosted log transport/retention remains unverified.

Next gate: review exact local commit for one public CI-only fast-forward on `codex/release-e37ce73-ci` (normal ancestry/holds checks; no phase/production ref move). Complete exact-source CI/CodeQL and actual-alert review before preparing a fresh unique-ID protected prebuilt staging artifact. A later upload/branch-binding/alias gate must disclose existing credential bindings and fresh framework material, keep all feature flags/protections/holds intact and retain current deployment for rollback. Only after that separate approval and deployment verification should a specifically authorized owner-private recovery attempt be observed through finite diagnostic output. No blanket hosted/provider/credential permission is implied. A normal login attempted privately by the owner was reported rejected; this does not prove the prior reset failed or succeeded.


### Local recovery step-up repair — 2026-10-30 (unpublished)

The protected b4 diagnostic observed one password-update401 in the grouped reauthentication/MFA category. This does not establish the exact provider code or password state. The local repair preserves original recovery-link, signed email-intent, session and eligibility checks; binds the established client token to the same provider-verified subject/session/email; and supports a same-request challenge of an existing verified authenticator before updating. Upgraded tokens never replace the original recovery proof or leave the server request.

Provider nonce errors produce a distinct recovery step. A verification-email request occurs only through an explicit button/action, behind the same recovery guards and a three-per-15-minute send limit; confirmation is limited to five attempts per 15 minutes. Passwords, codes and provider tokens are not logged or persisted. Fresh intent/eligibility checks precede update. Successful audit writes now acknowledge success instead of producing the pre-existing false post-update failure; audit/sign-out failures still report that the provider acknowledged a change.

All validation uses synthetic providers/data. Hosted MFA, nonce delivery, replay enforcement and complete owner recovery/login remain unverified. No publication, upload, provider/account policy or credential change is authorized by this local work. Canonical staging remains on b4 until a separately approved successor rollout.

Local verification on the repair source:142 focused protocol/intent/MFA/form checks and1,088 service checks passed; migration/RLS, Unix-socket restart and empty-target restore passed. All three builds, typechecking, formatting, CSP/SRI, existing page-size budgets, production fixture exclusion, dependency policy and secret scans passed. Six production-rendered desktop/mobile cases passed using intercepted synthetic responses and native Chromium sandbox; owned server/browser roots and groups were absent before owned temporary directory removal. The new browser check is invoked after builds in full CI; workflow timeouts and existing assertions/budgets are unchanged. Initial browser rejection-case assertions collided with Next's own route-announcer alert; the final check scopes to the form and asserts exact error text.

Independent review found no code-level blocker. Reuse tests establish fail-closed behavior when the provider rejects a proof. They do not establish one-time TOTP use, immediate JWT invalidation or atomic exactly-once concurrent reset semantics. Real nonce/TOTP reuse and concurrency/session revocation remain explicit hosted acceptance requirements.
# Recovery CI startup revision — October 30, 2026

The isolated test-only candidate changes the production UI harness to select the supported installed Chrome channel on Linux GitHub Actions while retaining `chromiumSandbox:true`; macOS behavior is unchanged. Browser launch/connect phases and finite error categories are now distinct. There is one launch attempt, no fallback, unchanged 30-second startup/browser launch and 180-second proof limits, and unchanged request/cleanup guards. No application Auth, dependency, workflow or hosted security setting changed.

Evidence: original d5 CI failed before any production-UI case, after earlier suites/builds passed. Exact underlying launch/connect cause is unknown. Eleven focused tests, typecheck and formatting pass. Linux compatibility remains unverified until a new explicitly approved exact-source CI run. This revision does not establish owner recovery/login success.

References: [Playwright supported browser channels](https://playwright.dev/docs/browsers), [launchServer sandbox/channel options](https://playwright.dev/docs/api/class-browsertype), [Chromium Ubuntu AppArmor guidance](https://chromium.googlesource.com/chromium/src/+/main/docs/security/apparmor-userns-restrictions.md), [official Ubuntu 24.04 runner inventory](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md). The current runner inventory lists installed Google Chrome; its version can change with the image. No user-namespace or AppArmor restriction is disabled by this source revision.

Local terminal receipt: six mocked production-rendered cases passed on unchanged Mac browser selection with native sandbox enabled, owned process absence and directory cleanup verified. Eleven focused tests consist of four new browser-configuration/privacy regressions and seven existing form tests. The initial restricted-executor loopback failure and subsequent successful ordinary local execution are preserved in the sanitized local receipt; no raw browser output or credential values were retained. Root independently reviewed the narrow configuration/diagnostic change. Publication and remote CI still require approval for the exact candidate.

# Unpublished release integration — 2026-10-30

The isolated `rel30` integration checkout starts at frozen recovery source `d5e16baef6ea918e775d6e967973984a3faef98e` and includes the separately reviewed default-off BYOK enforcement repair (`9614db78fe510a2e86da84c46df8c232b6c414bc`, locally cherry-picked). Exact server enablement is required before vault/endpoint/provider access; fixture hints do not bypass it. Five synthetic tests, full typechecking and independent review passed. Caller tenant database admission can still precede the gate. No hosted/provider acceptance is established.

Do not replace the frozen recovery artifact with this source under an earlier approval. Billing and design remain separate worker candidates pending integration review and final aggregate checks. Canonical staging, build holds, protections, credentials, database and payment state are unchanged by this local integration.

The fixture callback helper now validates the same guarded loopback origin before attaching cookies. Its focused foreign-target negative test and full typechecking passed; combined positive HTTP acceptance is pending. Auth alert review in `docs/security/auth-alert-review-20261030.md` documents random-token/idempotency digest uses and the separate scrypt password verifier. Existing remote findings remain open; no suppression or dismissal was performed.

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

### Independent launch QA handoff — 30 October 2026

Use tests/launch-qa/README.md and the executable run.mjs in a clean isolated integrated candidate. Preserve current release/auth ownership of deployments, shared browser and feature/configuration gates. Supply exact integrated SHA/lockfile/migrations and supported offer/workflows; return synthetic receipts separately from hosted acceptance. The independent go/no-go checklist and billing scheduler timing acceptance contract are docs/operations/launch-qa-2026-10-30.md. Dedicated security ownership covers the21 retained alerts. This baseline excludes d5e16ba and concurrent billing/design. No independent production mutation/push is authorized or performed.

Follow-up: exact room-operation guards/UI/marketing/SQL contract and operations-engineer scope are in hosted-room-operations-handoff-2026-10-30.md; owner-launch-decisions-2026-10-30.md carries settled catalogue/no-added-VAT decisions forward and lists only unresolved concrete inputs. New hosted-operation contract3/3 and root typecheck pass. No product code or hosted state changed; full final combinedSHA acceptance is pending.

Owner packet refinement: launch-policy-reconciliation-2026-10-30.md isolates ADR0047 seven-day grace/read-only approval versus current zero-grace-only implementation; no blanket policy supersession is inferred from catalogue changes. Final current workspace text/hash and explicit applicable policy mapping remain needed. No repeated price/VAT/support-address/recovery-exception question is proposed. Payments/payout flags remain unobserved; only coarse private status is needed from the account owner.

Independent operations review: candidate4a21b80 passes supplied21-case invocation and targeted default-off3-case guard; extended native6-case invocation proves actual DB-wrapper requester/tenant/grant rejection, revocation serialization and postdispatch cancel/UNCERTAIN late-output fences. QA-only commit9d1255b19524bb76af8c0b7bcfb4c93554d1ed5b is based directly on4a21b80 in task3/qa-operations-4a21. The data-flow/retention/B2B/portal/refund/proration/rights evidence and confirmed BYOK/worldwide delta are in launch-data-flow-matrix-2026-10-30.md. Final combinedSHA, eligibility implementation and hosted operations remain pending; source review is not compliance/provider acceptance.

### Local queued-grant authority correction — 2026-10-30

The isolated operations follow-up rejects/hides ordinary hosted browser drains, restricts empty-grant execution to the guarded fixture mode and separates pre-grant admission from grant-bound runtime dispatch/publication. Existing on-demand runs and stop controls remain separate. Native withdrawal/atomicity/replay and existing job/schedule/provider tests passed 23/23 before one final fixture-only causal/cleanup clarification. Its exact-source rerun is pending local shared-memory capacity (initdb stopped before server start); final typecheck, formatting and OS build passed. See the operations candidate packet for source-specific evidence, preserved failures and remaining migration/billing/hosted gates. No global IPC, credentials, provider or hosted state changed.

### Local business/BYOK admission candidate — 30 October 2026

Prepared isolated fail-closed business declaration/eligibility candidate on d5, with no hosted actions or shared signup/checkout edits. New page/API, private policy/review schema proposal and payment fences are documented in business-admission-candidate-2026-10-30.md. Signup/billing linkage is an unapplied integration patch requiring parent/release/billing coordination. Final terms, jurisdiction/provider/tax evidence and aggregate acceptance remain gates; worldwide applications do not establish unrestricted coverage.
# Local admission policy follow-up — 2026-10-30

The policy supersession correction is isolated from root/external checkouts. It records immutable first enablement, selects only the newest ever-enabled policy, and still requires that policy to be enabled/time-valid. Drafts remain inert; withdrawal cannot fall back to earlier clearance. Six pure/source checks passed; native regression cases are added but pending QA's exclusive database window. Use the corrected unapplied proposal in final-source rehearsal, not an unreviewed backfill of an installed older proposal. No hosted actions, role changes, country/provider policy changes, credentials or activation occurred.



- 2026-10-31 final local correction: OS production-client Webpack uses size module identifiers; follow-redirects is patched to 1.16.2. Marketing, catalogue and all OS components remain identical to `8319`. See [CI/security correction](ci-correction-2026-10-31.md) for validation, cache tradeoff and remaining remote/hosted gates.

## 3 November — paired-agent isolated branch handover

Use only .runtime/byoa-paired-agent / codex/byoa-paired-agent based on exact43e3906859b58e69370a1069a44e6dc1cefc6d03. This is a new bounded fixture-only architecture, not a modification of the frozen release or old rc0091. Proposed migration0118 adds two protected KXRA tables and two private credential ledgers; expected118/216/209. Server-resolved opaque capabilities enter authenticated RLS transactions, with tenant/private-owner/session/source/approval gates and no general login. One-time START permission, duplicate receipt binding, offline/reconnect, cancellation/revoke/late-publication and uncertainty all have executable acceptance.

Final paired-check-4.log:10focused tests +118/216RLS +1440/390px actual UI cycles pass. Lint/typecheck, OSproductionbuild and compressed201971/204800budget pass; source secret scan passes. Independent read-only review reports no remaining concrete blocker after fixes; tests were executed by implementation, not reviewer. All test app/PG processes stopped. Own generated build caches are ignored, no destructive cleanup. Next16 generated apps/os/AGENTS.md guidance is retained as framework support.

Contracts/evidence: docs/workspace/paired-agent-slice.md and .runtime/paired-check-{1,2,3,4}.log in this isolated worktree; successful synthetic UI screenshots/result are in /tmp/kxra-paired-ukU5cP. No actual provider/CLI/authentication, real access grant, installer, background service, arbitrary filesystem/shell, publish/push/deploy or hosted mutation. Original native interface still throws for real adapters, manual provenance unchanged. Customer-paid provider intent does not authorize sign-in/installation. Parent must review real-provider/hosted acceptance and migration ordering before any later activation. No broad connector or marketing redesign was added.

## Paired transport follow-up to35eb760 — isolated source only

Use the new [transport handoff](../workspace/paired-agent-transport.md) for executable foreground Codex stdio source, memory-only setup/reconnect/revocation behavior, stub acceptance and live gates. The unpublished0118 definition now creates pre-principal resolution directly in a dedicated schema with no transient private-schema grant; proposed0119 asserts that fresh boundary and adds task/fence status. Reconcile0118/0119 order and explicit resolver-schema privileges before later release integration. Frozen release/other worktrees and hosted grants/data remain untouched. Do not run the real CLI mode or live pairing without separate action-specific approval.
## 2026-11-03 local connector development handoff

Branch `codex/customer-connectors-local`, based exactly on `43e3906859b58e69370a1069a44e6dc1cefc6d03`, adds the isolated local synthetic connector slice. Run `npm run test:connectors`; see [connector implementation evidence and production limits](customer-connector-slice-2026-11-03.md). The connector DDL proposal is applied only by its disposable harness, is absent from staging migration discovery, and has not been applied to staging or production. No real credentials, provider calls, grants, deployment or payments were used. The frozen release and paired-agent work were left untouched.

Final verified stopping point: dedicated connector proof 12/12, legacy service suite 1,242/1,242, migration/RLS, restart and restore all passed; production builds/artifact/budgets/CSP and independent review passed. No external acceptance or hosted activation was performed.

## 2026-11-03 customer UI/mock-adapter follow-up

On the same isolated connector branch, `/os/connections` now provides a local mock customer flow; production uses a not-found page and existing denied API runtime. The atomic mock adapter invokes the scoped SQL RPC and validates results before commit/UI state updates. The final focused proof passed 23/23; independent pure checks passed 4/4 and review found no blocking issue. The original checkpoint `5962a56` remains retained, including its historical 1,242-test legacy result. See [UI verification and remaining real-provider work](customer-connector-ui-slice-2026-11-03.md). No release migration, provider credential, OAuth grant, new signing key, hosted activation, deployment or spending was introduced.

Final actual production-artifact HTTP proof passed (mock page404, agent API503, unauthenticated customer API401), alongside final lint, OS build, artifact, budget, CSP and secret checks. No checks remain running or blocked.

## 2026-11-03 GitHub outbox local checkpoint

The connector branch now contains an isolated GitHub issue-comments wire adapter, durable queued/claimed/uncertain/accepted/rejected/nonexecuted/cancelled state, single-attempt receipts and read-only reconciliation. New DDL remains in `database/proposals/github-connector-outbox.sql`; release 117 discovery and other worktrees are untouched. Fresh dedicated 39-test and current-source 1,242-test aggregates, actual crash/restart proofs, isolated wire 6-test regressions and independent review pass. Production remains denied. [Detailed evidence, exact boundaries, integration overlaps and remaining real-provider work](github-outbox-slice-2026-11-03.md).

## Paired Codex policy correction — integrate aftera9a025f

The [offline/stub correction](../workspace/paired-codex-policy-correction.md) supersedes a9a025f's retired untrusted protocol setting and unrestricted default launcher. Integrate its exact forthcoming correction commit/manifest before combined acceptance; do not treat stub identity/config acknowledgements as installed-version or provider authorization. Existing corrected118/119, source-bound approvals, manual guard and tenant/session authority remain unchanged. No other branch was merged.


## 3 November — isolated combined local integration

Final paired5e724, connector f51ef62 and custom-app2278702 histories are composed only in the task-4 clone. Task/account-specific dual-credential orchestration, independent human write approval and schema review import are implemented as an unnumbered fixture extension. Combined restart/restore, ACL, UI, budget and full CI acceptance is in progress; see [contract and exact remaining scope](local-feature-integration-2026-11-03.md). Frozen release, source feature worktrees and hosted/provider state are unchanged.


## 4 November — full canonical CI passed; native lease handed off

The isolated integration has passed full canonical CI at56a34ef, complete extension-installed crash/restart/restore and source/restored browser proof, and independent review. Code commitdd0f49d adds final verification-only hardening; its targeted rerun and production/dedicated regressions remain pending the staging-precheck shared-lease opportunity. The previous CI lease was released with all four cleanup receipts confirmed. See [exact evidence and remaining gates](local-feature-integration-2026-11-03.md). No source feature branch, frozen release, hosted/provider state, real credentials, charges, push or deployment changed.


## 4 November — final recovery, production denial and connector regressions passed

The final combined run from `b661c7c` verified the current `dd0f49d` code: complete extension-installed atomic restore, three fresh application identities, actual worker crash with no POST replay, exact private ACL/data/sequence inventories, and source/restored desktop/mobile browser and idempotent receipt flows. Production HTTP denial and the dedicated connector checks (39 focused plus six overlapping wire checks) and restart passed. All own leases are released; PostgreSQL status 3 and application port absence are verified. The corrected staging precheck has the next shared-lease opportunity; the dedicated custom-app regression is prepared but unstarted. [Current report and evidence](local-feature-integration-2026-11-03.md). No hosted/provider/real CLI/customer-data/push/deployment activity occurred.


## 4 November — local integration acceptance complete

After the corrected staging precheck confirmed seven native cases and released its own lease, the dedicated custom-app cohort passed 16/16 cases at `7834697`, with 119 migrations / 221 protected kxra tables. PostgreSQL status 3, absent PID file, refused app port and exact own-lease release were verified. Full canonical CI, final combined crash/restart/restore, source/restored desktop/mobile receipts, production HTTP denial, connector regressions and independent review are all passed. The local scope has no remaining blocker. [Acceptance, reproducible inputs and later release needs](local-feature-integration-2026-11-03.md). This remains a synthetic local prerequisite: no hosted migration, deployment, real credentials/provider/CLI/inference, charges, push or marketing send occurred.

## 4 November — synthetic GitHub vault/receipt branch

Isolated `codex/github-vault-synthetic-20261104` starts at integration `8016c2e`; no integration or frozen-release edits. It provides opt-in encrypted fake-token custody and exact installation/scope binding through the local adapter, plus receipt-only historical publication after customer identity withdrawal. The proposal DDL is outside migration discovery and only the new disposable verifier installs it. Focused 13/13 plus existing wire 6/6, lint and independent read-only source review passed; aggregate 1,285-case service/restart/restore and dedicated 39-case connector plus six overlapping wire/restart regressions passed. All fixture leases released. See [report](github-vault-synthetic-2026-11-04.md) for limits and later real-provider/vault/access approvals. Real provider access, external acceptance and production readiness remain unproven.


## 2026-11-04 synthetic vault integration

Reviewed checkpoint `70d2072` merged into the isolated integration lane. The combined fixture/recovery catalogue now includes its private vault and receipt state; concurrent worker permit capacity is reserved before awaiting a claim. See [local vault integration](vault-integration-local-2026-11-04.md) for scope, evidence and remaining real-provider gates. No hosted or real-provider activation.


## 2026-11-04 billing deadline test correction

The exact3538071 full canonical CI exposed a reproduced wall-clock/timer ordering assertion. The correction retains the real20ms hung-body timer and production behavior while using an injected logical expiry clock and adding post-expiry provider/SQL/receipt checks. See [deadline correction](billing-deadline-test-correction-2026-11-04.md); the failed original result remains preserved separately.

## 4 November — synthetic custody process checkpoint

`codex/github-custody-boundary-20261104` starts exactly at `0912eb8` in a separate task-2 worktree. A fake custody process owns versioned keys; the async broker revalidates exact current SQL authority after decryption. Key/workload retirement, key-loss no-send, startup/disconnect cleanup and protocol bounds are covered. Focused 29/29 (15 new, 14 existing) plus wire 6/6, lint and independent review passed; aggregate 1,285-case service/restart/restore regression passed; all own fixture leases released. [Report](github-custody-boundary-2026-11-04.md) lists the modified shared broker/proposal/verifier overlap and remaining managed-vault, token/provider, real-access, operational recovery and release approval gates. No real credentials, persistent provider access, external provider actions, hosted changes, deployment or spending occurred.


## 2026-11-04 combined custody integration

Checkpoint58c5958 merged conflict-free. Combined recovery now retains memory-key coverage and adds an isolated custody-envelope cohort; reviewed bounded child cleanup fails closed on uncertain exit. Focused30+6wire andlint pass. See [combined custody integration](custody-integration-local-2026-11-04.md) and the enclosing acceptance receipt for exact-head recovery/CI status. No hosted or real-provider activation.


## 2026-11-04 hosted release guard and next-work handoff

Additive source/target guards refuse fixture migrations/extensions in hosted migration/seed/bootstrap operators while local119 discovery remains. Current integration intentionally reports BLOCKED offline. Exact117 native verification and final checks are recorded outside source. See [release guard](production-release-guard-2026-11-04.md) and [provider eligibility/setup handoff](provider-eligibility-setup-handoff-2026-11-04.md). No hosted action or new provider feature.


## 2026-11-04 production117 review strategy

No enabled production dependency on fixture0118/0119 was found. An exact-hash local builder prepares a separate117 review candidate with explicit exclusions, preserving the integrated119 lane and guard. The target-prefix planner remains read-only/no-apply; initialized production still needs a separately reviewed upgrade path. See [production117 strategy](production117-manifest-strategy-2026-11-04.md) for dependency, CI-cohort, failure/rollback and remaining-decision evidence. No migration execution is claimed while the no-apply scope is clarified.

## 4 November — provider/business eligibility binding

Candidate branch `codex/ai-business-admission-20261104` starts exactly at `9e2fe569`; source is isolated under task-2/ai-business-admission. New proposal and server helper bind two-stage connection review to provider/model/resolved endpoint/credential fingerprint and current business review, pin stored ciphertext/run authority, and recheck before key access and after DNS. Focused29/29 plus lint/OS build/budget/artifact and independent review passed; aggregate baseline1,285-case service/restart/restore regression passed; all own fixture leases released. The separate UI lane must adopt the review-reference resume contract; release owns numbering/cohort/manifest. [Exact handoff and unresolved policy decisions](ai-business-admission-2026-11-04.md). No real credentials, provider actions, hosted changes, deployment or spending occurred.

## Isolated AI resume preparation — 4 November

See [policy and verification boundary](ai-resume-policy-packet-2026-11-04.md). Own-intent GET and conflict DTO support reload/manual reference, exact reviewed resubmission and explicit business/provider mismatch/expiry/session/withdrawal actions. Passwords are cleared on dispatch; malformed/unconfirmed responses require fresh status. Lazy model connection component preserves fixture setup and the unchanged byte limit. SQL remains proposal-only and NOT EXECUTED under parent hold; do not merge/apply/deploy based on mocked acceptance. Required native RLS/ACL/race/recovery and policy decisions remain open.


### Disposable native acceptance after scope clarification

Parent authorized only fresh disposable local cluster DDL. The structured resume proposal executed inside a rolled-back test transaction:38 focused checks and migration/RLS verification passed, with exact owned socket/data-directory isolation and stop0/status3/noPID cleanup. First failed timestamp-fixture log retained; corrected fixture preserves all constraints. See updated policy packet for remaining full recovery/concurrent race/real end-to-end/canonical-CI and production policy gates. Hosted/existing databases were untouched.


### Complete structured-resume local acceptance

The exact committed complete runner clones a fresh owned source/runtime, preserves fixture-only restrictions, and uses unchanged application routes with signed loopback Auth and real disposable PostgreSQL. Browser pending/review/exact-reference save, graceful restart, exact extension catalogue/data/sequence restore and restored-only browser marker passed at c436346; final source retains full snapshots/hashes for reproduction. All five deterministic concurrent authority-loss cases deny saves without persisting credentials/bindings. A replacement private helper's inherited PUBLIC EXECUTE was revoked; the strict allowlist remains unchanged. Full canonical CI is separately keyed to the exact candidate head, never inferred from focused results. Run `node scripts/verify-ai-resume-complete.mjs` and `node scripts/integration-ci.mjs` from a clean committed candidate with the shared native lease free. No merge, hosted changes or policy approval is implied.


2026-11-04 production composition: full requested feature launch remains the objective. Hus explicitly rejected reducing scope for speed. No pilot substitution, terms/financial-policy change, hosted operation or deployment is authorized by this local composition.

## Full-feature production composition

Use the separate composition checkout and [review packet](production-composition-2026-11-04.md). Preserve full launch scope and existing terms/financial commitments. New AI118 review source is not a full-feature deployment manifest; original hosted guard remains closed. Native117/fresh118/rollback/legacy/recovery evidence is distinct from canonical119 CI. Never promote fixture pairing/connectors/apps or manufacture legacy AI authority. Final exact-source receipts are retained outside the worktree; source branches remain unchanged.


## 4 November — independent human review application wiring

An isolated branch adds default-off internal owner review UI/API backed by exact customer/provider/policy grants, frozen request authority and immutable decision/withdrawal receipts. No authority is seeded. Native blocked-lock races, actual browser lost-ack read recovery and installed-schema restore are exercised separately from canonical119. See [operator review handoff](review-operations-2026-11-04.md) for exact scope, reproduction, custody/grant decisions and production migration gates. Full launch scope and existing customer commitments remain unchanged; no hosted or provider action. Final commit-specific acceptance is retained outside source.


## 5 November — review operations production composition

The entire reviewed five-commit operator branch is merged into an isolated composition, preserving both source checkouts. A new offline hash-bound117→genuineAI118→review119 cohort rejects fixture history and arbitrary extensions; original hosted guards/operators remain unchanged. Combined acceptance explicitly checks catalogue/data/ACL and both public-ledger rollback, fresh/upgrade equivalence, browser review/withdrawal and restored no-duplicate authority. See [composition handoff](production-operations-composition-2026-11-05.md); final exact-head results remain external evidence. Default-off, policy/hosted/full-launch gates and existing commitments remain preserved.


## 5 November — offline production GitHub HTTPS boundary

An isolated branch after bde07e3 implements a separate default-off fixed-origin/TLS/DNS-pinned executor with exact server binding/lease/approval checks, mandatory irreversible attempt-consumption port, bounded sanitized responses/rate evidence and no automatic retries. Fixture adapters, production503 routes and migration guards remain unchanged. See [blocker assessment and precise handoff](github-production-transport-2026-11-05.md). Production durable consumption/outbox/worker, broker/installation/custody and actual provider acceptance remain unimplemented or gated; pairing still requires genuine schema/admission and real CLI/tool/auth acceptance. Native tests use only owned loopback TLS and generated synthetic material; final source-specific receipts remain outside source. No provider calls, real credentials, hosted action, activation, deployment or spending.

## Isolated GitHub production outbox, 2026-11-05

Review the entire delta from transport `e1bcc90dd37566bbe7991b5adad3adab31fa4d92` on `codex/github-production-outbox-20261105`; do not cherry-pick only its final evidence/documentation commit. `docs/operations/github-production-outbox-2026-11-05.md` documents the SQL authority, irreversible consumption, receipt custody, writer-fence dependencies and exact remaining production gates. Keep the unnumbered payload out of hosted manifests until a separately reviewed composition exists. Both server execution flags remain default-off. Final exact-head acceptance and cleanup are in the external sibling acceptance-evidence handoff.

## Independent rollback fence, 2026-11-05

The isolated `codex/github-external-rollback-fence-20261105` delta starts at `413ac0b`. Review and integrate its entire delta. `docs/operations/github-external-rollback-fence-2026-11-05.md` explains stable-write witnesses, one-time external SEND, separate operator reconciliation and the actual older-snapshot proof. The independent SQL payload is not part of application backups or hosted manifests. Keep production default-off until independent durability/continuity, realm authorization, current authority reconciliation and verifiable worker quiescence/fenced egress are accepted; a finite settling timer is insufficient.

## Production GitHub composition integration, 2026-11-05

Use the entire `codex/production-github-integration-20261105` branch delta after bde07e3, including whole-branch merge01e8e52 and the pinned integration manifest. See `docs/operations/production-github-integration-2026-11-05.md`. No migration or activation is authorized. Keep canonical fixtures, genuine119/outbox application review, and the independently durable external-store domain separate. Source91bff50 component evidence is historical; final integration acceptance must name its own exact committed head and cleanup.

2026-11-05 — Isolated payment-repair branch based041d200 now requires payment_method_update.enabled=true before modern portal POST in LIVE/sandbox, retaining plan updatesOFF/cancellationON and all authority checks. Synthetic regressions confirm malformed/missing/false settings deny before POST and past-due paid proof staysDENY during authorised billing repair. Final234/234 focused checks, types/format/secret/diff pass; one stale positive fixture initially failed and was corrected. Added exact-file receipt and offline capacity design/projection: example16-workspace headroom2s,4s claim fails, independent read-allocation shortfall. No SQL/policy/schedule/credential/provider/hosted/financial changes or native fixture startup. Hosted configuration/card-repair and later capacity implementation/acceptance remain separate.

## Payment-repair production composition, 2026-11-05

Use the full `codex/production-payment-integration-20261105` branch after041d200, including merge24678ce, pinned payment-policy manifest and exact-head acceptance. See `docs/operations/production-payment-integration-2026-11-05.md`. No hosted setting or Stripe call is authorised. Cancel-only configurations now fail closed; real repair/cancellation configuration and actual capacity require separate acceptance. All existing GitHub ledger continuity/quiescence and full-feature release gates remain held.

2026-11-05 — Isolated d60a463-based refresh-session candidate reuses one verified connection per invocation while retaining separate transactions/current identity checks and unchanged authority/read/scheduler policy. Native20-transaction comparison reduces connections20→1; eight real PostgreSQL cases plus139 module/regression cases pass. Cleanup reserve inside55s and idle-error handling fixed during adversarial review. Native fixture1GZPSI stopped/released; receipts/source hashes retained. No TLS/hosted throughput guarantee or solved read-allocation claim; retained-socket capacity tradeoff documented. No schedule/provider/credential/financial changes, migration or activation. External integration source review remains separate.

2026-11-05 local refresh-session composition: reviewed 03c5c917 merged into isolated d60a463-based branch at a04422db8eba507cfb7516eff90bd8652dc25511; no runtime conflict changes, source/authority pins in production-refresh-integration-v1.json. Exact integrated-head acceptance pending; hosted/provider/capacity/slot/activation gates remain. See production-refresh-integration-2026-11-05.md and sibling acceptance-evidence.

## 5 November — paired execution admission follow-up

Review the full isolated `codex/paired-execution-admission` delta afterd60a463 and its [handoff](paired-execution-admission-2026-11-05.md). The helper has no default production ports and leaves503/404/native guards closed. Genuine authenticated RLS authority/reviews, independently durable consume/restore fencing, authenticated measurements, immutable contained launch and atomic publication are required before wiring. Synthetic port tests are not production admission or actual tool-isolation/provider acceptance. No other branch was merged; no migration is proposed by this slice.

## 5 November — paired authority store follow-up

The isolated paired branch now includes unnumbered app-authority and external-fence SQL proposals plus a storage-only injected adapter; see [handoff and remaining gates](paired-authority-store-2026-11-05.md). Preserve default-off production guards. App receipts alone do not prove external execution authority; paid/business policy composition, live device authority, contained launch, external launch verification, atomic publication and operational continuity remain unwired. Native tests must acquire the existing shared fixture lease and name exact source/cleanup; never clear another task's lock. No production migration, real credential/provider access, deployment or spend is authorized.

Paired-store checkpoint remains **not installation-ready**: independent source findings closed,42 focused checks and static boundaries pass, but native verifier refused the live `feature-integration-full-ci` lease before allocating resources. Wait for that owner to release the lock, then run `node scripts/verify-paired-admission-store.mjs` on the clean corrected checkpoint; do not clear its lock or weaken assertions. Process-inspection sandbox failure during earlier transport tests was escalated, two exact owned descendants reconciled/stopped, and the capability-enabled retry passed. No approval denial, pending owned database startup, hosted change or real-provider action occurred.

Paired-store fixture lease blocker resolved: owner release independently verified, then exact code8c2ca36692b0f09d071d416091c74362a52605d4 passed14/14 native scenarios in `/private/tmp/kxra-pas-aOvR35`. Read acceptance/acl/cleanup receipts in `.runtime/pas`; both owned clusters stopped cleanly, exact own lease released, shared lock absent afterward. Initial13acb8b seed-audit failure also cleaned fully; correction supplies only generated fixture admin audit context. Independent source/evidence review closed findings. Integrate the complete isolated branch delta only after review; the two SQL files remain unnumbered, uninstalled proposals, and app receipts remain storage-only. These results do not authorize production activation, credentials, provider calls or rollout.

## Paired setup/policy follow-up, 5 November

Review full `codex/paired-setup-policy` delta after a737c82; see [request-only setup handoff](paired-setup-policy-2026-11-05.md). The new proposal requires genuine AI118 plus paired authority SQL; no installation/activation is authorized. It creates only disabled agents and five-minute owner-scoped request records, never device credentials or persistent access. All live/UI/execution/approval/provider gates remain explicit. Use only the exact-source shared-lease verifier and owned cleanup receipts for native acceptance; never clear another task's lock.

Paired setup/policy final local acceptance: code3cc71600846d520c9fdbe3fea67e6eddbee6678d passes26 native +46 focused checks; see retained `/private/tmp/kxra-pas-M303Bw/.runtime/pas` receipts and `.runtime/paired-setup-manifest.json`. Complete isolated branch delta aftera737c82 is the integration unit. Both owned clusters stopped/status3/no PID files, exact own lease released and shared lease absent; independent read-only source/evidence review has no findings. The final handoff commit is docs-only. Keep all default-off guards: this slice supplies authenticated request preparation/current policy composition, not customer pairing credentials, runtime authority, subscription permission or hosted execution. Unnumbered SQL installation, real verified auth integration and all live gates require separate release/action review.

## Local paired setup UI, 5 November

Review complete isolated `codex/paired-setup-ui` delta after b2a9715; see [scope and verification](paired-setup-ui-2026-11-05.md). Local `/os/paired-setup` and `/api/paired-setup` require a strict owned synthetic fixture boundary and purpose-specific test cookie; production imports remain disabled. No fixture-to-Supabase relabel, live auth, pairing credential or activation exists. New selector SQL is an unnumbered proposal after accepted setup-policy SQL. Use exact-source shared-lease browser verifier and retain lease if any UI/cluster cleanup is uncertain. Main navigation and all live/device/execution/provider gates remain separate.

Paired setup UI final acceptance: use full isolated `codex/paired-setup-ui` delta afterb2a9715, native/build/test codee7c338ccda52dcc2745ae08313298af729164781 plus docs-only handoff.31 local browser/DB scenarios,51 focused regressions and static checks pass; production API503/pagepaused,24page budget max204021/204800. Read `/private/tmp/kxra-pas-5Ru3B0/.runtime/pas` receipts/screenshots and `.runtime/paired-setup-ui-manifest.json`. Cleanup confirmed for both clusters, fresh Chromium, owned Next group/port and separate build/server; no uncertain resource state or foreign lock removal. This remains standalone fixture UI/request preparation with explicit fixture provenance, not real auth, device credentials/activation, provider execution or deployment. Main navigation and release/live gates remain separately reviewed.

2026-11-05 local paired composition: complete300179a branch merged at 4766cbea2912a5c681e3a4da96b74cce892d818a onto d650a8d, retaining both documentation tails. Independent review exposed composed row/fence/FK inversion; narrow local correction and genuine119+GH+paired race/restore/browser proof added. Existing manifests unchanged, exact default-off fixture suffix reviewed. Combined exact-head acceptance pending; all live/hosted/provider/financial gates remain. See production-paired-integration-2026-11-05.md.


## 5 November — default-off production custom-app path

Closed the fixture-only HTTP/SQL and independent-review gaps on an isolated branch based exactly on integrated commit `835b757`. Added verified Supabase/signed-session, current live-paid tenant authority, immutable review/publication/record paths and hosted navigation. The unnumbered production payload/manifest are review-only; no canonical migration discovery or hosted target changed. The synthetic native lifecycle/revocation/restart/fresh-target recovery proof passes. All production builds, unchanged 204,800-byte OS budget, artifact and secret checks pass. Independent final review found no remaining concrete high/medium defects. Final canonical 1,400/1,400 tests, migrations/RLS/restart/restore and focused 9/9 tests pass; exact dedicated extension receipt and scope are in the [integration handoff](custom-apps-production-2026-11-05.md). Trusted original-session token-hook provisioning, cohort approval, feature activation and real hosted acceptance remain gates.



Production apps integration: see `production-apps-combined-2026-11-05.md` and `packages/release/production-apps-integration-v1.json`. Entire reviewed branch integrated locally; exact-head combined acceptance pending. No hosted change or activation.


## 5 November — original-session attestation implemented locally

On an isolated branch based exactly on `2b74d66`, implemented immutable provider-session capture and a private token hook that preserves the original account version through refresh. The existing verified server identity and paid/tenant checks now carry and validate the signed provider session ID. No old session backfill or hosted activation was supplied. Dedicated signed-synthetic SDK/HTTP/DB/revocation-race/restart/fresh-target proof passes; canonical 1,404/1,404 tests, migrations/RLS/restart/restore, all builds, unchanged bundle budget, lint/artifact/secrets pass. Independent final review found no remaining concrete high/medium defect and checked receipt hashes against source. [Implementation, exact evidence and live acceptance gates](custom-app-original-session-2026-11-05.md). Real Auth schema/role/transaction ordering, hook configuration, hosted browser acceptance and coordinated older-restore session invalidation remain gates.



Original-session combined local integration: see `production-session-combined-2026-11-05.md` and exact source manifest `packages/release/production-session-integration-v1.json`. Hook/configuration/activation remain off; current exact-head acceptance is tracked by the retained task evidence handoff.


## 7 November — local period-end cancellation guard

Modern LIVE/sandbox portal creation now rejects immediate, missing or malformed cancellation modes before POST, preserving the settled paid-period-end promise. The source correction passed 277 focused synthetic regressions, with a retained failing-before proof and independent diff review. No provider or hosted action occurred. See [handoff and remaining customer gates](cancellation-period-end-2026-11-07.md) and [source-bound receipt](evidence/cancellation-period-end-2026-11-07.json). Exact-composition aggregate and hosted acceptance remain required.

## 7 November application cohort handoff

Use the isolated production-release-cohort branch, not the historical dirty Desktop checkout. The new application125 artifact is verified locally and preserves existing canonical/history bytes; external fences remain separate databases. Do not use the unchanged hosted117 operator to apply it. Merge reviewed paired session fence/runtime and historical source transitions, then rerun exact combined acceptance. Full hosted signup/payment/AI/use remains unproven. Details: application-release-cohort-2026-11-07.md.


Cancellation composition follow-up: preserve historical payment/paired manifests byte for byte and accept only four exact reviewed source transitions through a test-only helper. Negative substitution tests and the 118-case payment/refresh/GitHub/portal subset pass. The paired test fallback is coordinated with the service worker; final combined aggregate acceptance remains pending.


## 7 November — paired setup original-session fence

Prepared an additive production SQL payload and owned native verification for stale provider-session denial. Existing request idempotency and authority stay intact; the narrow runtime helper and Auth writer use the paired transaction fence without reversing custom-app lock order. No canonical migration, historical profile, hosted target, payment or activation is changed. See [scope and verification](paired-setup-session-local-2026-11-07.md).


## 7 November — application126 incremental command

Use the new `scripts/production-application.mjs` only after its target/schema/Auth prerequisites and deployment authorization are independently established. The old hosted117 initializer is unchanged. Source-derived catalogues do not prove hosted Auth hook/session ordering or customer acceptance. See [operator interface and recovery](production-application-operator-2026-11-07.md).


## 7 November — prefix 82 upgrade handoff

The separate application 82 upgrade path is designed for the actual historical prefix. The old 117 initializer and reviewed 117–126 operator remain unchanged. Ledger RLS stays enabled, and the current service_role ledger grants deliberately block apply. See [interface, evidence requirements and recovery](production-application82-upgrade-2026-11-07.md). Hosted privilege remediation, backup/recovery, actual Auth/customer acceptance and zero-overage approval remain separate gates.


## 7 November — source-only publication guard candidate

Prepared a separate local candidate from `fa49a0f1173c3d1896bf9b796c6b2d9ef78bc399` with automatic Git deployments disabled at all three verified Vercel app roots. Application source, historical manifest/pins, SQL, workflows and deployment allow boundaries remain unchanged. Independent review and any remote publication remain separate gates; no first-push behavior was tested and no deployment, provider setting, activation or spending action occurred. See [source-only sequence and limitations](source-only-publication-2026-11-07.md).

## 8 November — GitHub identity observation handoff

The independent observer adds read-only provider identity verification code without changing routes, SQL, manifests or activation. Keep its `IDENTITY_OBSERVATION_ONLY` evidence separate from execution authority and token-scope/custody proof. Run the new exact-head loopback TLS verifier before integration acceptance. See [interfaces, limitations and remaining production work](github-installation-observer-2026-11-08.md). No real account, credential, provider call or deployment was used.

## 8 November — GitHub shared rate coordination

The new review-only rate SQL belongs in a separate durable failure/restore domain and seeds no activation. Use the explicit adapter and default-off wrapper only after canonical realm/workload/custody and recovery decisions are accepted. Observer quota classes remain separate unfinished wiring. See [interfaces, verification and restore limitations](github-rate-coordinator-2026-11-08.md). No real credential, provider, hosted, payment or deployment action occurred.

## 8 November — existing-token broker handoff

The new default-off broker can supply the existing executor/observer lease contract, but it relies on separately accepted issuer, current-authority-store and custody adapters. Hash consistency is not provider-origin proof. Keep the raw returned lease backend-only and retain all existing execution/rate/recovery gates. See [interfaces, tests and required real ownership decisions](github-existing-lease-broker-2026-11-08.md). Historical SQL/release/runtime bytes are unchanged.


## 8 November 2026 — local marketing enquiry-link correction

Isolated candidate based on `8eb644e8d992550727bdc7d772241f93f1e36305` corrects only the enquiry links on `/pricing`, `/brand-studio` and `/video-studio`: `/#contact` had no homepage target; all three now use the existing `/#request-access` enquiry form. The retired-tool text, pricing/terms, public snapshot, deployment guards and all feature flags are unchanged. The frozen combined release checkout was not modified.

The new browser regression first failed on the original pricing link (`/#contact` received instead of `/#request-access`). On final source, the isolated optimized marketing build passed. `node scripts/verify-marketing-csp.mjs` passed for 93 static routes / 795 script references; the existing marketing-only 140 KiB client-budget computation passed at 127259/143360 bytes. `node node_modules/@playwright/test/cli.js test -c playwright.marketing.config.ts --grep 'enquiry reaches the existing access form|AT-17 required public routes'` passed 8/8 on loopback with `KXRA_EXPECT_PRODUCTION_CSP=true`: desktop and iPhone 13 Chromium checks cover all required public routes, each corrected CTA, the actual form destination, unchanged retirement state and browser Back. Root `tsc --noEmit --incremental false`, changed-source formatting, publication hash/boundary guards and 11 HTML/timing tests passed. The build log and original failing browser trace remain under `.runtime/marketing-cta/` in this isolated worktree; the owned server was stopped.

This is local navigation/artifact verification, not full-platform or hosted acceptance. No form was submitted, no provider used, and no publication, account/configuration change, payment or deployment occurred. Current source still presents subscriptions as paused and the current workspace terms catalogue is empty. Those commercial/release gates must be reconciled separately before advertising an available subscription; the snapshot's deliberately disabled source marker is not a permission to toggle publication on. Actual live-domain, hosted enquiry delivery, private inbox handling and purchase journeys were not verified by this correction.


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

The separate branch from frozen `b78cedc` now sends verified CUSTOMER/CLIENT memberships to the real team workspace, replaces the OS duplicate brochure with gated workspace entry, and makes onboarding copy match the selected relationship without changing any of its nine submitted steps. No-writable-project states point to existing access/support paths rather than an empty required selector. Main marketing and all authority/payment/migration/directory activation boundaries are unchanged. The two pinned UI files use a narrow exact successor map; the original owner manifest is checked unconditionally before any transition acceptance. Offline verification passed 84 focused tests plus types/formatting and source-boundary checks. Do not treat this as runtime or release acceptance: run the prepared synthetic role/browser cases, existing owner/partner/onboarding cases, build/budgets and aggregate checks on the exact committed source. [Full scope and remaining limits](customer-first-use-2026-11-09.md).

## 9 November — first-use fixture cleanup successor

Do not reuse the `6ee60db` focused receipt as completed acceptance: native7/build/budgets passed, but desktop browser teardown attempted to delete a membership referenced by active context events. The isolated successor retains organisation/membership/audit history and revokes only the generated fixture membership with exact scope. New assertions cover inactive-context exclusion, original PARTNER continuity, repeated cleanup and database close. No application, SQL or source-pin changes; 87 offline tests and full lint pass. Review and rerun against the new full tracked tree before proceeding with aggregate acceptance. [Details](customer-first-use-2026-11-09.md#fixture-cleanup-successor-after-the-6ee60db-focused-run).

## 9 November — first-use legacy test expectations aligned

Preserve the failed `e0878ed` canonical receipt: two expectations still described the previous UI, and later legal/isolation assertions were not reached. The isolated successor updates only brand-studio and phase2 identity/legal browser tests plus appended notes. It proves current workspace and earlier-discussion destinations, then explicitly opens Projects before the unchanged customer visibility, forged-context, PARTNER return and exact legal checks. No global replacements, application edits or gate changes. Full lint and 87 offline tests pass. Reviewer clearance and a new full-tree-bound runtime run remain required; do not treat old receipts as successor acceptance. [Details](customer-first-use-2026-11-09.md#test-expectation-alignment-after-the-e0878ed-canonical-stop).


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


## 9 November — saved model-connection state candidate

Successor to `04c78f14` changes only `ModelConnections` presentation: persisted enabled/disabled settings no longer assert availability, and the page explains per-run authorization/configuration checks. It does not validate a key, test provider health, activate a provider or resolve unknown usage accounting. Existing data authority, controls, async form behavior and all historical manifests remain unchanged.

Passed: `tsx --test --test-concurrency=1 tests/provider-identity.test.ts` (8 tests, including 8 rendered state/provider combinations), `npm run typecheck`, changed-file Prettier and `git diff --check`. Prepared but unrun: `tests/e2e/team-workspace.spec.ts` / "workspace creation, agent conversation and run history persist", with saved-state/fixture/disclaimer assertions and a disconnect/enable round trip. Independent review and coordinated source-bound browser/native, build/budget and canonical gates remain required; no live provider, hosted mutation, charge or deployment was attempted.


## 9 November — bounded customer AI review lookup

Isolated from `9d60e69`, the customer AI connection setup GET now has a 15-second total deadline covering response headers and JSON consumption. A stalled read aborts its transport and returns the existing fail-closed unavailable state, restoring review lookup controls without showing the key form. Cancellation still suppresses stale component updates; a late response cannot replace a settled timeout or subsequent retry. Envelope/status validation, no-store, reference encoding and server authority remain unchanged. POST submission is deliberately unchanged and is not covered by the new deadline. No SQL, billing, provider execution, credentials, marketing, activation or deployment changed.

Nine synthetic recovery tests and eight existing provider-presentation tests pass. Root TypeScript passes. The isolated headless mocked component harness passes its nine case groups, including timeout/retry and stability after an aborted read (late-settlement exclusion is covered by the helper unit test, not proved by the browser route), with confirmed browser/server shutdown and exact fixture-lease release. It uses no database or provider and does not establish live acceptance. Independent source review found no actionable bugs in the application/helper/unit-test change. Full build/budgets, native database/HTTP acceptance and canonical aggregate acceptance remain separate and have not been run for this candidate.

Final aggregate lint/offline-boundary rerun was started but stalled in TypeScript after the earlier successful standalone typecheck. Git subsequently reported its shared worktree metadata missing; no repair or commit was attempted. The local source remains an uncommitted candidate, not a published or accepted release.

## 14 November — launch-branch CI sandbox and alert triage

The verify workflow restores the Chromium user namespace on the Ubuntu 24.04 runner and does not turn the sandbox off. Editable check-then-read sinks now use a no-follow descriptor read. Frozen composition files were left byte-for-byte, with their CodeQL disposition recorded for the pull request. Admin subscription metrics are labelled as the legacy mirror, and the user search filters account state before the row limit. Cross-tenant admin visibility still needs a reviewed migration, which this locked set does not include. The mobile catalogue link stays mounted until the route changes, so the click can navigate. Next 16.4.6 is the reviewed OS and marketing version. The lockfile change is a named successor of the historical pin. The paired setup fixture opens its database file with O_NOFOLLOW under the extended hosted setup transition list. apps/os and apps/marketing allow Git deployments again for the staging projects. Interrupted enquiry history reloads a scrubbed document, and the mobile room message assertion waits until the save status and the message are both present. Owner navigation opens a visible disclosure summary before the mobile menu button, so a desktop-hidden toggle cannot consume the test timeout. The marketing menu closes only after a real route change, and the narrow mobile catalogue test repeats the menu click until the panel is open. Marketing and OS page budgets are 164 KiB and 202 KiB after the Next 16.4.6 webpack runtime. The mobile owner menu is opened only after its toggle is enabled. The open state renames that button, so the test waits for the destination link instead of the old name. The schedule catalogue test waits for the earlier-page button, and the pilot preview assertion waits for its request. The deployment allowlist includes scripts/application-next.mjs, which the OS and marketing build wrappers import and which no other excluded script needs. @kxra/marketing depends on parse5 8.0.1, the only root package its build scripts import. The marketing hash scan uses the same dist directory as Next, and a Vercel build that emits no static HTML keeps the collect-mode output. Founding checkout lists only the monthly and annual prices from KXRA_STRIPE_MONTHLY_PRICE_ID and KXRA_STRIPE_ANNUAL_PRICE_ID when billing is enabled. The list matches those IDs on plan_versions.provider_price_reference, which a customer organisation admin can read. Production billing stays off. Signup enablement is a staging data change, not a new migration.

## 26 November — founding billing return and customer details

The connected-billing confirmation is shown only after a reload to `?billing=connected`. Business Tools reads the organisation subscription: an active row shows the founding plan through its current period end and only Manage billing. The checkout return says confirmed when Stripe has already written that active row, and pending otherwise. Buying stays closed until the approved customer terms are a mandatory requirement and have been accepted, and the business name, address and country are stored. Apply `scripts/staging-founding-customer-gate.sql` on staging after the legal documents; do not apply it to production. The founding Brand Studio feature rows were not changed. Public pricing still links Request this plan to the existing access form.

## 26 November — production-capable founding checkout

Live keys and live Stripe events are gated to production billing. Staging and preview stay on test keys. The production migrator applies the 126-file application cohort and then the additive founding price-mode migration, skipping the two supabase fixture files that reuse numbers 0118 and 0119. Production seed SQL is present and was not executed. The Brand Studio entitlement remap is a proposal only. The email worker remains on Next 15, now 15.5.29, with PostCSS 8.5.28.

## 2 December — workspace entitlement contract, not yet applied to a database

The paragraph above is the earlier proposal. The current founding-plan contract in the scripts is workspace access, rooms, agents and files, with null limits and a null tool version. That contract is not in the database. Applying the staging founding plan over the existing Brand Studio rows fails with `FOUNDING_PLAN_TAKEOVER_REJECTED`. Before that apply, run the reviewed one-off `scripts/staging-founding-workspace-entitlements.sql` on staging only. It was not run from this change, and it must not be run against production. Terms version 2 is draft text pending owner approval in `scripts/production-founding-legal-v2.sql`. Do not apply it. Keep using `scripts/production-founding-legal.sql` for the approved pack. Leave the `brand-studio` tool row, the `brand_*` tables and the workspace pilots £49 rows in migrations 0090 and 0091 for a later additive migration.

## 3 December — owner-approved terms version 2

The draft sentence above is historical. Terms version 2 is approved. Public `/terms` and `/legal/terms` serve that pack. Apply `scripts/production-founding-legal-v2.sql` only as the recorded approved install; it was not run from this change. The customer gate now selects document `c0470000-0000-4000-8000-000000000011` version 2, and the installer includes the active founding acceptance requirement the gate reads. `/cookies` redirects to `/legal/cookies`. The repository privacy acceptance wording says version 2. No database was changed.
