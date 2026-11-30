// node --test scripts/
import assert from "node:assert/strict";
import { test } from "node:test";
import { installerLinks } from "../.vitepress/theme/release-links.js";

const DL = "https://github.com/annoto-app/annoto/releases/download/v0.2.0";
const asset = (name) => ({ name, browser_download_url: `${DL}/${name}` });

test("picks the .dmg, the setup .exe and the AppImage, never their signatures", () => {
  const release = {
    tag_name: "v0.2.0",
    assets: [
      "Annoto_universal.app.tar.gz", "Annoto_universal.app.tar.gz.sig", "Annoto_0.2.0_universal.dmg",
      "Annoto_0.2.0_x64-setup.exe.sig", "Annoto_0.2.0_x64-setup.exe", "Annoto_0.2.0_x64_en-US.msi",
      "Annoto_0.2.0_amd64.AppImage.sig", "Annoto_0.2.0_amd64.AppImage", "Annoto_0.2.0_amd64.deb",
      "Annoto-0.2.0-1.x86_64.rpm", "latest.json", "compose.yml",
    ].map(asset),
  };
  assert.deepEqual(installerLinks(release), {
    version: "v0.2.0",
    macos: `${DL}/Annoto_0.2.0_universal.dmg`,
    windows: `${DL}/Annoto_0.2.0_x64-setup.exe`,
    linux: `${DL}/Annoto_0.2.0_amd64.AppImage`,
  });
});

test("a system whose installer is not attached yet keeps the release page link", () => {
  const links = installerLinks({ tag_name: "v0.2.0", assets: [asset("Annoto_0.2.0_x64-setup.exe")] });
  assert.deepEqual(links, { version: "v0.2.0", windows: `${DL}/Annoto_0.2.0_x64-setup.exe` });
});

test("no release, no links", () => {
  assert.deepEqual(installerLinks(undefined), { version: null });
});
