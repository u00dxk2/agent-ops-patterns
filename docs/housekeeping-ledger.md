# Housekeeping ledger

Small cleanup items about this repository's tracked files: what was found, when, and what happened.
Strike an item when it is done and say how. Newest first.

## Open

- **2026-12-03 · Two generators have no `--help` and do not refuse unknown arguments.**
  `scripts/render-pattern-pages.mjs` (`main`, around line 186) and `scripts/build-sitemap.mjs` (`main`,
  around line 122) look only for `--check` and ignore any other argument. `build-design-variants.mjs` and `render-findings-page.mjs` refuse any unknown argument with a usage line;
  `render-decides-card.mjs` refuses a wrong third argument but ignores a fourth and later ones. Fix:
  refuse unknown arguments with exit 2 and print usage, with a test for the refusal. Held because it changes a script's behaviour, which the
  2026-12-03 cleanup did not do; `AGENTS.md` warns about it meanwhile.
- **2026-12-03 · No written rule for when the plugin version changes.** `.claude-plugin/plugin.json` and
  `marketplace.json` say `0.3.1`; `package.json` says `0.5.0`. They are separate version lines, and no
  test ties them. Four commits changed files under `skills/` after `0.3.0` was set on 2026-11-08 (`4e016ed`, `e03fe5e`,
  `d9df430`, `6e4d38b`) and the version did not move until 2026-12-24. Decide whether a skill change bumps the
  plugin version, then write that rule in `AGENTS.md`.

## Done

- ~~**2026-12-03 · The gallery page said each map is "self-contained" with "no external requests".**~~ Every map page
  links `design/map.css`. Closed 2026-12-24: `gallery/index.html` now uses the sentences in `gallery/README.md`.
- ~~**2026-12-23 · A comma was missing in the marketplace description.**~~ Added 2026-12-24 with plugin version `0.3.1`
  (`.claude-plugin/marketplace.json`, the top-level `description`).
- ~~**2026-12-23 · `docs/SCREENS.md` gave the sitemap's last change as 2026-11-21.**~~ It changed on 2026-12-23
  (`3e3119c`); the row now says so. Same pass: every link in the
  tracked `.md` and `.html` files that points inside this repository was checked against the tree (2,244 links, of which 1,964
  point within their own page; 0 broken).
- ~~**2026-12-03 · `docs/SCREENS.md`: the findings page HOLD has no current re-check date.**~~ Closed 2026-12-23: a
  page for it, `gallery/findings.html`, is generated from the `.md`; its live read is tracked in `docs/SCREENS.md`.
- ~~**2026-12-03 · Before this cleanup, `AGENTS.md` named only the card pages as generated.**~~ `AGENTS.md` gained a
  "Generated files" table and a section on the site; `docs/README.md` added as a folder map.
- ~~**2026-12-03 · `docs/SCREENS.md` missed the three pattern pages and the verification file.**~~
  Rows added and the count redone.
- ~~**2026-12-03 · `CHANGELOG.md` had no entry for 2026-11-21.**~~ Entry added (canonical tags on every
  card page, the sitemap, three pattern pages, the verification file).
