// The All tips view: search, sort, topic filters and the cards.
import { $, esc, tried } from "./state.js";
import { tips, hash } from "./tips.js";

let topic = "All";
export let shown = [];

const level = t => ["🟢", "🟡", "🔴"].findIndex(c => (t.difficulty || "").startsWith(c));

export function draw(animate) {
  $("list").classList.toggle("enter", animate === true);
  const q = $("search").value.trim().toLowerCase();
  shown = tips.filter(t => (topic === "All" || t.topic === topic) &&
    [t.title, t.subject, t.description, t.topic, t.by, ...t.tags].join(" ").toLowerCase().includes(q));
  const sort = $("sort").value;
  if (sort === "title") shown.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === "difficulty") shown.sort((a, b) => level(a) - level(b));
  else shown.sort((a, b) => b.order - a.order);

  $("list").innerHTML = shown.map(t => `<div class="card" data-hash="${hash(t)}">
    <small class="muted">${esc(t.topic)} · ${esc(t.difficulty)}</small>
    <h2><a href="${hash(t)}">${esc(t.title)}</a></h2>
    <p>${esc(t.description)}</p>
    ${t.tags.map(g => `<button type="button" class="tag" data-tag="${esc(g)}">#${esc(g)}</button>`).join("")}
    ${tried.has(t.path) ? '<p class="done">♥ Saved</p>' : ""}</div>`).join("") || "<p>No tips match. Try another word.</p>";

  $("topics").innerHTML = ["All", ...new Set(tips.map(t => t.topic))]
    .map(n => `<button type="button" aria-pressed="${n === topic}" data-topic="${esc(n)}">${esc(n)}</button>`).join("");

  const saved = tips.filter(t => tried.has(t.path)).length;
  $("progress").textContent = `${tips.length} tips · ${saved} saved`;
}

$("search").oninput = draw;
const openSort = open => { $("sortMenu").hidden = !open; $("sort").setAttribute("aria-expanded", open); };
$("sort").onclick = () => openSort($("sortMenu").hidden);
$("sortMenu").onclick = e => {
  const pick = e.target.closest("[data-sort]");
  if (!pick) return;
  $("sort").value = pick.dataset.sort;
  $("sort").textContent = pick.textContent;
  for (const b of $("sortMenu").children) b.setAttribute("aria-pressed", b === pick);
  openSort(false);
  $("sort").focus();
  draw(true);
};
document.addEventListener("click", e => { if (!e.target.closest(".sort")) openSort(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("sortMenu").hidden) { openSort(false); $("sort").focus(); } });
$("topics").onclick = e => { if (e.target.dataset.topic) { topic = e.target.dataset.topic; draw(true); } };
$("list").onclick = e => {
  if (e.target.dataset.tag) { $("search").value = e.target.dataset.tag; draw(); return; }
  const card = e.target.closest(".card");
  if (card) location.hash = card.dataset.hash;
};
