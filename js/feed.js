// The tip view: one card at a time, autoplay and swipe.
import { $, esc, store, tried, still } from "./state.js";
import { tips, hash, newest } from "./tips.js";
import { render } from "./markdown.js";

let deck = [], index = 0;

// list: what the All tips view was showing, or null when already in the tip view.
export function open(list) {
  if (list) deck = list.length ? [...list] : newest();
  const tip = tips.find(t => hash(t) === location.hash);
  if (!deck.length || (tip && !deck.includes(tip))) deck = newest();
  index = tip ? deck.indexOf(tip) : 0;
  show();
}
export const startAutoplay = () => { playing = playMode = true; };
export const endAutoplay = () => { playing = playMode = false; };

// The content of one tip card; "## " sections hold the steps and extras.
function cardHtml(tip) {
  const base = tip.path.replace(/[^/]+$/, "");
  const how = tip.body.replace(/<!--[\s\S]*?-->/g, "").split(/^## /m).slice(1).map(part => {
    const [name, ...rest] = part.split("\n");
    return `<h3>${esc(name.trim())}</h3>${render(rest.join("\n").trim(), base)}`;
  }).join("");
  return `<small class="muted">${[tip.topic, tip.time, tip.difficulty].filter(Boolean).map(esc).join(" · ")}</small>
    <h2>${esc(tip.title)}</h2>
    <p>${esc(tip.description)}</p>
    ${tip.by ? `<p class="muted">💡 Idea by <a href="https://github.com/${encodeURIComponent(tip.by)}" target="_blank" rel="noopener">@${esc(tip.by)}</a></p>` : ""}
    <p class="change"><span>${esc(tip.before || "")}</span><b>${esc(tip.after || "")}</b></p>
    <button type="button" class="primary" data-act="how" aria-expanded="false">Show me how</button>
    <div class="how" hidden>${how}</div>
    <div class="actions"><button type="button" data-act="save" aria-pressed="false"><svg class="ico heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-9-9.5C2 7 4.2 4.5 7.2 4.5c2 0 3.6 1.2 4.8 3 1.2-1.8 2.8-3 4.8-3 3 0 5.2 2.500 4.2 6-1.500 4.900-9 9.500-9 9.500z"/></svg> Save</button><button type="button" data-act="share"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg> Share</button></div>`;
}

function mark(path) {
  const button = $("tipcard").querySelector("[data-act=save]");
  if (!button) return;
  button.setAttribute("aria-pressed", tried.has(path));
  button.innerHTML = '<svg class="ico heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-9-9.5C2 7 4.2 4.5 7.2 4.5c2 0 3.6 1.2 4.8 3 1.2-1.8 2.8-3 4.8-3 3 0 5.2 2.500 4.2 6-1.500 4.900-9 9.500-9 9.500z"/></svg> ' + (tried.has(path) ? "Saved" : "Save");
}

// Shows deck[index]; the position after the last tip is the "all caught up" card.
function show() {
  const tip = deck[index], last = deck.length;
  $("tipcard").innerHTML = tip ? cardHtml(tip)
    : '<h2>🎉 You\'re all caught up</h2><p>New tips every week.</p><button type="button" class="primary" data-act="all">See all tips</button>';
  if (tip) mark(tip.path);
  $("prev").disabled = index === 0;
  $("next").disabled = index === last;
  $("peek").hidden = !deck[index + 1];
  $("peek").textContent = deck[index + 1] ? `Next: ${deck[index + 1].title} →` : "";
  $("count").textContent = tip ? `${index + 1} of ${last}` : "All caught up";
  progress();
}

