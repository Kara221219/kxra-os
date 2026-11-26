# Production migration set

26 November 2026. This records which migration list production applies. It does not authorize applying it.

`supabase/migrations` is the local and staging discovery set. Files `0001` through `0117` are the hosted review baseline. `0118_fixture_paired_agents.sql` and `0119_paired_transport_confinement.sql` are fixture migrations. `hostedMigrationManifest` refuses to apply them, so `production-migrations.mjs` cannot take its list from a raw read of that directory.

`database/releases/application-v1/migrations` is the application cohort. Its first 117 files are the same bytes as the hosted baseline. From `0118` onward the names differ: AI connection admission, review operations, GitHub outbox, paired setup, and custom apps, sourced from `database/production`. Those are the product migrations.

Production applies that cohort, in order, and then the additive `database/production/founding-price-environment-v1.sql` as `0127_founding_price_environment.sql`. The fixture pair is not in the set. The hosted baseline's protected-table and function counts remain the minimum checked after apply; the later product migrations may add objects.

The founding price migration adds `plan_versions.price_environment` and teaches checkout, hosted sessions, and billing customers to use `LIVE` only when the application sets `request.kxra.billing_mode` to `live` for that transaction. Staging keeps the previous function, which selects `TEST`.
