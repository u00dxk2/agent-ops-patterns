// The findings page (2026-12-23): gallery/findings.html is generated from gallery/findings.md by
// scripts/render-findings-page.mjs, never hand-edited, and carries the .md's words and one breadcrumb line.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { renderBody, renderPage, linkTarget } from "../scripts/render-findings-page.mjs";
import { REPO } from "../scripts/render-pattern-pages.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const md = fs.readFileSync(path.join(root, "gallery/findings.md"), "utf8").replace(/\r\n/g, "\n");

// The words a reader reads, from each side, by code that shares nothing with the renderer.
function mdWords(src) {
  return src.split("\n")
    .filter((l) => !/^\|[\s|:-]+\|$/.test(l.trim()) && !/^<a name="[^"]*"><\/a>$/.test(l))
    .map((l) => l.replace(/^#{1,3} /, "").replace(/^\s*- /, ""))
    .map((l) => l.startsWith("|") ? l.replace(/\|/g, " ") : l)
    .join(" ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*`]/g, "")
    .split(/\s+/).filter(Boolean);
}
function htmlWords(html) {
  return html.slice(html.indexOf("<main>"), html.indexOf("</main>"))
    .replace(/<p class="crumbs">[\s\S]*?<\/p>/, " ")
    .replace(/<\/?(a|strong|em|code)\b[^>]*>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&")
    .split(/\s+/).filter(Boolean);
}

test("the committed page is what the generator writes from the committed .md", () => {
  assert.equal(fs.readFileSync(path.join(root, "gallery/findings.html"), "utf8").replace(/\r\n/g, "\n"), renderPage(md),
    "gallery/findings.html is stale or hand-edited: re-run scripts/render-findings-page.mjs");
});

test("the page carries the .md's words word for word, in order, and no others", () => {
  assert.ok(mdWords(md).length > 1500, "the source was read");
  assert.deepEqual(htmlWords(renderPage(md)), mdWords(md));
});

// The finished page's <main>, without the breadcrumb line: the checks below read what is served.
const pageBody = () => renderPage(md).split("<main>")[1].split("</main>")[0].replace(/<p class="crumbs">.*<\/p>/, "");
const decode = (s) => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

test("every name anchor in the source is the id of the heading that follows it, and there are no other ids", () => {
  const want = [...md.matchAll(/<a name="([^"]+)"><\/a>\n\n### (.+)/g)].map((m) => [m[1], m[2]]);
  assert.equal(want.length, 10);
  const html = renderPage(md);
  assert.deepEqual([...html.matchAll(/<h3 id="([^"]+)">(.*?)<\/h3>/g)].map((m) => [m[1], decode(m[2])]), want);
  assert.equal(html.match(/ id="/g).length, 10);
});

test("every link in the source is on the page, in order, with its own words and target", () => {
  const want = [...md.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map((m) => [m[1].replace(/`/g, ""), m[2]
    .replace("https://u00dxk2.github.io/agent-ops-patterns/gallery/", "./").replace(/^README\.md$/, REPO + "gallery/README.md")]);
  assert.ok(want.length > 12);
  const body = pageBody();
  assert.deepEqual([...body.matchAll(/<a href="([^"]+)">(.*?)<\/a>/g)].map((m) => [decode(m[2]), decode(m[1])]), want);
});

test("bold, italic and code spans survive with their text, and nothing is hidden", () => {
  const body = pageBody();
  const flat = md.replace(/\n\s*/g, " ");
  const noCode = flat.replace(/`[^`]+`/g, (c) => c.replace(/\*/g, ""));
  const got = (tag) => [...body.matchAll(new RegExp(`<${tag}>(.*?)</${tag}>`, "g"))].map((m) => decode(m[1]));
  assert.deepEqual(got("code"), [...flat.matchAll(/`([^`]+)`/g)].map((m) => m[1]));
  assert.deepEqual(got("strong"), [...noCode.matchAll(/\*\*([^*]+)\*\*/g)].map((m) => m[1].replace(/`/g, "")));
  assert.deepEqual(got("em"), [...noCode.replace(/\*\*/g, "").matchAll(/\*([^*]+)\*/g)].map((m) => m[1].replace(/`/g, "")));
  assert.ok(got("strong").length > 30 && got("em").length > 10);
  assert.doesNotMatch(renderPage(md), /\bhidden\b|display\s*:\s*none|visibility\s*:/);
});

test("list items, nested items and table rows all survive the render", () => {
  const body = pageBody();
  const count = (re, s) => (s.match(re) ?? []).length;
  assert.equal(count(/<li>/g, body), count(/^\s*- /gm, md));
  const nested = [...body.matchAll(/\n<ul>\n((?:<li>.*<\/li>\n?)+)<\/ul>\n<\/li>/g)].reduce((n, m) => n + count(/<li>/g, m[1]), 0);
  assert.equal(nested, count(/^  - /gm, md));
  assert.equal(count(/<th scope="row">/g, body), count(/^\|/gm, md) - 2 * count(/^\|[\s|:-]+\|$/gm, md));
});

test("links stay on the site for the maps, and go to github.com for other repo files", () => {
  assert.equal(linkTarget("https://u00dxk2.github.io/agent-ops-patterns/gallery/cline/"), "./cline/");
  assert.equal(linkTarget("README.md"), REPO + "gallery/README.md");
  assert.equal(linkTarget("https://github.com/cline/cline/issues/14800"), "https://github.com/cline/cline/issues/14800");
  assert.throws(() => linkTarget("../../outside.md"), /leaves the repo/);
  for (const bad of ["mailto:team@example.org", "javascript:x", "/root.md"]) assert.throws(() => linkTarget(bad), /unsupported link/);
  for (const [, href] of renderPage(md).matchAll(/<a href="([^"]+)"/g)) {
    const rel = href.startsWith("./") ? path.join("gallery", href, "index.html") : href.startsWith(REPO) ? href.slice(REPO.length).split("#")[0] : null;
    if (rel) assert.ok(fs.existsSync(path.join(root, rel)), `${href} exists`);
  }
});

test("wrapped and nested list lines join the item they belong to", () => {
  assert.equal(renderBody("# T\n\n- a\n  b\nc\n  - d\n    e").body, "<h1>T</h1>\n<ul>\n<li>a b c\n<ul>\n<li>d e</li>\n</ul>\n</li>\n</ul>");
});

test("FAIL-CLOSED: every construct on the named refusal list is refused with its line number", () => {
  for (const bad of ["```\nx\n```", "> q", "1. one", "#### deep", "- a\n    - too deep", "- a\n1. b", "- a\n  * b", "<div>x</div>", "text <b>x</b>",
    '<a name="x"></a>\n\ntext', '<a name="x"></a>\n<a name="y"></a>\n## H', "![a](b.png)", "[x](#y)", "| a |\n| b |", "| a |\n|---|\n| b | c |", "an `open span",
    "1) one", "1.\tone", "intro\n  > quoted", "intro\n1. one", "- #### deep", "- > q", "- a\n  - b\n    -\tdeeper", "* a", "+ a", "  - indented first"]) {
    assert.throws(() => renderBody("# T\n\n" + bad, "t.md"), /t\.md:\d+:/, JSON.stringify(bad));
  }
  assert.throws(() => renderBody("text", "t.md"), /no H1/);
  assert.throws(() => renderBody('# T\n\n<a name="x"></a>', "t.md"), /t\.md:3: .*no heading after it/);
  assert.throws(() => renderBody("# T\n\n- fine\n  1. bad", "t.md"), /t\.md:4:/);
});

test("the script refuses an unknown argument with exit 2 and usage", () => {
  const r = spawnSync(process.execPath, [path.join(root, "scripts/render-findings-page.mjs"), "--chek"], { encoding: "utf8" });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /^usage:/);
});

test("LIMIT: a construct outside both the subset and the refusal list prints as text (not a Markdown parser)", () => {
  assert.match(renderBody("# T\n\nSetext heading\n===").body, /<p>Setext heading ===<\/p>/);
});

test("LIMIT: a wrong statement or a dead outside link in the .md is rendered as written", () => {
  assert.match(renderBody("# T\n\n[gone](https://example.com/404)").body, /<a href="https:\/\/example\.com\/404">gone<\/a>/);
});
