import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { deliverEntry } from "./main.ts";

const here = dirname(fileURLToPath(import.meta.url));

test("deliverEntry copies entry.jpg to entry.png in a temp dir", () => {
  const out = mkdtempSync(join(tmpdir(), "dog-sofa-test-"));
  try {
    const nested = join(out, "deep", "output");
    const written = deliverEntry(here, nested);
    assert.equal(written, join(nested, "entry.png"));
    assert.ok(existsSync(written), "entry.png should exist");
    const source = readFileSync(join(here, "entry.jpg"));
    const delivered = readFileSync(written);
    assert.equal(delivered.length, source.length);
    assert.ok(delivered.equals(source), "bytes should match the source");
    // JPEG magic bytes survive the copy.
    assert.equal(delivered[0], 0xff);
    assert.equal(delivered[1], 0xd8);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});

test("deliverEntry throws when entry.jpg is missing", () => {
  const empty = mkdtempSync(join(tmpdir(), "dog-sofa-empty-"));
  try {
    assert.throws(() => deliverEntry(empty, join(empty, "out")), /not found/);
  } finally {
    rmSync(empty, { recursive: true, force: true });
  }
});
