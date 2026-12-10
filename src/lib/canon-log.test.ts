import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as canonLog from "./canon-log.ts";
import { noteCanonRead, recentCanonReads } from "./canon-log.ts";

const source = readFileSync(new URL("./canon-log.ts", import.meta.url), "utf8");

test("the module exports only the two no-op functions and no on/off switch", () => {
  const values = Object.keys(canonLog).sort();
  assert.deepEqual(values, ["noteCanonRead", "recentCanonReads"]);
});

test("noteCanonRead and recentCanonReads make no network request", async () => {
  const realFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = (async () => {
    calls += 1;
    throw new Error("network must not be used");
  }) as typeof fetch;
  try {
    assert.equal(await noteCanonRead(1, 0, 1), undefined);
    assert.deepEqual(await recentCanonReads(), []);
    // Extra arguments (an old-style "enabled" flag) cannot turn anything on.
    // @ts-expect-error -- deliberately passing an argument the API does not accept
    assert.deepEqual(await recentCanonReads(true), []);
    // @ts-expect-error -- deliberately passing an argument the API does not accept
    assert.equal(await noteCanonRead(1, 0, 1, true), undefined);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.equal(calls, 0);
});

test("the source has no transport, endpoint, database address or key", () => {
  for (const banned of [/fetch\s*\(/, /XMLHttpRequest/, /sendBeacon/, /WebSocket/, /supabase/i, /canon_reads/, /\/rest\/v1/, /sb_publishable/, /apikey/i, /Bearer/, /ENABLED/]) {
    assert.doesNotMatch(source, banned, `canon-log.ts must not contain ${banned}`);
  }
});
