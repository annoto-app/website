// The newest release's installer for each system, so a Download button fetches the exact file.
// Matches what the app's release.yml publishes: one universal .dmg, the NSIS setup .exe and the
// AppImage (the Linux build that updates itself). The other formats stay on the release page.
const INSTALLER = {
  macos: (name) => name.endsWith(".dmg"),
  windows: (name) => name.endsWith("-setup.exe"),
  linux: (name) => name.endsWith(".AppImage"),
};

/** { version, macos?, windows?, linux? } from a GitHub release: a system with no installer is left out. */
export function installerLinks(release) {
  const assets = release?.assets ?? [];
  const links = Object.entries(INSTALLER)
    .map(([os, isInstaller]) => [os, assets.find((asset) => isInstaller(asset.name))?.browser_download_url])
    .filter(([, url]) => url);
  return { version: release?.tag_name ?? null, ...Object.fromEntries(links) };
}
