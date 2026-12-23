# Start here

A map of this repository for someone opening it cold. The working rules for an agent are in
[`AGENTS.md`](../AGENTS.md); this page says where things are.

## Read these first

1. [`AGENTS.md`](../AGENTS.md): what each part is, which files are generated, the site's rules, commands.
2. [`README.md`](../README.md): what the repository offers its users, and every library, pattern and skill in a table.
3. [`LIMITS.md`](../LIMITS.md): what the libraries do not do, with pointers to the skills' and protocols' own limits.
4. [`CONTRIBUTING.md`](../CONTRIBUTING.md): the policy for outside pull requests and why CI is read-only.
5. [`docs/SCREENS.md`](./SCREENS.md): every page the hosted site serves, and its state.

## Folders

| Folder | Holds |
|---|---|
| `lib/` | single-file libraries, one test each in `test/` (the Python file checks itself) |
| `test/` | `node --test` suites; `test/fixtures/` holds a frozen copy one test compares against |
| `patterns/` | written protocols (`.md`); three also have a generated `.html` page |
| `skills/` | three Agent Skills, each a `SKILL.md`; two also have a `references/` folder |
| `gallery/` | maps of other projects' agent code: `<slug>/index.html` (the map), `<slug>/card.html` (generated from `cards/<slug>.json`), `findings.md` and the page generated from it, `findings.html` |
| `design/` | the site's stylesheets (generated), the display font as base64 text, its licence |
| `scripts/` | the generators named in `AGENTS.md` and the staged-secret scanner |
| `docs/` | this page, `SCREENS.md`, and `housekeeping-ledger.md` (small dated cleanup items) |
| `.claude-plugin/` | the Claude Code plugin manifest that ships the skills |
| `.githooks/`, `.github/` | the pre-commit secret scan, CI, issue templates, Dependabot |

Four site files sit at the root: `index.html` (the site's front page), `sitemap.xml` (generated),
`.nojekyll`, and the Search Console verification file. The site is published from the root, so they
stay there.

## Where reports land

There is no reports folder. Published measurements are in `OPS-SNAPSHOT.md` and `gallery/findings.md`.
Private records stay gitignored.
