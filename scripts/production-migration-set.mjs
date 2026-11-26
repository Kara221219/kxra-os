// Production applies the application cohort, not the supabase fixture pair.
// supabase/migrations 0118 and 0119 are local fixtures. The same numbers in
// database/releases/application-v1 are the product migrations from
// database/production. 0127 is the additive founding price mode.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { applicationReleaseCohort } from "./application-release-cohort.mjs";

export const foundingPriceEnvironmentMigration =
  "0127_founding_price_environment.sql";
const foundingSource = "database/production/founding-price-environment-v1.sql";
const fixtureNames = new Set([
  "0118_fixture_paired_agents.sql",
  "0119_paired_transport_confinement.sql",
]);

function sqlBody(bytes) {
  return bytes
    .toString("utf8")
    .replace(/^([\s\S]*?)\bbegin;\s*/i, "$1")
    .replace(/commit;\s*$/i, "");
}

export function productionMigrationManifest(root) {
  const cohort = applicationReleaseCohort(root);
  const bytes = fs.readFileSync(path.join(root, foundingSource));
  const manifest = [
    ...cohort.migrations.map(({ name, sha256, sql }) => ({
      name,
      sha256,
      sql,
    })),
    {
      name: foundingPriceEnvironmentMigration,
      sha256: crypto.createHash("sha256").update(bytes).digest("hex"),
      sql: sqlBody(bytes),
      source: foundingSource,
    },
  ];
  if (manifest.some((item) => fixtureNames.has(item.name)))
    throw Error("PRODUCTION_MIGRATION_FIXTURE_INCLUDED");
  if (manifest.length !== 127)
    throw Error(`PRODUCTION_MIGRATION_COUNT:${manifest.length}`);
  if (manifest[117]?.name !== "0118_ai_connection_admission.sql")
    throw Error("PRODUCTION_MIGRATION_APPLICATION_ORDER");
  if (manifest.at(-1)?.name !== foundingPriceEnvironmentMigration)
    throw Error("PRODUCTION_MIGRATION_PRICE_MODE_MISSING");
  return manifest;
}
