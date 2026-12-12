// Loading the tips listed in tips.json.
import { store, tried } from "./state.js";

export let tips = [];

// Addresses from before the category folders, so shared links and saved tips keep working.
export const moved = {
  "tips/2026/12-december/week-50/01-faster-animations.md": "tips/phone/faster-animations.md",
  "tips/2026/12-december/week-50/02-event-box-analytics-on-screen.md": "tips/dev-tools/event-box-analytics-on-screen.md"
};

function parse(path, text) {
  const m = text.replace(/\r/g, "").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error("No front matter in " + path);
  const tip = { path, body: m[2] };
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    tip[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  tip.tags = (tip.tags || "").replace(/[\[\]]/g, "").split(",").map(t => t.trim()).filter(Boolean);
  return tip;
}

export const hash = tip => "#" + encodeURIComponent(tip.path);
// tips.json lists the oldest first.
export const newest = () => [...tips].reverse();

export async function load() {
  const get = async p => { const r = await fetch(p); if (!r.ok) throw new Error(p); return r; };
  const paths = await (await get("tips.json")).json();
  tips = await Promise.all(paths.map(async (p, order) => ({ ...parse(p, await (await get(p)).text()), order })));
  const old = [...tried].filter(p => moved[p]);
  for (const p of old) { tried.delete(p); tried.add(moved[p]); }
  if (old.length) store.set("th-tried", [...tried]);
}
