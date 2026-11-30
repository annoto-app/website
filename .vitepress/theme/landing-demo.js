// The landing's two demos (the Home and the launcher) and the per-system shortcuts.
// No motion: every change is instant. Works inside `root` only.

import { installerLinks } from "./release-links.js";

const SVG_NS = "http://www.w3.org/2000/svg";

function icon(name) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(SVG_NS, "use");
  use.setAttribute("href", `#i-${name}`);
  svg.append(use);
  return svg;
}

// el("p", { class: "x", onclick }, "text", node, ...) — text is always set as text, never as HTML.
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value == null || value === false) continue;
    if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...children.flat().filter((c) => c != null && c !== false));
  return node;
}

const detectOs = () => {
  const ua = navigator.userAgent.toLowerCase();
  if (/android|iphone|ipad|ipod/.test(ua)) return null;
  const p = (navigator.userAgentData?.platform || navigator.platform || "").toLowerCase();
  return p.includes("mac") ? "macos" : p.includes("win") ? "windows" : p.includes("linux") ? "linux" : null;
};

// ---- Home ------------------------------------------------------------------

const WAITING = [
  { id: "maya", name: "Maya Chen", initials: "MC", via: "hash", ask: "Approve the final homepage copy", project: "Website relaunch", age: "1h", urgent: true },
  { id: "leo", name: "Leo Brandt", initials: "LB", via: "mail", ask: "Confirm the tile delivery date", project: "Kitchen renovation", age: "1d", old: true },
  { id: "sam", name: "Sam Lee", initials: "SL", via: "at", ask: "Share the offsite budget", project: null, age: "5h" },
  { id: "priya", name: "Priya Nair", initials: "PN", via: "mail", ask: "Reply about the speaking slot in March", project: null, age: "2d", old: true },
];
const PROJECTS = [
  { group: "Work", name: "Website relaunch", next: "Hero copy for the homepage", late: "2d late", overdue: 2 },
  { group: "Work", name: "Q1 planning", edited: "edited today" },
  { group: "Personal", name: "Kitchen renovation", next: "Call the plumber", late: "1d late", overdue: 1 },
];
const TODAY_COUNTS = { meetings: 3, tasks: 9, overdue: 4 };

function isoWeek(date) {
  const t = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t - yearStart) / 86400000 + 1) / 7);
}

function homeDemo(page) {
  const root = page.querySelector("#home-demo");
  const list = root.querySelector("[data-waiting]");
  const countEl = root.querySelector("[data-waiting-count]");
  const summary = root.querySelector("[data-summary]");
  const projects = root.querySelector("[data-projects]");
  let waiting = WAITING;

  const now = new Date();
  root.querySelector("[data-weekday]").textContent = now.toLocaleDateString("en-US", { weekday: "long" });
  root.querySelector("[data-day]").textContent = now.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  root.querySelector("[data-week]").textContent = `Week ${isoWeek(now)}`;

  const people = (n) => (n === 1 ? "1 person is" : `${n} people are`);
  const waitingOn = (project) => waiting.filter((w) => w.project === project).length;

  function row(w) {
    return el("li", { class: "w-row" },
      el("span", { class: "avatar" }, w.initials, w.urgent ? el("i", { class: "urgent" }) : null, el("span", { class: "via" }, icon(w.via))),
      el("span", { class: "w-text" }, el("b", {}, w.name), w.ask),
      w.project ? el("span", { class: "chip c-orange" }, w.project) : null,
      el("span", { class: `w-age${w.old ? " is-old" : ""}` }, w.age),
      el("button", {
        type: "button", class: "w-done", "data-id": w.id, "aria-label": `Mark "${w.ask}" from ${w.name} as handled`,
        onclick: () => handle(w.id),
      }, icon("check")));
  }

  function render(focusIndex = -1) {
    const { meetings, tasks, overdue } = TODAY_COUNTS;
    const who = waiting.length ? `${people(waiting.length)} waiting on you.` : "Nobody is waiting on you.";
    summary.replaceChildren(`${meetings} meetings, ${tasks} tasks (${overdue} overdue). ${who}`, " · ",
      el("span", { class: "late" }, "Website relaunch 2 overdue"));
    countEl.textContent = String(waiting.length);

    list.replaceChildren(...(waiting.length ? waiting.map(row) : [el("li", { class: "w-empty", tabindex: "-1" }, "Nobody is waiting on you.",
      el("button", { type: "button", class: "pill-btn", onclick: reset }, icon("replay"), "Bring them back"))]));

    const groups = [...new Set(PROJECTS.map((p) => p.group))];
    projects.replaceChildren(...groups.flatMap((g) => [
      el("p", { class: "p-group" }, g),
      ...PROJECTS.filter((p) => p.group === g).map((p) => {
        const n = waitingOn(p.name);
        const detail = p.edited || [`next: ${p.next}`, p.late, n ? `${n} waiting` : null].filter(Boolean).join(" · ");
        return el("div", { class: "p-row" },
          el("span", { class: "t-orange", style: "display:inline-flex" }, icon("box")),
          el("span", { class: "p-text" }, el("b", {}, p.name), detail),
          p.overdue ? el("span", { class: "badge-late" }, `${p.overdue} overdue`) : null);
      }),
    ]));

    if (focusIndex < 0) return;
    const buttons = list.querySelectorAll(".w-done");
    (buttons[Math.min(focusIndex, buttons.length - 1)] || list.querySelector(".w-empty"))?.focus();
  }

  function handle(id) {
    const index = waiting.findIndex((w) => w.id === id);
    waiting = waiting.filter((w) => w.id !== id);
    render(index);
  }

  function reset() {
    waiting = WAITING;
    render(0);
  }

  render();
}

