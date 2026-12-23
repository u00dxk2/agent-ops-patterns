# Housekeeping ledger

Small cleanup items about this repository's tracked files: what was found, when, and what happened.
Strike an item when it is done and say how. Newest first.

## Open

- **2026-12-03 · The gallery page still says each map is "self-contained … with no external requests".**
  `gallery/index.html:167`. Every map page links `design/map.css`, so a downloaded page loses that
  stylesheet. `README.md` and `gallery/README.md` were narrowed on 2026-12-03; `gallery/index.html` was
  left as it was, because that cleanup changed no page's words. Fix: the same narrower sentence, then
  re-run `build-sitemap.mjs` (the page's readable text changes). Re-read 2026-12-23: the sentence is still there.
- **2026-12-03 · Two generators have no `--help` and do not refuse unknown arguments.**
  `scripts/render-pattern-pages.mjs` (`main`, around line 186) and `scripts/build-sitemap.mjs` (`main`,
  around line 122) look only for `--check` and ignore any other argument. `build-design-variants.mjs` and `render-findings-page.mjs` refuse any unknown argument with a usage line;
  `render-decides-card.mjs` refuses a wrong third argument but ignores a fourth and later ones. Fix:
  refuse unknown arguments with exit 2 and print usage, with a test for the refusal. Held because it changes a script's behaviour, which the
  2026-12-03 cleanup did not do; `AGENTS.md` warns about it meanwhile.
- **2026-12-03 · Plugin and package versions differ.** `.claude-plugin/plugin.json` and
  `marketplace.json` say `0.3.0`; `package.json` says `0.5.0`. They are separate version lines, and no
  test ties them. Decide whether a skill change bumps the plugin version, then write that rule in
  `AGENTS.md`. Versions left as they are. Re-read 2026-12-23: four commits have changed files under `skills/`
  since `0.3.0` was set on 2026-11-08 (`4e016ed`, `e03fe5e`, `d9df430`, `6e4d38b`), and the version did not move.
- **2026-12-23 · A comma is missing in the marketplace description.** `.claude-plugin/marketplace.json`, the
  top-level `description`: "against your repo mapping a system's recurring judgments". Fix it with the next version
  change, because this text is shown to people who install the plugin.

## Done

- ~~**2026-12-23 · `docs/SCREENS.md` gave the sitemap's last change as 2026-11-21.**~~ It changed on 2026-12-23
  (`3e3119c`); the row now says so. Same pass: every relative link in the tracked `.md` and `.html` files was
  checked against the tree (2,244 links, 0 broken). The documents outside `skills/`, `patterns/` and the map pages were read; none
  was finished work to archive.
- ~~**2026-12-03 · `docs/SCREENS.md`: the findings page HOLD has no current re-check date.**~~ Closed 2026-12-23: a
  page for it, `gallery/findings.html`, is generated from the `.md`; its live read is tracked in `docs/SCREENS.md`.
- ~~**2026-12-03 · Before this cleanup, `AGENTS.md` named only the card pages as generated.**~~ `AGENTS.md` gained a
  "Generated files" table and a section on the site; `docs/README.md` added as a folder map.
- ~~**2026-12-03 · `docs/SCREENS.md` missed the three pattern pages and the verification file.**~~
  Rows added and the count redone.
- ~~**2026-12-03 · `CHANGELOG.md` had no entry for 2026-11-21.**~~ Entry added (canonical tags on every
  card page, the sitemap, three pattern pages, the verification file).
