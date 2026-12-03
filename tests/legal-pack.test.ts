import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import test from "node:test";
import pack from "../apps/marketing/content/legal-draft-v1.json";
import termsPack from "../apps/marketing/content/legal-draft-v2.json";

test("customer document draft is complete, business-only and fail-closed", () => {
  assert.equal(pack.status, "OWNER_REVIEW_REQUIRED");
  assert.equal(pack.version, 1);
  assert.equal(pack.entity.legalName, "KXRA GROUP LTD");
  assert.equal(pack.entity.companyNumber, "17435511");
  assert.match(pack.entity.registeredOffice, /66 Paul Street/);
  assert.deepEqual(
    pack.documents.map((document) => document.documentType).sort(),
    ["COOKIE", "CUSTOM_PROJECT", "DATA_PROCESSING", "PRIVACY", "TERMS"],
  );
  for (const document of pack.documents) {
    assert.ok(document.sections.length >= 5, document.documentType);
    assert.ok(document.sections.every((section) => section.paragraphs.length));
  }
  const terms = pack.documents.find(
    (document) => document.documentType === "TERMS",
  );
  const termsText = JSON.stringify(terms);
  assert.match(termsText, /business purposes/i);
  assert.match(termsText, /£29 per organisation per month/);
  assert.match(termsText, /seven-calendar-day grace period/);
  assert.match(termsText, /non-refundable/);
  assert.equal(pack.commercialPolicy.failedPaymentGraceDays, 7);
  assert.equal(pack.commercialPolicy.readOnlyRecoveryDays, 30);
  assert.equal(pack.commercialPolicy.customerDataDeletionDays, 90);
  assert.equal(pack.commercialPolicy.backupExpiryDays, 35);
});

test("approved terms version 2 matches the live document hash", () => {
  assert.equal(termsPack.status, "APPROVED");
  assert.equal(termsPack.version, 2);
  assert.equal(termsPack.approvedOn, "2026-12-02");
  const terms = termsPack.documents.find(
    (document) => document.slug === "terms",
  );
  assert.equal(
    crypto.createHash("sha256").update(JSON.stringify(terms)).digest("hex"),
    "d540c14787dafb941fd49fdff44ed36cf15f47ad637e96488f49d954e9c1148c",
  );
  const text = JSON.stringify(terms);
  assert.match(text, /KXRA group workspace/);
  assert.equal(text.includes("Brand Studio"), false);
  const installer = fs.readFileSync(
    "scripts/production-founding-legal-v2.sql",
    "utf8",
  );
  const wording =
    "I confirm that I am acting for a business customer and accept the KXRA Business Subscription Terms version 2.";
  assert.match(installer, /c0471000-0000-4000-8000-000000000011/);
  assert.match(installer, /'ACTIVE'/);
  assert.equal(installer.includes(wording), true);
  assert.equal(
    installer.includes(
      crypto.createHash("sha256").update(wording).digest("hex"),
    ),
    true,
  );
});
