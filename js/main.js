import "./theme.js";
import { $ } from "./state.js";
import { load } from "./tips.js";
import { route } from "./router.js";

try {
  await load();
  route();
} catch (error) {
  $("feed").hidden = false;
  $("feed").textContent = "Could not load the tips. Please refresh the page.";
  console.error(error);
}
