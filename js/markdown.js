import { esc } from "./state.js";

// Minimal Markdown renderer for the tip template. Text is escaped first.
export function render(md, base) {
  const url = u => /^https?:/i.test(u) ? u : /^[a-z]+:/i.test(u) ? "#" : base + u;
  const inline = s => esc(s)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, a, u) => `<img alt="${a}" src="${url(u)}">`)
    .replace(/\[((?:<img[^>]*>|[^\]])+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${url(u)}" target="_blank" rel="noopener">${t}</a>`)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/\*([^*]+)\*/g, "<i>$1</i>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
  return md.replace(/<!--[\s\S]*?-->/g, "").split(/\n\s*\n/).map(block => {
    const lines = block.trim().split("\n");
    let out = "";
    while (lines.length) {
      const l = lines[0];
      const take = re => { const a = []; while (lines.length && re.test(lines[0])) a.push(lines.shift()); return a; };
      const h = l.match(/^(#{1,6})\s+(.*)/);
      if (h) { lines.shift(); out += `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`; }
      else if (/^---+$/.test(l)) { lines.shift(); out += "<hr>"; }
      else if (/^\|/.test(l)) out += "<table>" + take(/^\|/).filter(r => !/^\|[\s:|-]+$/.test(r))
        .map(r => "<tr>" + r.replace(/^\||\|$/g, "").split("|").map(c => `<td>${inline(c.trim())}</td>`).join("") + "</tr>").join("") + "</table>";
      else if (/^[-*] /.test(l)) out += "<ul>" + take(/^[-*] /).map(x => `<li>${inline(x.slice(2))}</li>`).join("") + "</ul>";
      else if (/^\d+\. /.test(l)) out += "<ol>" + take(/^\d+\. /).map(x => `<li>${inline(x.replace(/^\d+\. /, ""))}</li>`).join("") + "</ol>";
      else if (/^>/.test(l)) out += `<blockquote>${take(/^>/).map(x => inline(x.replace(/^>\s?/, ""))).join("<br>")}</blockquote>`;
      else { out += `<p>${inline(lines.shift())}</p>`; }
    }
    return out;
  }).join("");
}
