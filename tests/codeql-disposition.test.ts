import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { FakeAuthProvider } from "../packages/authz/fake-provider";

test("token-digest evidence: actual passwords use independently salted scrypt; random tokens stay hashed, rotate, expire and consume once", async () => {
  const directory = await fs.mkdtemp(
    path.join(os.tmpdir(), "kxra-token-evidence-"),
  );
  const filename = path.join(directory, "synthetic-auth.json");
  try {
    const provider = new FakeAuthProvider(filename);
    const email = "token-evidence@fixture.invalid";
    const password = "SyntheticOnlyPassword481";
    const nextPassword = "SyntheticOnlyPassword592";
    const created = await provider.registerInvited(email, password);
    const second = await provider.registerInvited(
      "second@fixture.invalid",
      password,
    );
    const verification = created.verification!;
    assert.equal(Buffer.from(verification.token, "base64url").length, 32);
    assert.match(verification.token, /^[A-Za-z0-9_-]{43}$/);
    assert.notEqual(verification.token, second.verification!.token);
    const stored = JSON.parse(await fs.readFile(filename, "utf8"));
    const user = stored.users[email];
    assert.match(user.passwordSalt, /^[a-f0-9]{32}$/);
    assert.equal(
      user.passwordHash,
      crypto.scryptSync(password, user.passwordSalt, 64).toString("hex"),
    );
    assert.notEqual(
      user.passwordHash,
      // codeql[js/insufficient-password-hash]
      crypto.createHash("sha256").update(password).digest("hex"),
    );
    assert.notEqual(
      user.passwordSalt,
      stored.users["second@fixture.invalid"].passwordSalt,
    );
    assert.notEqual(
      user.passwordHash,
      stored.users["second@fixture.invalid"].passwordHash,
    );
    assert.equal(
      user.verificationDigest,
      // codeql[js/insufficient-password-hash]
      crypto.createHash("sha256").update(verification.token).digest("hex"),
    );
    assert.equal(JSON.stringify(stored).includes(verification.token), false);
    assert.equal(JSON.stringify(stored).includes(password), false);
    await provider.verifyEmail(verification.token);
    await assert.rejects(
      provider.verifyEmail(verification.token),
      /VERIFICATION_UNAVAILABLE/,
    );

    const oldReset = (await provider.requestPasswordReset(email))!;
    const reset = (await provider.requestPasswordReset(email))!;
    assert.equal(Buffer.from(reset.token, "base64url").length, 32);
    assert.notEqual(reset.token, oldReset.token);
    await assert.rejects(
      provider.resetPassword(oldReset.token, nextPassword),
      /RESET_UNAVAILABLE/,
    );
    const resetState = JSON.parse(await fs.readFile(filename, "utf8"));
    assert.equal(
      resetState.users[email].resetDigest,
      // codeql[js/insufficient-password-hash]
      crypto.createHash("sha256").update(reset.token).digest("hex"),
    );
    assert.equal(JSON.stringify(resetState).includes(reset.token), false);
    const outcomes = await Promise.allSettled([
      provider.resetPassword(reset.token, nextPassword),
      provider.resetPassword(reset.token, nextPassword),
    ]);
    assert.equal(
      outcomes.filter((outcome) => outcome.status === "fulfilled").length,
      1,
    );
    assert.equal(
      outcomes.filter((outcome) => outcome.status === "rejected").length,
      1,
    );
    await assert.rejects(
      provider.signIn(email, password),
      /SIGN_IN_UNAVAILABLE/,
    );
    assert.equal(
      (await provider.signIn(email, nextPassword)).providerSessionVersion,
      created.identity.providerSessionVersion + 1,
    );
    const expired = (await provider.requestPasswordReset(email))!;
    const expiredState = JSON.parse(await fs.readFile(filename, "utf8"));
    expiredState.users[email].resetExpiresAt = new Date(
      Date.now() - 1000,
    ).toISOString();
    await fs.writeFile(filename, JSON.stringify(expiredState));
    await assert.rejects(
      provider.resetPassword(expired.token, password),
      /RESET_UNAVAILABLE/,
    );
    await provider.signIn(email, nextPassword);
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
});
