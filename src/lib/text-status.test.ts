import assert from "node:assert/strict";
import { test } from "node:test";
import { SWAGG_HOME_URL, shelfTextStatus } from "./text-status.ts";

test("the Canon returns to the official SWAGG home, not GitHub Pages", () => {
  assert.equal(SWAGG_HOME_URL, "https://www.swaggconsulting.com");
  assert.doesNotMatch(SWAGG_HOME_URL, /github\.io/i);
  assert.doesNotMatch(SWAGG_HOME_URL, /os\.swaggconsulting\.com/i);
});

test("public-domain text on the shelf is LIVE", () => {
  assert.equal(shelfTextStatus(), "LIVE");
  assert.equal(shelfTextStatus(null), "LIVE");
  assert.equal(shelfTextStatus("King James Version, 1769, with the Apocrypha. Public domain."), "LIVE");
});

test("related stand-in text is SAMPLE", () => {
  assert.equal(
    shelfTextStatus("This is related material, not a separate Ge'ez text."),
    "SAMPLE",
  );
  assert.equal(
    shelfTextStatus("This is related material, not a separate Ge’ez text."),
    "SAMPLE",
  );
});
