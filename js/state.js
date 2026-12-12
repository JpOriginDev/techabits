// Shared helpers and what is kept in the browser (localStorage).
export const $ = id => document.getElementById(id);
export const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
export const tried = new Set(store.get("th-tried", []));
export const still = matchMedia("(prefers-reduced-motion: reduce)");

export const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
