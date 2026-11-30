import { readFileSync } from "node:fs";
import { defineConfig, type DefaultTheme } from "vitepress";

const GITHUB = "https://github.com/annoto-app/annoto";
const DESCRIPTION =
  "Today's meetings and tasks, what you left open, who is waiting on you and what was decided in your calls, kept in order for you. Local-first and open source.";

const toLink = (href: string) =>
  /^https?:/.test(href) ? href : "/docs/" + href.replace(/\.md(?=#|$)/, "").replace(/(^|\/)index$/, "$1");

// The sidebar is the sections and links of docs/README.md (synced as index.md),
// so the index on GitHub and the sidebar here are one list.
function sidebarFromIndex(): DefaultTheme.SidebarItem[] {
  const md = readFileSync(new URL("../site/docs/index.md", import.meta.url), "utf8");
  const groups: DefaultTheme.SidebarItem[] = [];
  for (const line of md.split("\n")) {
    const heading = line.match(/^##\s+(.+)/);
    if (heading) {
      groups.push({ text: heading[1].trim(), items: [] });
      continue;
    }
    const link = line.match(/^\s*-\s+\[([^\]]+)\]\(([^)]+)\)/);
    if (link && groups.length) groups.at(-1)!.items!.push({ text: link[1], link: toLink(link[2]) });
  }
  return [{ text: "Introduction", items: [{ text: "Overview", link: "/docs/" }] }, ...groups];
}

export default defineConfig({
  srcDir: "site",
  lang: "en-US",
  title: "Annoto",
  titleTemplate: ":title · Annoto",
  description: DESCRIPTION,
  cleanUrls: true,
  head: [
    ["link", { rel: "icon", href: "/logo.svg", type: "image/svg+xml" }],
    ["meta", { property: "og:title", content: "Annoto: an app that keeps up with your day" }],
    ["meta", { property: "og:description", content: DESCRIPTION }],
    ["meta", { property: "og:type", content: "website" }],
  ],
  themeConfig: {
    logo: "/logo.svg",
    nav: [
      { text: "Docs", link: "/docs/", activeMatch: "^/docs/" },
      { text: "Download", link: "/#download" },
    ],
    socialLinks: [{ icon: "github", link: GITHUB }],
    sidebar: { "/docs/": sidebarFromIndex() },
    search: { provider: "local" },
    outline: { level: [2, 3] },
    editLink: {
      // Pages come from the app repo; index.md was README.md there. VitePress ships this
      // function to the browser as text, so it cannot use constants from this file.
      pattern: ({ filePath }) =>
        `https://github.com/annoto-app/annoto/edit/main/${filePath.replace(/(^|\/)index\.md$/, "$1README.md")}`,
      text: "Edit this page on GitHub",
    },
  },
});
