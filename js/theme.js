import { $, store } from "./state.js";

const root = document.documentElement;
root.dataset.theme = store.get("th-theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
$("theme").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; store.set("th-theme", root.dataset.theme); };