// ---- Launcher --------------------------------------------------------------

const DESTINATIONS = { inbox: { label: "Inbox", icon: "inbox" }, today: { label: "Today", icon: "calendar" } };
const CAPTURES = {
  screenshot: { icon: "image", text: "Screenshot, 1280 × 720" },
  clipboard: { icon: "image", text: "Image from the clipboard" },
  audio: { icon: "mic", text: "Audio note, 0:12" },
};
const DROP_MAX = 5;
const TEXT_MAX = 120;
const URL_LIKE = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i;

function launcherDemo(page) {
  const root = page.querySelector("#launcher-demo");
  const input = root.querySelector("input");
  const destBtn = root.querySelector("[data-dest]");
  const drops = Object.fromEntries([...page.querySelectorAll("[data-drop]")].map((ul) => [ul.dataset.drop, ul]));
  let dest = "inbox";

  function setDest(next) {
    dest = next;
    const d = DESTINATIONS[dest];
    destBtn.replaceChildren(icon(d.icon), el("span", {}, d.label), el("kbd", {}, "tab"));
    destBtn.setAttribute("aria-label", `Destination: ${d.label}. Press to switch.`);
    Object.entries(drops).forEach(([key, ul]) => ul.parentElement.classList.toggle("is-target", key === dest));
  }

  function drop(iconName, text) {
    const ul = drops[dest];
    ul.querySelectorAll(".is-new").forEach((li) => li.classList.remove("is-new"));
    ul.prepend(el("li", { class: "is-new" }, icon(iconName), text));
    while (ul.children.length > DROP_MAX) ul.lastElementChild.remove();
  }

  const toggle = () => setDest(dest === "inbox" ? "today" : "inbox");
  destBtn.addEventListener("click", toggle);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && !e.shiftKey && input.value.trim()) {
      e.preventDefault();
      toggle();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const text = input.value.trim().slice(0, TEXT_MAX);
      if (!text) return;
      drop(URL_LIKE.test(text) ? "link" : "file", text);
      input.value = "";
    } else if (e.key === "Escape") {
      input.value = "";
    }
  });
  root.querySelectorAll("[data-kind]").forEach((b) => b.addEventListener("click", () => {
    const c = CAPTURES[b.dataset.kind];
    drop(c.icon, c.text);
  }));
  setDest("inbox");
}

function platformText(page) {
  const OS = detectOs();
  const keys = OS === "macos" ? { launcher: "⌘⌥A", dictate: "⌘⇧D" }
    : OS ? { launcher: "Win+Alt+A", dictate: "Ctrl+Shift+D" }
    : { launcher: "⌘⌥A or Win+Alt+A", dictate: "⌘⇧D or Ctrl+Shift+D" };
  page.querySelectorAll("[data-shortcut]").forEach((k) => { k.textContent = keys[k.dataset.shortcut]; });
  if (OS) page.querySelector(`[data-os="${OS}"]`)?.classList.add("is-yours");
}

// The Download buttons start on the release page; once GitHub answers, each one points at the newest
// installer for its system and the version shows next to the section title. No answer, no change.
const LATEST_RELEASE = "https://api.github.com/repos/annoto-app/annoto/releases/latest";

function downloadLinks(page) {
  fetch(LATEST_RELEASE, { headers: { Accept: "application/vnd.github+json" } })
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`GitHub answered ${res.status}`))))
    .then((release) => {
      const links = installerLinks(release);
      page.querySelectorAll("[data-os]").forEach((card) => {
        const button = card.querySelector("a.btn");
        if (button && links[card.dataset.os]) button.href = links[card.dataset.os];
      });
      const version = page.querySelector("[data-release-version]");
      if (version && links.version) version.textContent = `${links.version} · alpha`;
    })
    .catch((err) => console.warn("Landing: download buttons stay on the release page", err));
}

export function mountLanding(page) {
  for (const setup of [homeDemo, launcherDemo, platformText, downloadLinks]) {
    try { setup(page); } catch (err) { console.error(`Landing: ${setup.name} failed`, err); }
  }
}
