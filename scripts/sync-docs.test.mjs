// node --test scripts/
import assert from "node:assert/strict";
import { test } from "node:test";
import { rewriteHref } from "./sync-docs.mjs";

const BLOB = "https://github.com/annoto-app/annoto/blob/main";

test("keeps links inside docs, README becomes index", () => {
  assert.equal(rewriteHref("launcher.md", ""), "launcher.md");
  assert.equal(rewriteHref("recording.md#dictation", ""), "recording.md#dictation");
  assert.equal(rewriteHref("self-hosting/README.md", ""), "self-hosting/index.md");
  assert.equal(rewriteHref("README.md", "self-hosting"), "index.md");
  assert.equal(rewriteHref("../sync.md", "self-hosting"), "../sync.md");
});

test("links that leave docs/ point at GitHub", () => {
  assert.equal(rewriteHref("../CONTRIBUTING.md", ""), `${BLOB}/CONTRIBUTING.md`);
  assert.equal(rewriteHref("../../deploy/compose.yml#L3", "self-hosting"), `${BLOB}/deploy/compose.yml#L3`);
});

test("leaves absolute, external and anchor links alone", () => {
  for (const href of ["https://example.com/x.md", "mailto:a@example.com", "#top", "/docs/"]) {
    assert.equal(rewriteHref(href, ""), href);
  }
});