// Story-style bars, at most 7. While playing, the current bar fills and then moves on.
const SECONDS = 8;
let playing = false, playMode = false; // playMode: entered with "Play tips"
function progress() {
  const last = deck.length, first = Math.max(0, Math.min(index - 3, last - 7));
  $("dots").innerHTML = deck.slice(first, first + 7).map((t, n) => {
    const i = first + n, done = i < index || (i === index && !playing);
    return `<button type="button" data-i="${i}" class="${done ? "done" : ""}" aria-label="Tip ${i + 1}" aria-current="${i === index}"><i></i></button>`;
  }).join("");
  if (index >= last) playing = false;
  $("dots").hidden = !playMode;
  $("play").hidden = !playMode || index >= last;
  $("play").innerHTML = playing ? '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg> Pause' : '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg> Play';
  if (!playing) return;
  const bar = $("dots").querySelector("[aria-current=true] i");
  bar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: SECONDS * 1000, pseudoElement: "::before", fill: "forwards" })
    .onfinish = () => { if (playing && bar.isConnected) go(index + 1); };
}
function stop() {
  if (!playing) return;
  playing = false;
  progress();
}

let moving = false;
async function go(to, from = 0) {
  if (moving || to < 0 || to > deck.length || to === index) return;
  const card = $("tipcard"), dir = Math.sign(to - index), animate = !still.matches;
  moving = true;
  if (animate) await card.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${-60 * dir}px)`, opacity: 0 }], 110).finished;
  card.style.transform = "";
  index = to;
  show();
  history.replaceState(null, "", deck[index] ? hash(deck[index]) : "#feed");
  if (animate) card.animate([{ transform: `translateX(${60 * dir}px)`, opacity: 0 }, { transform: "none" }], 150);
  moving = false;
}

// Moving by hand ends autoplay.
const manual = to => { stop(); go(to); };
$("prev").onclick = () => manual(index - 1);
$("next").onclick = $("peek").onclick = () => manual(index + 1);
$("dots").onclick = e => { const bar = e.target.closest("[data-i]"); if (bar) manual(+bar.dataset.i); };
$("play").onclick = () => { playing = !playing; progress(); };
document.addEventListener("keydown", e => {
  if ($("feed").hidden || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === "ArrowLeft") manual(index - 1);
  if (e.key === "ArrowRight") manual(index + 1);
});

// Swipe on touch screens; the card follows the finger. Mouse drags still select text.
let start = null, dragged = 0;
const release = () => { start = null; dragged = 0; $("tipcard").style.transform = ""; };
$("tipcard").onpointerdown = e => { if (e.pointerType !== "mouse" && e.isPrimary) start = { x: e.clientX, y: e.clientY }; };
$("tipcard").onpointermove = e => {
  if (!start) return;
  const x = e.clientX - start.x;
  if (!dragged && (Math.abs(x) < 10 || Math.abs(x) < Math.abs(e.clientY - start.y))) return;
  dragged = x;
  $("tipcard").style.transform = `translateX(${x}px)`;
};
$("tipcard").onpointerup = () => {
  const x = dragged, to = index + (x < 0 ? 1 : -1);
  start = null; dragged = 0;
  if (Math.abs(x) > 60 && to >= 0 && to <= deck.length) { stop(); go(to, x); } else release();
};
$("tipcard").onpointercancel = release;

$("tipcard").onclick = async e => {
  const button = e.target.closest("[data-act]");
  if (e.target.closest("a, button")) stop(); // Reading or using the tip pauses autoplay.
  if (!button) return;
  if (button.dataset.act === "all") { location.hash = "all"; return; }
  const tip = deck[index], path = tip.path;
  if (button.dataset.act === "how") {
    const how = $("tipcard").querySelector(".how");
    how.hidden = !how.hidden;
    button.setAttribute("aria-expanded", !how.hidden);
    button.textContent = how.hidden ? "Show me how" : "Hide steps";
  } else if (button.dataset.act === "save") {
    tried.has(path) ? tried.delete(path) : tried.add(path);
    store.set("th-tried", [...tried]);
    mark(path);
  } else {
    const link = location.origin + location.pathname + hash(tip);
    try {
      if (navigator.share) await navigator.share({ title: tip.title, url: link });
      else { await navigator.clipboard.writeText(link); button.textContent = "✓ Link copied"; }
    } catch {}
  }
};
