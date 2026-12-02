import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  openPrivateFile,
  privateDirectory,
  writePrivateOutput,
} from "../scripts/private-operator-files.mjs";
import { readPublicationFile } from "../scripts/publication-file.mjs";

function workspace() {
  const directory = fs.mkdtempSync(
    path.join(fs.realpathSync(os.tmpdir()), "kxra-tool-security-"),
  );
  return {
    directory,
    cleanup: () => fs.rmSync(directory, { recursive: true, force: true }),
  };
}

test("private ledger creation is exclusive and resumed writes truncate through the retained descriptor", () => {
  const { directory, cleanup } = workspace();
  try {
    const filename = path.join(directory, "ledger.json");
    const file = openPrivateFile(filename, true);
    try {
      file.write("a longer synthetic record");
      assert.throws(() => openPrivateFile(filename, true), { code: "EEXIST" });
      file.write("short");
      assert.equal(file.read(), "short");
      assert.equal(fs.statSync(filename).mode & 0o777, 0o600);
    } finally {
      file.close();
    }
    const resumed = openPrivateFile(filename);
    try {
      assert.equal(resumed.created, false);
      assert.equal(resumed.read(), "short");
    } finally {
      resumed.close();
    }
  } finally {
    cleanup();
  }
});

test("replacing a ledger pathname during provider polling cannot overwrite its symlink target", () => {
  const { directory, cleanup } = workspace();
  try {
    const filename = path.join(directory, "ledger.json");
    const target = path.join(directory, "unrelated.txt");
    fs.writeFileSync(target, "preserve", { mode: 0o600 });
    const file = openPrivateFile(filename, true);
    try {
      fs.renameSync(filename, filename + ".original");
      fs.symlinkSync(target, filename);
      file.write("updated ledger");
      assert.equal(fs.readFileSync(target, "utf8"), "preserve");
      assert.equal(
        fs.readFileSync(filename + ".original", "utf8"),
        "updated ledger",
      );
      assert.throws(() => openPrivateFile(filename));
      assert.throws(() =>
        writePrivateOutput(filename, Buffer.from("replacement")),
      );
    } finally {
      file.close();
    }
  } finally {
    cleanup();
  }
});

test("operator files reject public modes, hardlinks and symlink directories", () => {
  const { directory, cleanup } = workspace();
  try {
    const filename = path.join(directory, "record");
    fs.writeFileSync(filename, "synthetic", { mode: 0o644 });
    assert.throws(() => openPrivateFile(filename), /PRIVATE_FILE_REQUIRED/);
    fs.chmodSync(filename, 0o600);
    fs.linkSync(filename, filename + ".link");
    assert.throws(() => openPrivateFile(filename), /PRIVATE_FILE_REQUIRED/);
    fs.symlinkSync(directory, path.join(directory, "linked-directory"));
    assert.throws(
      () => privateDirectory(path.join(directory, "linked-directory")),
      /PRIVATE_DIRECTORY_REQUIRED/,
    );
    const publicDirectory = path.join(directory, "public");
    fs.mkdirSync(publicDirectory, { mode: 0o755 });
    assert.throws(
      () => privateDirectory(publicDirectory),
      /PRIVATE_DIRECTORY_REQUIRED/,
    );
    const writableParent = path.join(directory, "writable-parent");
    fs.mkdirSync(writableParent, { mode: 0o700 });
    fs.chmodSync(writableParent, 0o777);
    assert.throws(
      () => privateDirectory(path.join(writableParent, "child")),
      /PRIVATE_DIRECTORY_REQUIRED/,
    );
  } finally {
    cleanup();
  }
});

test("publication scanner reads regular files, tolerates tracked deletions and rejects symlink escapes", () => {
  const { directory, cleanup } = workspace();
  try {
    fs.writeFileSync(path.join(directory, "source"), "synthetic source");
    assert.equal(
      readPublicationFile(directory, "source")?.toString(),
      "synthetic source",
    );
    assert.equal(readPublicationFile(directory, "deleted"), null);
    assert.equal(
      readPublicationFile(directory, "deleted-directory/deleted"),
      null,
    );
    fs.symlinkSync(
      path.join(directory, "source"),
      path.join(directory, "link"),
    );
    assert.throws(() => readPublicationFile(directory, "link"));
    fs.symlinkSync(directory, path.join(directory, "ancestor"));
    assert.throws(
      () => readPublicationFile(directory, "ancestor/source"),
      /PUBLICATION_SYMLINK_REJECTED/,
    );
    assert.throws(
      () => readPublicationFile(directory, "../outside"),
      /PUBLICATION_PATH_REJECTED/,
    );
    fs.chmodSync(path.join(directory, "source"), 0o666);
    assert.throws(
      () => readPublicationFile(directory, "source"),
      /PUBLICATION_WORKSPACE_CUSTODY_REQUIRED/,
    );
  } finally {
    cleanup();
  }
});
