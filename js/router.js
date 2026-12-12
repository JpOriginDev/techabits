// Hash navigation: "" or "#all" is the list, "#feed" or "#tips/…" is the tip view.
import { $ } from "./state.js";
import { moved } from "./tips.js";
import { draw, shown } from "./list.js";
import * as feed from "./feed.js";

export function route() {
  let path = "";
  try { path = decodeURIComponent(location.hash.slice(1)); } catch {}
  if (moved[path]) history.replaceState(null, "", "#" + encodeURIComponent(moved[path]));
  const browse = ["", "#", "#all"].includes(location.hash);
  const fromList = !$("home").hidden;
  $("home").hidden = !browse;
  $("feed").hidden = browse;
  document.body.classList.toggle("feeding", !browse);
  $("view").hidden = !browse;
  $("back").hidden = browse;
  if (browse) { feed.endAutoplay(); return draw(true); }
  // From the list, slide through what was listed (search and topic included).
  feed.open(fromList ? shown : null);
  scrollTo(0, 0);
}

$("view").onclick = () => { feed.startAutoplay(); location.hash = "feed"; };
$("back").onclick = () => { location.hash = "all"; };
onhashchange = route;
