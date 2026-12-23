// render-findings-page.mjs — serves gallery/findings.md as a page on the GitHub Pages site (2026-12-23).
// Without this the site serves the file as raw text, and gallery/findings.html is a 404.
//
//   node scripts/render-findings-page.mjs            write gallery/findings.html
//   node scripts/render-findings-page.mjs --check    exit 1 if the page differs from its .md
//
// The words are the .md's words: none added, cut or reworded, apart from the one breadcrumb line. The page
// title is the file's own H1. An `<a name="x"></a>` line in the source becomes the id of the next heading, so
// findings.html#lesson-4 lands where findings.md#lesson-4 does on github.com.
//
// Failure posture: FAIL-CLOSED for a named list. This renders the subset this ONE file uses: headings #-###,
// name anchors, paragraphs, tables, and bulleted lists with one nested level and wrapped lines. It refuses,
// with a line number: ``` fences, > quotes, numbered lists (`1.` or `1)`), `*`/`+` lists, #### headings, a list
// nested deeper than one level, any of those indented or inside a list item, an anchor with no heading after it,
// other HTML, a link that is neither http(s) nor a path in this repo, and the text faults inline() in
// render-pattern-pages.mjs refuses. Links follow linkTarget() below, not that file's rule. For a fault inside
// wrapped text the number is the first line of the paragraph or list. It also refuses any unknown argument
// (exit 2). A refused source writes nothing.
//
// Limits, on purpose (pinned as LIMIT tests in test/findings-page.test.mjs):
// - Not a Markdown parser: a construct outside the subset and outside the list above can print as plain text.
// - It does not check that a statement on the page is true, or that a linked address answers.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, REPO, inline } from "./render-pattern-pages.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = "gallery/findings.md";
const OUT = "gallery/findings.html";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function linkTarget(href) {
  // A link to this site's own maps stays on the site; other http(s) links are kept as written.
  if (href.startsWith(SITE + "gallery/")) return "./" + href.slice((SITE + "gallery/").length);
  if (/^https?:\/\//.test(href)) return href;
  if (/^([a-z][a-z0-9+.-]*:|\/)/i.test(href)) throw new Error(`unsupported link: ${href}`);
  if (href.startsWith("#")) throw new Error(`fragment-only link: ${href}`);
  const [file, hash] = href.split("#");
  const resolved = path.posix.normalize(path.posix.join("gallery", file));
  if (resolved.startsWith("..")) throw new Error(`link leaves the repo: ${href}`);
  return REPO + resolved + (hash ? "#" + hash : "");
}

const cells = (line) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

export function renderBody(md, name = SRC) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  const ids = new Set();
  let h1 = null, anchor = null, anchorLine = 0, i = 0;
  const text = (s) => inline(s, linkTarget);
  // Block markers this file does not use, indented or not. One rule for every place text can start.
  const refused = (s) => /^\s*(```|>|#{4,}|!\[|<|[*+]\s|\d+[.)]\s)/.test(s);
  const starts = (l) => refused(l) || /^\s*(#{1,3}\s|\||-\s)/.test(l);
  while (i < lines.length) {
    const at = i + 1;
    const fail = (msg) => { throw new Error(`${name}:${Math.min(i + 1, lines.length)}: ${msg}`); };
    try {
      const line = lines[i];
      if (line.trim() === "") { i++; continue; }
      let m;
      if ((m = line.match(/^<a name="([a-z0-9-]+)"><\/a>$/))) {
        if (anchor) fail("two anchors before one heading");
        if (ids.has(m[1])) fail(`anchor used twice: ${m[1]}`);
        ids.add(anchor = m[1]); anchorLine = at; i++; continue;
      }
      if ((m = line.match(/^(#{1,3}) (\S.*)$/))) {
        const level = m[1].length;
        if (level === 1) {
          if (h1 !== null) fail("second H1");
          if (/[*`\[\]]/.test(m[2])) fail("markup in the H1 (it becomes the page title as written)");
          h1 = m[2];
        }
        out.push(`<h${level}${anchor ? ` id="${anchor}"` : ""}>${text(m[2])}</h${level}>`);
        anchor = null; i++; continue;
      }
      if (anchor) fail("an anchor must be followed by a heading");
      if (line.startsWith("- ")) {
        const items = []; // { t, sub: [] }
        while (i < lines.length && lines[i].trim() !== "") {
          const l = lines[i];
          if (starts(l.replace(/^(  )?- /, ""))) fail(`unsupported line inside a list: ${l.trim().slice(0, 40)}`);
          else if ((m = l.match(/^- (\S.*)$/))) items.push({ t: m[1], sub: [] });
          else if ((m = l.match(/^  - (\S.*)$/))) items.at(-1).sub.push(m[1]);
          else {
            const last = items.at(-1);
            if (last.sub.length) last.sub[last.sub.length - 1] += " " + l.trim();
            else last.t += " " + l.trim();
          }
          i++;
        }
        out.push(`<ul>\n${items.map((it) => `<li>${text(it.t)}${it.sub.length ? `\n<ul>\n${it.sub.map((s) => `<li>${text(s)}</li>`).join("\n")}\n</ul>\n` : ""}</li>`).join("\n")}\n</ul>`);
        continue;
      }
      if (line.startsWith("|")) {
        const head = cells(line);
        if (!/^\|[\s|:-]+\|$/.test((lines[i + 1] ?? "").trim())) fail("table without a separator row");
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].startsWith("|")) {
          const r = cells(lines[i]);
          if (r.length !== head.length) fail("table row has the wrong number of cells");
          rows.push(`<tr><th scope="row">${text(r[0])}</th>${r.slice(1).map((c) => `<td>${text(c)}</td>`).join("")}</tr>`); i++;
        }
        // The wrapper scrolls sideways on a phone; tabindex lets a keyboard reach it, and the label names it.
        out.push(`<div class="scroll" tabindex="0" role="region" aria-label="Table: ${esc(head.join(", "))}">\n<table>\n<thead><tr>${head.map((c) => `<th scope="col">${text(c)}</th>`).join("")}</tr></thead>\n<tbody>\n${rows.join("\n")}\n</tbody>\n</table>\n</div>`);
        continue;
      }
      if (starts(line) || /^\s/.test(line)) fail("unsupported Markdown");
      const para = [];
      while (i < lines.length && lines[i].trim() !== "" && !/^(#{1,3} |\||- )/.test(lines[i])) {
        if (starts(lines[i])) fail("unsupported Markdown inside a paragraph");
        para.push(lines[i++].trim());
      }
      out.push(`<p>${text(para.join(" "))}</p>`);
    } catch (e) {
      if (e.message.startsWith(`${name}:`)) throw e;
      throw new Error(`${name}:${at}: ${e.message}`);
    }
  }
  if (h1 === null) throw new Error(`${name}: no H1`);
  if (anchor) throw new Error(`${name}:${anchorLine}: anchor "${anchor}" has no heading after it`);
  return { h1, body: out.join("\n") };
}

