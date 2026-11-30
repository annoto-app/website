// Copy Annoto's docs/ into site/docs/, so the site and GitHub show the same pages.
//
//   ANNOTO_REPO  path to an annoto checkout (default: ../annoto)
//   ANNOTO_REF   read docs/ from this git ref instead of the working tree (e.g. a branch)
//
// On the way in: README.md becomes index.md (the site's folder index), links to README.md
// follow, and links that leave docs/ (../CONTRIBUTING.md) point at the file on GitHub.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, posix, relative, resolve, sep } from "node:path";

const REPO = resolve(process.env.ANNOTO_REPO || "../annoto");
const REF = process.env.ANNOTO_REF;
const OUT = resolve("site/docs");
const GITHUB_BLOB = "https://github.com/annoto-app/annoto/blob/main";
const INTERNAL = ["superpowers"]; // design notes in the app repo, not user docs

function fetchDocs() {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  if (REF) {
    const tar = execFileSync("git", ["-C", REPO, "archive", REF, "docs"]);
    execFileSync("tar", ["-x", "--strip-components=1", "-C", OUT], { input: tar });
  } else {
    if (!existsSync(join(REPO, "docs"))) {
      throw new Error(`No docs/ folder in ${REPO}. Set ANNOTO_REPO to an annoto checkout.`);
    }
    cpSync(join(REPO, "docs"), OUT, { recursive: true });
  }
  for (const dir of INTERNAL) rmSync(join(OUT, dir), { recursive: true, force: true });
}

const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? walk(path) : [path];
});

// Rewrite one markdown link target, as seen from `folder` (a path inside docs/, posix style).
export function rewriteHref(href, folder) {
  if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(href)) return href;
  const [path, hash = ""] = href.split(/(?=#)/);
  const target = posix.normalize(posix.join("docs", folder, path));
  if (!target.startsWith("docs/")) return `${GITHUB_BLOB}/${target}${hash}`;
  return path.replace(/(^|\/)README\.md$/i, "$1index.md") + hash;
}

function rewriteFile(file) {
  const folder = relative(OUT, dirname(file)).split(sep).join("/");
  const text = readFileSync(file, "utf8");
  const next = text.replace(/\]\(([^)\s]+)\)/g, (_, href) => `](${rewriteHref(href, folder)})`);
  writeFileSync(file, next);
}

function main() {
  fetchDocs();
  const markdown = walk(OUT).filter((f) => f.endsWith(".md"));
  markdown.forEach(rewriteFile);
  for (const file of markdown.filter((f) => /(^|[\\/])README\.md$/i.test(f))) {
    renameSync(file, join(dirname(file), "index.md"));
  }
  if (!existsSync(join(OUT, "index.md"))) {
    throw new Error(`docs/README.md is missing in ${REF ? `${REPO}@${REF}` : REPO}: the site builds its sidebar from it.`);
  }
  console.log(`docs: ${markdown.length} pages from ${REF ? `${REPO}@${REF}` : REPO}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
