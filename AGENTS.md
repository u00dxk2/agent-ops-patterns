# AGENTS.md

Instructions for a coding agent working in this repository. This file is the working guide.
[README.md](./README.md) is the page for users, [CONTRIBUTING.md](./CONTRIBUTING.md) is the policy for
outside pull requests, and [docs/README.md](./docs/README.md) maps the folders.

## What is here

- `lib/`: single-file libraries (JavaScript ESM, plus one Python file). Each JavaScript library has a
  test in `test/`; the Python library carries its own self-check (`python lib/secret_redaction.py`).
- `patterns/`: written protocols, held to accuracy and stated scope. Three of them also have a
  generated `.html` page (see "Generated files" below), so editing one of those three `.md` files
  means re-rendering.
- `skills/`: Agent Skills: `cs329a-self-improving-agents` (validated by
  `test/skill-references.test.mjs`), `cog-ops-map` (validated by `test/cog-ops-map-skill.test.mjs`) and `cog-ops-design` (validated by
  `test/cog-ops-design-skill.test.mjs`). `.claude-plugin/` is the Claude Code plugin manifest that
  ships these skills (the README's install commands use it). Its version is the plugin's own and is
  not tied to `package.json`.
- `gallery/`: published cognitive operations maps of OTHER projects' agent code (`gallery/README.md` has the table).
  Every sentence there is a claim about someone else's code: change one only with a quoted `file:line`
  read on their current main and a cross-family claims pass, and keep the commit and date each map names.
  `gallery/cards/<slug>.json` is a short "How it decides" card (contract `aop-decides-card/v1`, which
  another site vendors, so a shape change is a v2 bump, never a silent edit).
- `design/`: the site's four layout stylesheets, the display font carried as base64 text, and its licence.
- `scripts/check-staged-secrets.mjs` + `.githooks/pre-commit`: refuses a commit when the scanner
  finds a secret shape it knows on a staged added line. It skips lines with an allowlist marker and
  some placeholder shapes, and lets the commit through if git cannot be read. Turn it on in your clone with `git config core.hooksPath .githooks` (running
  `npm install` does this through `prepare`). `--history <days> --selftest` proves it can go red.
  CI also runs `--range <before>..<after>` on pushes to `main` and on pull requests: it reads the
  lines each commit in the range adds, and does not read merge-resolution diffs.
- `LIMITS.md`: what the artifacts do not do (it began as the README's limits section).
- `OPS-SNAPSHOT.md`: dated measurements. Do not edit a number in it without re-measuring it and
  saying how; a changed figure with no query behind it is the failure the file exists to avoid.
- `SELF-AUDIT.md`: a prompt users hand to their own agent. `test/self-audit-prompt.test.mjs` pins
  its shape (the prompt is one fenced block) and the one line it asks the agent to print verbatim.
- `CHANGELOG.md`: changes that matter to anyone who vendors a file. Add an entry when a change touches a vendored file (a card, a page, a stylesheet).

## Generated files

Edit the source, then run the generator. Each has a check that `npm test` (or the named command) runs.

| Output | Generator | Source | Check |
|---|---|---|---|
| `gallery/<slug>/card.html` | `node scripts/render-decides-card.mjs gallery/cards/<slug>.json gallery/<slug>/card.html` | the card JSON | `test/decides-card.test.mjs`; the script takes `--check` |
| `gallery/findings.html` | `node scripts/render-findings-page.mjs` | `gallery/findings.md` | `test/findings-page.test.mjs`; `--check` |
| `patterns/<slug>.html` (the slugs in `PAGES` in the script) | `node scripts/render-pattern-pages.mjs` | `patterns/<slug>.md` | `test/pattern-pages.test.mjs`; `--check` |
| `design/plan-c.css`, `gallery.css`, `card.css`, `map.css` | `node scripts/build-design-variants.mjs` | the script, the base64 font, and the seat counts `index.html` prints (they feed `plan-c.css`) | `test/design-variants.test.mjs`; `--check` |
| `sitemap.xml` | `node scripts/build-sitemap.mjs` | the tracked `.html` files minus `NOT_PAGES` and `EXCLUDED`, dated from git history | `test/site-floor.test.mjs` checks shape, URL set and that dates are valid; `--check` compares the dates, in a full clone only (CI's test job clones at depth 1) |

`render-pattern-pages.mjs` and `build-sitemap.mjs` have no `--help` and do not refuse unknown
arguments; read the usage lines at the top of each file before running one.

No script in this repository generates the map pages (`gallery/<slug>/index.html`, and
`gallery/openhands/edition-1/index.html`). A change to a map page's words follows the `gallery/` rule above.

## The site

GitHub Pages serves `main` as plain files (`.nojekyll`). `docs/SCREENS.md` lists every page.

- Keep at the root: `index.html`, `sitemap.xml`, `.nojekyll`, and `google45610b69cae7202a.html`
  (Search Console's verification file, served byte for byte; deleting it ends the verification).
- Every served `.html` page carries a canonical tag, and `sitemap.xml` lists every page except those in
  `EXCLUDED` in `scripts/build-sitemap.mjs` (`test/site-floor.test.mjs` checks both). The verification
  file is not a page: it is in `NOT_PAGES` and carries neither.
  After a change to a page's words, commit the page first (the builder refuses uncommitted `.html`
  changes), then run `node scripts/build-sitemap.mjs` in a full clone and commit `sitemap.xml`. It reads
  each page's git history, so it is slow (one `--check` run took 51 seconds on 2026-12-24); run it on its own.
- Pages deploys on push without waiting for CI, so run `npm test` before pushing to `main`.

**Changing a map's count** (a seat or row total): update the map page and every summary that repeats
the number. `git grep` the old number to find them; `README.md`, `gallery/README.md`, `index.html`,
`gallery/index.html`, `gallery/findings.md` and the card JSON have all carried such counts. Re-render
the card if its JSON changed, and re-run `build-design-variants.mjs` if a seat count in `index.html`
changed (those counts draw `design/plan-c.css`).

## Commands

```sh
npm test                                                   # node --test; zero dependencies, no install step
python lib/secret_redaction.py                             # Python self-check, 3.10 floor
CHECK_LINKS=1 node --test test/skill-references.test.mjs   # network: every URL in the CS329A skill's papers.md and lectures.md must resolve; a 429 is listed as "could not check" (cog-ops-map's URLs are not checked)
```

CI (`.github/workflows/tests.yml`) runs the first on Node 20, 22 and 24, the other two once each, and
the secret scan (self-test, then the pushed range).
The README's Node version claim is that matrix; widen the matrix before widening the claim.

## The house contract for `lib/`

A new library, or a change to one, should leave it:

- **one pure file, zero dependencies:** stdlib only, no install step;
- **explicit about failure posture:** fail-soft or fail-closed, stated in the file and pinned by a
  test, never left to whatever an exception happens to do;
- **honest about its limits:** what it deliberately does not catch is written down and asserted as a
  test named `LIMIT: …` (most test files already carry some), so a later "fix" that silently widens
  behaviour goes red.

Not every existing file meets all three yet. Bring the one you touch up to it; do not reformat the rest.

Do not add a dependency, a build step, or a secret to any workflow. Every external action is pinned
to a full commit SHA with a version comment (`test/workflow-pins.test.mjs` checks the shape, not
that SHA and comment correspond); `.github/dependabot.yml` checks weekly and proposes pin bumps
by PR, and watches nothing else. A bump PR can run the proposed action in CI before human review. CONTRIBUTING.md explains why the
workflow's read-only posture is a property to keep.

## Traps

- **Line endings.** `.gitattributes` pins `*.md` to LF. The skill-references and cog-ops-map skill
  tests parse frontmatter with an LF-only pattern (the cog-ops-design test converts CRLF first). If
  either reports a missing frontmatter block on a file you did not touch, check the file's line
  endings: a CRLF checkout causes it. Renormalize the file; do not loosen the test.
- **Tests are the spec.** When a test and the code disagree, find out which one is wrong before
  changing either. Several tests exist to pin a boundary (a byte budget, an off-by-one) that an
  "obvious" simplification would move.
- **IDs you cannot look up.** Some short IDs in comments and commit messages refer to private tracker
  items, and some comments refer to checks kept outside this repository. Nothing here resolves them;
  leave them in place.
