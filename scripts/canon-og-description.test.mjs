import assert from "node:assert/strict";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { injectGrokPwaHead, snapshotOgIdentity } from "./grok-pwa-shared.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

test("Canon share metadata includes the configured description", () => {
  const { site } = snapshotOgIdentity(root);
  const out = injectGrokPwaHead(
    '<html><head><meta property="og:description" content="Old"></head></html>',
    { cwd: root, site },
  );

  assert.match(
    out,
    /property="og:description" content="Explore the 81-book Ethiopian Orthodox Bible canon and read available public-domain English texts free online\."/,
  );
  assert.doesNotMatch(out, /content="Old"/);
  assert.equal(out.split('property="og:description"').length - 1, 1);
});