export function renderPage(md) {
  const { h1, body } = renderBody(md);
  const url = SITE + OUT;
  const title = esc(h1);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta property="og:type" content="article">
<meta property="og:site_name" content="agent-ops-patterns">
<meta property="og:title" content="${title}">
<meta property="og:url" content="${url}">
<link rel="canonical" href="${url}">
<style>
:root{--bg:#fbfaf7;--fg:#1d1d1b;--muted:#5d5b55;--line:#dedad0;--card:#ffffff;--code:#f2efe8;--link:#2f6f8f}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#151513;--fg:#ebe8e0;--muted:#a8a498;--line:#34322d;--card:#1d1c19;--code:#262520;--link:#6fb3d4}}
:root[data-theme="dark"]{--bg:#151513;--fg:#ebe8e0;--muted:#a8a498;--line:#34322d;--card:#1d1c19;--code:#262520;--link:#6fb3d4}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}
a{color:var(--link)}
p,li{max-width:68ch}
li{margin:6px 0}
h3{font-size:1.05rem;line-height:1.3;margin:32px 0 8px;scroll-margin-top:16px}
code{background:var(--code);padding:1px 4px;font-size:.88em;overflow-wrap:anywhere}
.crumbs{color:var(--muted)}
.scroll{overflow-x:auto;margin:16px 0}
table{border-collapse:collapse;font-size:.92rem}
th,td{border-bottom:1px solid var(--line);padding:8px 16px 8px 0;text-align:left;vertical-align:top;min-width:7.5rem}
tbody th{font-weight:600}
</style>
<link rel="stylesheet" href="../design/gallery.css">
</head>
<body>
<main>
<p class="crumbs"><a href="../">agent-ops-patterns</a> / <a href="./">gallery</a> / findings</p>
${body}
</main>
</body>
</html>
`;
}

function main(argv) {
  if (argv.some((a) => a !== "--check") || argv.length > 1) {
    process.stderr.write("usage: node scripts/render-findings-page.mjs [--check]\n");
    return 2;
  }
  let html;
  try { html = renderPage(fs.readFileSync(path.join(ROOT, SRC), "utf8")); }
  catch (e) { process.stderr.write(`render-findings-page: ${e.message}\n`); return 1; }
  const out = path.join(ROOT, OUT);
  if (argv.length) {
    const same = fs.existsSync(out) && fs.readFileSync(out, "utf8").replace(/\r\n/g, "\n") === html;
    process.stdout.write(same ? `up to date: ${OUT}\n` : `differs from its .md: ${OUT}\n`);
    return same ? 0 : 1;
  }
  fs.writeFileSync(out, html);
  process.stdout.write(`wrote ${OUT}\n`);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
