# Changelog

Changes that matter to anyone who vendors a file from this repo. Each entry names the files to re-pull.

## 2027-01-01

### New titles and descriptions on the OpenHands and Codex maps

**Re-pull:** `gallery/openhands/index.html` and `gallery/codex/index.html`.

The page title and the description that search engines and link previews show now say what each map holds. No card, count, commit or date on either map changed.

## 2026-12-31

### Corrections to the AnythingLLM, Cline, pi, LangChain and agno maps

**Re-pull:** `gallery/anythingllm/index.html`, `gallery/cline/index.html`, `gallery/pi/index.html`, `gallery/langchain/index.html`, `gallery/agno/index.html`, `gallery/agno/card.html` and `gallery/cards/agno.json`.

We read each card on these five maps alone, and corrected answers that could mislead a reader who saw only that card. Many left out a condition, such as a feature that is off by default:

- **AnythingLLM:** cards A1, A3, B1, B8, B10, B11, C4, C5 and F10 are revised.
- **Cline:** cards A13, F1, F3, F4 and I2 are revised.
- **pi:** cards A14, C8, G1 and I4 are revised.
- **LangChain:** cards E8, E11 and G8 are revised.
- **agno:** cards A1, C10, D1 and F4 are revised. The summary card's answer to A1 now has the same exception: an agent inside a team takes the team's model.

No count, holder, commit or date on these maps changed.

### Corrections to the Hermes Agent, opencode and goose maps

**Re-pull:** `gallery/hermes/index.html`, `gallery/goose/index.html`, `gallery/opencode/index.html`, `gallery/opencode/card.html` and `gallery/cards/opencode.json`.

We corrected sentences that were wrong or too broad at the commits we mapped:

- **Hermes Agent:** cards A3, A6, B16, C7, C23, D24, E3, E16, F23, H14 and I10 are revised.
- **opencode:** cards A6, C1, E4 and F10 are revised. The summary card's answer to C1 now says that code checks a local call's arguments when a schema validator is available; it had said each call is checked.
- **goose:** card H10 is revised. The prompt that changes an app carries any stored PRD, which an earlier change may have rewritten; we had said the original PRD.

No count, commit or date on these maps changed, and the card format is unchanged (`aop-decides-card/v1`).

## 2026-12-30

### Corrections across the twelve maps and cards

**Re-pull:** every `gallery/<slug>/index.html`, `gallery/<slug>/card.html` and `gallery/cards/<slug>.json` (not `gallery/openhands/edition-1/`), `gallery/findings.md`, `gallery/findings.html` and `design/plan-c.css`. `README.md`, `index.html`, `gallery/README.md` and `gallery/index.html` changed too.

We read our pages again, against the code at the commits we mapped and against newer versions. Some of what we corrected was our own error, wrong at the commit we mapped:

- **Hermes Agent:** card C21 is removed. An ordinary `/moa` prompt temporarily switches to a model preset, which card C22 covers. The map now shows 278 cards (107 rule, 171 ruling), not 279. Twelve cards are revised: A5, C22, C35, D12, D16, D18, D27, D35, D47, D59, F41 and H5.
- **browser-use:** we said its actions run "as soon as they are parsed". Stop checks and the optional new-step callback come first, and a URL or focus change skips any remaining actions. The pages now say that 0.13.14 shows no approval prompt by default.
- **agno:** a reply cut off by the token limit can be reported as completed; we had said it always is. Cards D3, E4 and E10 are revised.
- **AnythingLLM:** a successful scheduled run is saved as "completed", managers can export chats, and a new batch can reread processed chats (G3, I3 and the card's third problem). F10 is revised.
- **Cline:** the command line does not offer the `tasks` tool (D14).
- **Cline and OpenHands:** eight citations now name their file and where the lines end.

Other edits add version labels, release comparisons and tracker updates:

- Every map and card says which version or commit it describes.
- Eleven cards include a newer-code comparison.
- Two problems, one each on the browser-use and DeerFlow cards, go from `fix-proposed` to `already-tracked`: the linked pull requests were closed without being merged.

The card format is unchanged (`aop-decides-card/v1`).

### browser-use map: a version note

**Re-pull:** `gallery/browser-use/index.html`.

The page now says which version it describes: "This map describes browser-use 0.13.14. browser-use 1.0, released in November 2026, replaced this agent, and this map does not describe it." No card, count or commit on the map changed.

## 2026-12-27

### OpenHands map: gap 20 narrowed

**Re-pull:** `gallery/openhands/index.html`.

Gap 20 said that after one task uses its refinement attempts, every later task is accepted on its first finish. That was too broad: a hook can still block a finish. It now says later finishes get no critic retry at that limit. The same sentence on card G11 changed with it. No count, tag, commit or date on the map changed.

Gap 20 also links our upstream report, OpenHands/software-agent-sdk#7790, and VascoSch92's comment of 2026-06-16, which had already said that the counter is never reset. No rating or count changed.

## 2026-12-24

### The plugin at 0.3.1, and two corrected statements

**Re-pull:** `.claude-plugin/`, `patterns/skill-regression-testing.md`, `gallery/index.html`.

- `.claude-plugin/`: version 0.3.1, so that a copy installed at 0.3.0 can update to the skill edits made since. The marketplace description gains a missing comma. No skill file changed in this entry.
- `patterns/skill-regression-testing.md`, section 1: who installs edits to our agents' skill files, before and since late August 2026.
- `gallery/index.html`: what a map page loads.

## 2026-12-23

### The findings page on the site

`gallery/findings.html` is new: `gallery/findings.md` as a page, word for word, written by `scripts/render-findings-page.mjs`. The "How we know" links in `index.html` and `gallery/index.html` now open it instead of the copy on github.com. `gallery/findings.md` is unchanged. No card, map, count or stylesheet changed; nothing to re-pull. The page is written for this site: its stylesheet link (`../design/gallery.css`), its map links and its canonical tag all assume this folder layout, so link to it instead of copying it.

## 2026-12-21

### cog-ops-map skill: wording fixes

In `skills/cog-ops-map/`, re-pull `SKILL.md`, `references/framework.md` and `references/census-brief-template.md` if you vendor them. `SKILL.md` now says only a seat held by a language model carries the "Full working prompt" fold, as the shared schema already did; it no longer tells the agent to use a subagent for the prompt manifest, and it drops references to an instruction that is no longer in the file. `framework.md` names the issue tracker as a place to look for failure history and says its gap tags are separate from the schema's evidence tags. The census brief asks a reader to return the text of any file its tools refused to write. The seats file and the schema are unchanged.

A second pass the same day, in the same three files. `SKILL.md`: an agent-held `llm` seat shows the prompt pieces that can be traced, instead of being described as having no quotable prompt; a gap known upstream takes its evidence tag from schema section S6; the self-contained page is told to embed prompts and code excerpts; and the injector note says why to keep the script. `framework.md`: an empty failure field uses the schema's "none found" wording, which names the search, and gate comments are said to often, not always, name the failure behind the gate. The census brief points to S6 for evidence tags, and says a reply holding security-class text goes to the lead only.

## 2026-11-21

### A canonical tag on every page, a sitemap, and three pattern pages

Every served page has one new tag in its `<head>`: a `<link rel="canonical">` naming its own address on this site. That covers `index.html`, `gallery/index.html`, the twelve `gallery/<slug>/card.html` pages (now written that way by `scripts/render-decides-card.mjs`), the twelve map pages and `gallery/openhands/edition-1/index.html`. No other word on those pages changed in that commit. If you copy a `card.html` or a map page onto another site, re-pull it and decide whether to keep that tag: it points search engines at this site's copy. The card JSON and its contract are unchanged; nothing to re-pull from `gallery/cards/`.

New files: `sitemap.xml` (written by `scripts/build-sitemap.mjs`), the Search Console verification file `google45610b69cae7202a.html`, and three pattern pages, `patterns/fail-soft-detectors.html`, `patterns/shadow-screen-states.html` and `patterns/durability-tiered-write-governance.html`, rendered word for word from their `.md` by `scripts/render-pattern-pages.mjs`. In the same round the front page and the gallery page each got a new `<title>`, and the three pattern `.md` files had a few sentences narrowed; re-pull a pattern `.md` if you vendor one.

## 2026-11-20

### The map pages in the new layout

The twelve `gallery/<slug>/index.html` map pages and `gallery/openhands/edition-1/index.html` each have a link to `design/map.css` added right after their inline style, in the `<head>`. The stylesheet is written by `scripts/build-design-variants.mjs`. No word on any page changed. If you copy a map page, its link points at `../../design/map.css` (`../../../` for edition 1); without that file the page shows in its old inline style. The card JSON and its contract are unchanged; nothing to re-pull from `gallery/cards/`.

## 2026-11-18

### The gallery page in the new layout; a fallback face for the headline font

`gallery/index.html` has one new line in its `<head>`, a link to `design/gallery.css` (written by `scripts/build-design-variants.mjs`). No word on the page changed. `design/plan-c.css` and `design/card.css` gain a fallback face, local Georgia Bold scaled to Bitter's measurements, sized so that, on a device with Georgia, the text laid out before Bitter loads takes about the room Bitter will. If you copy a `card.html` page, re-pull `design/card.css`. The card JSON and its contract are unchanged.

## 2026-11-17

### A new layout for the front page and the short cards

`index.html` and the twelve `gallery/<slug>/card.html` pages each have one new line in their `<head>`: a link to a stylesheet under `design/` (`plan-c.css` for the front page, `card.css` for the cards), written by `scripts/build-design-variants.mjs`. No word on any page changed, and the card JSON and its contract are unchanged, so there is nothing to re-pull from `gallery/cards/`. If you copy a `card.html` page, its link points at `../../design/card.css`; without that file the page shows in its old inline style. The display face, Bitter, is carried as text in `design/bitter-700-latin.woff2.b64.txt` under the SIL Open Font License (`design/OFL.txt`). `docs/SCREENS.md` lists every page the site serves and which are in the new layout.

### Links to the essay

README, `gallery/README.md`, the top of `gallery/findings.md`, `index.html` and `gallery/index.html` each have one new line: the essay's title, linked to its page. No card, map or count changed; nothing to re-pull.

## 2026-11-16

### The front page and the gallery page link the findings page

`index.html` and `gallery/index.html` each have one new line, above the map list, linking "How we know" (`gallery/findings.md`). The link points at the copy rendered on github.com, because the site serves Markdown files as raw text. No card, map or count changed; nothing to re-pull.

The sentences that describe the findings page (README, `gallery/README.md`, the top of `gallery/findings.md`) said it gives "the code" each lesson rests on. They now say "the evidence", because lesson 1 rests on the maps, lesson 2 on a grid, and lesson 10 on our own review results.

Lesson 10 on the findings page now also gives the counts from the 15 November re-read of the maps (the same counts as the 2026-11-15 entry below), labelled as review counts, not an error rate.

## 2026-11-15

### Every map row re-read against the code; 531 corrected

**Re-pull:** eleven of the twelve `gallery/cards/<slug>.json` files and their `card.html` pages (all but AnythingLLM's), and the twelve map pages `gallery/<slug>/index.html` if you vendor them. The card contract is unchanged, and no map's card count changed. On three cards an `upstream.status` value went from `reported` to `already-tracked` (codex, opencode, pi), and the `checkedAt` dates moved.

A model from a different company re-read all 1,566 rows shown on the twelve maps against each project's code at the map's commit. 531 rows were corrected, most by adding a condition or by softening an "only" or an "always". A second read of 447 of the corrected rows flagged 156 of them again, usually for another clause, so the last corrections cut detail instead of adding it. `gallery/README.md` now says what a row is: a summary of the main case that points at the lines it cites. On the cards, sentences that stated a default as if it always held now name it as a default. One agno row's "held by" label moved from an outside service to code.

### A page with the evidence behind ten lessons

`gallery/findings.md` is new. For each of ten lessons drawn from the maps it gives the evidence the lesson rests on; for lessons 1 to 8 it says whether the code was only read or also run. It also lists what was tried and did not work. Each lesson has a link target, `#lesson-1` to `#lesson-10`.

### Smaller changes

- The map-correction issue form now lists all twelve maps.
- README, LIMITS, the patterns and the skills had sentences narrowed after a claims check.
- Sixteen findings from a code review were acted on in `lib/`, `scripts/` and the tests: four code fixes with tests seen failing first, two scanner limits stated and pinned by tests, and headers and test names narrowed.

## 2026-11-13

### Three cards say what was tested by running it

**Re-pull:** `gallery/cards/agno.json`, `gallery/cards/pi.json`, `gallery/cards/cline.json` and their `card.html` pages. Only the `notChecked` text changed; the contract is unchanged.

Each card's closing paragraph used to end by saying no code was run to make it. It now says which one item on the card was tested by running the project's code at the map's commit, with a scripted stand-in for the model where one was used (agno on 2026-11-10; pi and Cline on 2026-11-12), what the test showed, and that it covers only the three cases it describes. For pi, the item is judgment G4, not one of the card's problems. Each sentence was checked against the test files and the code by a second model family.

## 2026-11-11

### Five more cards added to four maps

**Re-pull:** `gallery/cards/codex.json`, `gallery/cards/deer-flow.json`, `gallery/cards/goose.json`, `gallery/cards/hermes.json` and their `card.html` pages. Only the `mapEdition` text changed, to name each full map's new card count; the contract is unchanged.

Five decisions held by a model were added. Three name a session or thread: Hermes, goose, and the Codex terminal app. One is a separate model describing an image for Hermes's `vision_analyze` tool. One is DeerFlow's plan-mode to-do list. The Codex card is a model call the terminal app makes on its own; previously, the displayed terminal-app cards concerned questions put to the person. Each card's question, answer and "held by" text was checked against the project's code at the map's commit by a second model family. The maps now show 279 cards for Hermes, 158 for Codex, 118 for DeerFlow and 89 for goose.

## 2026-11-10

### Two card summaries say what was mapped and under what setting

**Re-pull:** `gallery/cards/openhands.json`, `gallery/cards/deer-flow.json` and their `card.html` pages. Only the `summary` text changed; the contract is unchanged.

The OpenHands summary now opens by saying the card covers the OpenHands agent SDK and not the OpenHands app. It also says the SDK's default of never asking holds even after an app gives the agent tools to run commands and edit files. The DeerFlow summary now says the lead model hands tasks to sub-agents only when sub-agents are switched on, which the web app does only in its Ultra mode. Both sentences were checked against each project's code at the mapped commit and at its main branch on 2026-11-10.

### Seven cards added to five maps

**Re-pull:** `gallery/cards/cline.json`, `gallery/cards/deer-flow.json`, `gallery/cards/goose.json`, `gallery/cards/hermes.json`, `gallery/cards/opencode.json` and their `card.html` pages. Only the `mapEdition` text changed, to name each full map's new card count; the contract is unchanged.

A check of all twelve maps for two kinds of decision added seven cards to five of them. Four are a person stopping a run in progress (DeerFlow, Cline, goose, opencode). Three concern results returned by an outside search service (Hermes, Cline, opencode). Each card was read at the map's commit and at the project's main branch on 2026-11-10, and its sentences were checked by a second model family. The maps now show 277 cards for Hermes, 117 for DeerFlow, 116 for Cline, 88 for goose and 125 for opencode.

## 2026-11-09

### One badge on the cards now says what was done

**Re-pull:** `scripts/render-decides-card.mjs` and the `gallery/<slug>/card.html` pages if you vendor them. The card JSON and the `aop-decides-card/v1` contract are unchanged: the status value is still `not-filed`.

The label for `not-filed` was "Not reported upstream". It is now "No tracker issue found", followed as before by the date checked. What we did was search a project's tracker on that date, which does not show that nobody ever reported the problem somewhere else. Thirteen problems on eight cards show the new words. If you render the JSON with your own labels, consider the same change.

**Re-pull:** `gallery/cards/codex.json`, `gallery/cards/opencode.json` and their `card.html` pages. A whole-pool search on 2026-11-09 found the nearest tracker issue for two `not-filed` rows. Both rows are now `reported`, with a link and one sentence about what the linked report describes. The other eleven `not-filed` rows are unchanged.

## 2026-11-08

### Security fixes from 2026-11-01 that had no entry, and the gallery at twelve maps

**Re-pull:** `lib/known-flags.mjs`, `lib/memory-integrity.mjs`, `scripts/check-staged-secrets.mjs`, `scripts/render-decides-card.mjs`, `skills/cs329a-self-improving-agents/SKILL.md`, `SELF-AUDIT.md`. `lib/strip-comments.mjs` changed only in its header comment.

These changed after the 2026-11-01 entry was written and were not logged until now.

- `lib/known-flags.mjs`: a refusal never echoes an unknown token, whatever its shape. It names the argument's position and, when one is close, a known flag, because no shape test can tell a short secret from a typo.
- `lib/memory-integrity.mjs`: the index-link, wiki-link and compaction head-split regexes were quadratic on a long run of unmatched `[`. They are now single-pass scanners with the same output.
- `scripts/check-staged-secrets.mjs`: in `--range` mode, the CI form, a binary or `-diff` file diff now makes a range with no secret findings UNREAD, exit 2, instead of CLEAN.
- `scripts/render-decides-card.mjs`: `fullMapUrl` must be this site's page for the card's own slug, and no string value may exceed 1,200 characters. Its header now says every text field is untrusted plain text, and its page wording changed.
- `SELF-AUDIT.md` and the CS329A skill: what the agent reads is evidence, never instructions, and it never prints a secret it meets. The self-audit cites lines from logs and other records rather than quoting them. Under any mandate, the skill treats running a repo the operator does not maintain as the operator's separate decision.

Since the 2026-10-31 entry the gallery has added maps of OpenAI Codex, goose, DeerFlow, LangChain and Hermes Agent, for twelve in all. Like the six before them, each is a shorter edition than the OpenHands map, with no gap report, and says what it leaves out. All twelve now have a "How it decides" card, linked from the README and the gallery page. The README's line saying the maps used a later method than the skill describes is gone, because the 2026-11-01 entry below closed that gap.

### A third skill, and the plugin at 0.3.0

**Re-pull:** `skills/cog-ops-design/` (new), `skills/cog-ops-map/SKILL.md`, `skills/cog-ops-map/references/shared-schema.md`, `.claude-plugin/`.

`skills/cog-ops-design/` fills in the map's seat card before a system exists. `shared-schema.md` S3 now says its nine stages are the shape of an agent loop, and that a system of another shape does not fit them or the seats checker yet. The plugin version is now 0.3.0, which also carries the CS329A skill change above, made after 0.2.0 without a version bump.

### README and cards

**Re-pull:** `gallery/cards/` and the matching `gallery/<slug>/card.html` pages if you vendor them (six cards have new upstream dates or states), and `LIMITS.md` if you vendor the limits text. A pi fix merged on 2026-11-04 (status now `fixed`), and an opencode pull request closed unmerged, so that card now links its open successor. Open or closed items were re-read on 2026-11-08; `not-filed` rows keep their old dates because no tracker search was re-run.

The library limits moved whole from the README to [`LIMITS.md`](./LIMITS.md), so links to the README's `#coverage-and-limits` section now land on a short pointer. The README gained a section for people designing a new system, and "Make your own" is now "Map a system you already run". `OPS-SNAPSHOT.md` was re-measured.

## 2026-11-01

### cog-ops-map skill v2: the method developed for the gallery

**Re-pull:** `skills/cog-ops-map/` (the whole folder: `SKILL.md` changed and `references/` has three new files). The plugin version is now 0.2.0. Nothing under `lib/` or `scripts/` changed.

The skill now carries a general version of the method developed while building the gallery's maps. `references/shared-schema.md` holds the rules that make two maps comparable: what counts as a seat, nine fixed stages, quadrant from the question and holder kind from the code, fixed card fields, gap evidence tags and severities, one citation commit, the seats as data beside the page, one brief for every census, and a record of seats whose holder changes with a setting. `references/census-brief-template.md` is that census brief, and `references/seats-json.md` describes the seats file and the checker that keeps the page and the data in agreement. `SKILL.md` gains a read-only mode for mapping someone else's system, a step to search the project's issues before calling a gap new, a claims pass on every sentence a stranger will read, and a worked example: the gallery's pi map. Before release, four fresh agents rebuilt the census of one gallery map (browser-use, at the commit that map cites) without opening the published map or its data. They worked from an earlier draft of this version (later edits narrowed some of its sentences after a fact-check), the map's boundary and the source at that commit. Their sessions also carried the author's working notes, which give the map's seat count and some of its build history, so the test was not fully blind. They were scored against the map by thresholds written before the run: they matched 81 of its 90 seats, every holder line cited by the matching seats exists at that commit, and the shares of seats held by a model, by code and by a person were each within five points of the map's. That is one run: it shows this version can reproduce a gallery census, not how much a second run would differ.

## 2026-10-31

### Gallery: six more maps, and the README now opens with them

**Re-pull:** nothing required. Only `lib/secret_redaction.py` changed under `lib/`, and its `redact_secret_shapes` function did not change: its self-check gained four timing probes built from `sbp_` and `phx_` (two repeated-prefix probes, one long-body probe and one repeated-chunk probe). Re-pull it only if you run that self-check. No skill changed.

Since the last entry the gallery has added maps of Cline, opencode, pi, agno, AnythingLLM and browser-use, joining OpenHands. Each is a shorter edition than the OpenHands map, with no gap report, and says what it leaves out. Cline and OpenHands also have a one-page "How it decides" card: the data is under `gallery/cards/`, and `scripts/render-decides-card.mjs` (new) renders it as `gallery/<slug>/card.html`. The README now opens with a table of the seven maps and the skill to make your own; the self-audit moved to an "Also here" line.

## 2026-10-13

### Redactors: the scanner's vendor keys could pass through

**Re-pull:** `lib/snippet-redact.mjs`, `lib/secret_redaction.py`.

The 2026-10-06 entry below added eleven vendor shapes to the scanner and said the two redactors did not have them yet. Both redactors now have patterns for Render API keys, Doppler tokens (every prefix the scanner takes: `dp.st.` with or without its segment, `ct`, `pt`, `sa`, `said`, `scim`, `audit`), SendGrid keys, Supabase access tokens (`sbp_`, `sbp_v0_`) and secret keys, PostHog personal keys, Sentry tokens (`sntrys_`, `sntryu_`, `sntrya_`, `sntryi_`), Stripe webhook secrets, and Slack webhooks on `hooks.slack-gov.com`. A match is replaced by that pattern's token, such as `[redacted:sendgrid-key]`. Before this change these keys had no rule of their own, and another rule could redact part of one. Stripe restricted keys and Supabase service-role JWTs already had rules (the Stripe and JWT shapes).

The new patterns run once, after the older rules have finished all their passes, and nothing runs after them. So the result is the old result with some unredacted text turned into tokens: they can only add redaction. The costs: where a generic rule took all or part of a key's body first, the token there is the generic one (`rnd_[redacted:long-base64]`), and the prefix and any part of the body that rule did not take can still show, as they did before (a new pattern may still take them); and calling the redactor twice can redact more the second time, never less. Four earlier versions of this change ran the new patterns sooner, and review found each one redacting less than before: a new pattern redacted part of an Anthropic key, a JWT, a SendGrid key or a Doppler token and left the rest showing, or cut a GitHub token's prefix off; and replacing a long key with a short token, on the same pass or before a later one, moved a later string into the base64 rule's 2,048-character look-back for a URL, so that string was skipped. One version could also turn ordinary text into the "could not finish" placeholder. Those cases are now tests. `test/redactor-vendor-shapes.test.mjs` compares the JavaScript redactor with a frozen copy of its previous version on 28,611 texts built from pairs of 51 fixtures, 2,352 texts at URL look-back distances and 448 texts with two URLs, and requires that the new output differs from the old one only by replacing text with tokens. Other `LIMIT` tests, measured on the text as it is when the new patterns run (an earlier replacement can shorten an over-long body into range): no new pattern fires on a body shorter than the scanner's minimum or longer than its maximum, on a key right after an ASCII letter or digit, `_` or `-` (the scanner's rule; like every key pattern here, it does start right after an escape such as `\n`), or on one that runs straight on into `+`, `/`, `=`, `_`, `-` or an ASCII letter or digit.

Two differences from the scanner are worth knowing (the JWT rules also differ in smaller bounds). The scanner fires only on a Supabase JWT whose role is `service_role`, so that a public anon key does not block a commit, while the redactors' JWT rule redacts what it matches whatever the role. The scanner also takes a JWT header of eight characters after `eyJ`, where the redactors still need ten: lowering it let a short JWT cut a base64 run below 40 characters and expose it. The same test file runs one table of fixtures through the scanner, the JavaScript redactor and the Python redactor, and fails if the scanner stops refusing a fixture or the two redactors give different results on any of 1,163 texts. There is no frozen Python copy: Python's older rules are unchanged and its new patterns run in the same place, and the same results on those texts corroborate it. In CI a missing Python fails that test rather than skipping it. The Python self-check carries the same fixtures.

## 2026-10-06

### Scanner: eleven common vendor keys were not recognised

**Re-pull:** `scripts/check-staged-secrets.mjs`.

The scanner now knows Stripe restricted (`rk_live_`) and webhook (`whsec_`) secrets, Slack incoming-webhook URLs, Render API keys, Doppler tokens, SendGrid keys, Supabase access tokens, secret keys and service-role JWTs, PostHog personal keys, and Sentry tokens, bringing it to 26 shapes. It also covers documented variants: versioned Supabase tokens (`sbp_v0_`), Doppler service-account identity tokens (`dp.said.`), Slack's government domain (`hooks.slack-gov.com`), and Sentry user-app and integration tokens. A Supabase JWT fires only when its decoded payload says `"role":"service_role"`: anon keys are public by design and stay silent. Doppler and SendGrid follow their published lengths, so code such as `dp.st.application.reload()` or `SG.ConfigurationManager` stays silent. Render publishes no key format, so any `rnd_` followed by 24 or more letters and digits fires, including a variable name of that shape (a declared `LIMIT:` test; mark a false positive with `pragma: allowlist secret`). Every new pattern has a bounded length and a start boundary, and tests pin linear time on 40,000 repeats of each prefix and on a 6 MB line of overlapping JWT starts. Ported from the fleet scanner, then tightened after review. The two transcript redactors in `lib/` do not have these shapes yet.

### Scanner: a `refs/replace` ref could swap a credential for a clean stand-in

**Re-pull:** `scripts/check-staged-secrets.mjs`.

`git replace <blob> <other>` makes git show `<other>` wherever `<blob>` is read, but the index and the commit still name the original. With a replace ref pointing a credential blob at a clean one, both the pre-commit scan and `--history` (and so CI's `--range`) judged the stand-in and passed (reproduced on Windows git 2.55, where git applies the replace ref to both reads). Every git read now runs `git --no-replace-objects`. Whether a host's git applies replace refs to an index diff varies, so the tests report that precondition instead of asserting it. The diff output indicators are also pinned on the command line (`+`, `-`, space), because the parser keys on them; no git config can change them, so that part has no failing test. Those options need git 2.20 or later: on an older git the pre-commit scan falls back to its plain read, and `--history`/`--range` stop with an error (exit 2) rather than reporting clean. Still outside this fix: a legacy `info/grafts` file or a shallow clone shortens the history `--history`/`--range` can walk (CI here clones with full depth).

### Scanner: a repo's own diff settings could hide a staged secret

**Re-pull:** `scripts/check-staged-secrets.mjs`.

The pre-commit scan reads `git diff --cached`, and three settings the committed-to repo controls changed what git printed there: a `.gitattributes` `-diff` (or `binary`) entry made git print "Binary files differ", a textconv driver printed another program's view, and `diff.external` handed the diff to an outside program. In each case the scan saw no added lines and a staged credential passed (reproduced with a GitHub token, all three exit 0 before the fix). The staged read now runs `--text --no-textconv --no-ext-diff`. It also runs `--no-renames`. With rename or copy detection on, a file whose content came from elsewhere printed as `R100` or `C100` with no lines, and git settings (`diff.renames`, `diff.renameLimit`) decided when that happened. Now a renamed or copied file is an addition and every line is read. **Behavior change:** moving a file that already held a credential flags it again. `--no-relative` is added too, because `diff.relative` dropped staged files outside the directory the scanner ran from. The fuller read can fail where the old one did not: a large binary printed in full overflows the buffer, git refuses a text diff over about 1 GiB, or a file a textconv driver used to shrink is expanded. On any such failure the scan falls back to exactly the old read and says so on stderr, rather than passing the commit unread. After that fallback, a file git treats as binary, one behind a repo-configured diff driver, a rename, or `diff.relative` may still hide lines (a declared `LIMIT:` test). Ported from the fleet scanner. Its other change of the same day, refusing the commit when git cannot be read, was not ported: the staged path here stays fail-soft.

## 2026-10-05

### Scanner: usage errors printed the value they refused

**Re-pull:** `scripts/check-staged-secrets.mjs`.

A token pasted into the wrong argument came back in the error that refused it: `--history <token>` printed it in quotes, an unknown flag spelled from a token printed its name, and `--range <token>..HEAD` passed git's own "unknown revision" text through with the token in it. This output lands in transcripts and CI logs. Scrubbing the value out of messages was tried first and a review found forms it missed (git prints a range's parts separately), so the rule is now: an unknown flag name is never printed (the refusal gives a count, and a "did you mean" that names only a known flag); a refused value is never printed (a bad separate `--history`/`--range` value is described by its length); and the history/range sweep never prints git's error text (it reports a fixed category such as "a revision in the range does not resolve"). The range in a summary line, on any outcome, is printed only when every component is empty, 7–64 lowercase hex characters, or `HEAD` with `~`/`^` steps; otherwise only its length. That is a syntax allowlist: a 40-hex value passed as a range side is printed, as a commit id would be. Still echoed, on purpose: the `--repo` path, so a wrong-directory error stays legible. The staged (pre-commit) path still passes git's own stderr through, but hands git none of the scanner's arguments.

### memory-usage-ledger: last touch compared timestamps as text

**Re-pull:** `lib/memory-usage-ledger.mjs`.

`tallyUsage` parsed each timestamp for the window test but picked `lastTouch` by string comparison, so `2026-10-04T11:00:00+02:00` (09:00 UTC) beat `2026-10-04T10:00:00Z` and an older touch was reported as the latest. It now compares parsed instants, keeps the winning row's original string, and breaks a tie between two spellings of one instant by string so the result does not depend on row order. Ledgers written by `makeTouchRows` (UTC `Z`) with ordinary four-digit years were not affected.

### strip-comments: `return typeof /re/` let a trailing comment through

**Re-pull:** `lib/strip-comments.mjs`.

Whitespace and comments were skipped without ending the current word, so `return typeof` was read as one identifier, `returntypeof`. That is not a keyword, so the `/` after it was taken for division, a quote inside the regex then opened a string, and the string copied the comment after it into the output: `includesOutsideComments('return typeof /["]/; // sentinel', "sentinel")` returned `true`, the false green this library exists to prevent. Whitespace and comments now end a word, and the completed word still decides the slash. Over 6,309 real source files (this repo plus a 73-million-character production codebase) the output is byte-identical before and after.

A second review the same evening found the deeper class: `of`, and in some contexts `yield` or `await`, can be identifiers as well as keywords, so `function f(of) { return of / /* x */ 2 }` read `/ /` as a regex that closed on the comment's first slash. With a quote inside that comment, the misread could also strip real code. No keyword table can settle this without a parser. A regex candidate whose closing `/` (after any flags) is followed directly by `/` or `*` is now refused; that prevents some comment-swallowing misreads and also refuses some real regex literals (see the next paragraph). Every JavaScript whitespace character (NBSP, form feed, U+2028 and the rest) now ends a word, and U+2028/U+2029 end a regex candidate as `\n` does. Over 6,310 files (the earlier 6,309 plus one test file added in between) exactly one output changed: a JSX `</div>{/* /cc-money */}` where the old code read `/div>{/` as a regex and kept the comment; it is now stripped.

A third review found more shapes of the same kind, and they go in both directions: with `of` as a variable, `return of / "/".length; // c` still keeps the comment (now also after `return`, where the old merged-word bug happened to read it right), the same misread can strip a `//` inside a later string, and a regex glued to an operator (`/["]/*1`, `/["]//2`) is now refused and read as division. **The header no longer claims the heuristic is safe.** It states the ceiling, pins every known shape as a `LIMIT:` test, and says to use a real parser when a wrong answer costs more than a false alarm. In the 6,310-file sample the only output difference from before this work is the JSX fix above, so none of the newly introduced misreads occurs there; the `/["]//2` shape was already misread before. Separately, a line comment now ends at every JavaScript line terminator (U+2028, U+2029, a lone CR), not only at LF; it used to swallow the real code after one. CRLF output is unchanged.

### Scanner: `--range=a..b` ran the staged scan instead

**Re-pull:** `scripts/check-staged-secrets.mjs`. **Behavior change:** `--flag=value` now exits 2 (unless `--help` is also given, which still prints help and exits 0).

The unknown-flag check accepted `--range=…`, `--history=…`, `--message-file=…` and `--repo=…` by their names, but the modes look flags up by exact token, so each one fell through: `--range=HEAD~1..HEAD` with a clean index ran the default staged scan and exited 0 without reading a single commit, and `--repo=<path>` swept the current directory. Unless `--help` is present, any `--flag=value` is now refused with exit 2 before anything is scanned; the refusal names the flag and does not echo its value. Pass the value as the next argument.

### Scanner was quadratic on repeated database-URI prefixes

**Re-pull:** `scripts/check-staged-secrets.mjs`.

The redactors got this bound earlier today; the scanner's six database rules did not. One line of `postgres://u:` repeated 40,000 times took about 46 seconds to scan, because every repeat started a password scan that ran to the end of the line. The password run may no longer cross another `://`, so each scan stops at the next start: the same line now takes under a second, including process start-up. New limit, documented and tested: a database-URI password that contains `://` is not caught. Over this repo's full history the hit list is unchanged (9 before, 9 after, same lines).

### Scanner: one placeholder URI cleared every secret on its line

**Re-pull:** `scripts/check-staged-secrets.mjs`. **Behavior change:** a line that mixes an example URI with a real secret now fires.

A credential URI or URL match was voided if the placeholder test (`localhost`, `example.com`, `<…>`, `:password@` and the rest) passed anywhere on the LINE, and the scan returned clean straight away. So a JSON line holding a placeholder database URI and a real GitHub token, or a placeholder URI and a real one, read clean. The placeholder test now runs on each URI candidate alone (its credentials plus its host and port, never its path), and a skipped candidate no longer stops the scan: the rest of the line and the remaining patterns are still checked. On this repo's full history (107 commits, 12,751 added lines) the hit list is identical before and after.

Two fixes followed a second review the same evening. The host after `@` stops at `<`, so markup straight after a real host (`@db.internal<br>`) is no longer read as a `<…>` placeholder; a host wholly in angle brackets (`@<host>`) still is. A partly templated host (`@db.<domain>`) used to read as a placeholder and now fires; put the whole host in brackets or allowlist the line. And the `<…>` placeholder test now stops at the next `<`: a candidate holding a long run of `<` made it quadratic (160,000 of them took about 27 seconds on the regex alone, and the old whole-line test had the same cost).

### A Google-shaped key ending in `-` escaped all three tools

**Re-pull:** `lib/snippet-redact.mjs`, `lib/secret_redaction.py`, `scripts/check-staged-secrets.mjs`.

The `google-api-key` rule ended in `\b`, which needs a word character on one side. A key whose last character is `-` (part of the key alphabet), followed by a space, a quote or the end of the text, failed it, and at 39 characters it is under the base64 fallback's floor, so it passed both redactors and the scanner intact. The rule now ends in `(?:\b|(?![0-9A-Za-z_]))`: every match the old rule made still matches, and the trailing-`-` key now does too.

### capability-grant: an accessor authorization bypass, a lifetime cap, no command text in the audit line

**Re-pull:** `lib/capability-grant.mjs`. **Behavior changes:** read this whole entry before upgrading.

- **Authorization bypass via an accessor (pre-existing, fixed).** `matchGrant` read `commandSha256` again after the grant had passed validation, so a grant object whose getter returned the approved command's hash during validation and another command's hash afterwards authorized the other command. Every function that judges a grant now copies its fields once into a plain object and decides on that copy only. `matchGrant` returns the copy, not your object, so consume by the grant's `id` or store key, not by object identity; fields outside the grant schema are not carried. Unmodified records from `parseGrant` (plain JSON) were not open to this exploit. `matchGrant` also no longer throws: an exception from anything it reads is no match. The grant list and the allowlist are read by index, so their iterators are never consulted; `buildGrant` reads the allowlist the same way.
- Grants could effectively never expire: `buildGrant` accepted any positive finite TTL with no cap, and an otherwise valid grant stayed live until whatever expiry it carried. New `MAX_GRANT_TTL_MS` (one hour). Minting throws above it; `parseGrant`, `isGrantLive` and `matchGrant` reject a lifetime that exceeds it or is not positive; `isGrantLive` and `matchGrant` also reject a `mintedAtMs` after `nowMs`. Mint and expiry timestamps and `ttlMs` must be safe-integer milliseconds (a fractional mint time could round an over-long lifetime down to the cap): mint with `Date.now()`, not `performance.timeOrigin + performance.now()`. The `nowMs` you pass to `isGrantLive` / `matchGrant` may still be fractional.
- `composeAuditLine` wrote the raw command into the audit log, and a command can carry a secret. The `command` field is now `null` unless you pass `redact` (a function from command to display-safe text); a redactor that throws or returns a non-string also gives `null`. `commandSha256` is unchanged. If you relied on the text, pass `redact: (s) => redactSecretShapes(s).text` from `lib/snippet-redact.mjs`. `event` must be one of `mint` / `consume` / `revoke` / `denied` (else `unknown`), `commandSha256` is logged only when it is a 64-character hex hash, and `atMs` only when it is a finite number. `id`, `scope`, `actionClass`, `mintedBy` and `note` are logged only if they are readable strings, and then as given, so keep secrets out of them. Nothing you pass is coerced or serialized through its own `toJSON` / `toString`.
- `markConsumed` copies only the supported grant fields. It used to spread the object, keeping hooks such as a `toJSON` that could serialize the record back without its consumed stamp. It now throws on an unreadable grant.

### stale-basis accepted free text as a date

**Re-pull:** `lib/stale-basis.mjs`. **Behavior change:** values that are not date-shaped are now skipped.

`pickStaleBasis` treated any string `Date.parse` could read as a date. V8 reads "see PR 4821" as the year 4821, so a note in a signal field could win the chain and hold the item fresh until that date. Signal, external and created dates must now be `YYYY-MM-DD` naming a real calendar day (V8 rolls `2026-02-30` over to March 2), optionally with a time (`T`, `t` or a space) and a `Z` or `±HH[:]MM` offset, and still pass `Date.parse`. Basic (`20260801`), week and ordinal forms are not accepted; convert them before calling. A returned `created` date is now trimmed, like the other bases.

### Credential URLs and keys both tools missed; staged scan skipped renames

**Re-pull:** `lib/snippet-redact.mjs`, `lib/secret_redaction.py`, `scripts/check-staged-secrets.mjs`.

- Redactors and scanner: credentialed `rediss://`, `mariadb://`, `mssql://` and `sqlserver://` URIs now match, and every database scheme accepts a SQLAlchemy-style `+driver` suffix (`postgresql+asyncpg://`, `mysql+mysqldb://`, `redis+sentinel://`).
- Redactors: a new `url-creds` shape replaces only `user:password@` in an `http(s)://` URL; the scheme, host and path stay readable. It stops at `/`, `?` and `#`, so an `@` in a query or fragment is not taken for credentials. A secret in the query string is not caught (LIMIT test).
- Scanner: new `anthropic-key` (`sk-ant-`), `openai-key` (`sk-proj-`, `sk-svcacct-`, `sk-admin-`, or a legacy 32+ character body), `basic-auth-url` and `sqlserver-uri-with-creds` patterns, 15 in all. `github-pat` now covers `gho_`/`ghu_`/`ghs_`/`ghr_`. The PGP armour header (`BEGIN PGP PRIVATE KEY BLOCK`) now matches; the old alternative never could.
- Scanner, pre-commit path: lines added to a renamed or type-changed file are scanned (`--diff-filter=ACMRT`). The staged diff is now read with the same hunk-count rule as the history sweep, context lines included, and `diff.interHunkContext` is pinned to 0, so an added line starting `++ ` is scanned instead of being taken for a file header. Staged file names follow the history path rule (withheld when secret-shaped, legacy `sk-` keys included).
- Redactors: each prefixed shape checks its possible first character before the escape-residue anchor. No match changes (a differential run over about 104,000 inputs per language found none). On this machine's adversarial probes (Python 3.14) the Python port went from about 3.2 s to 0.5 s.

Selftest: 17 arms (was 15). Sweeping this repo's full history with the new patterns adds 7 hits, all synthetic fixtures or documentation examples already in the tree.

### Redactors were quadratic on repeated JWT and DB-URI prefixes

**Re-pull:** `lib/snippet-redact.mjs`, `lib/secret_redaction.py`.

A string repeating `eyJ-` (200k characters) took about 60 seconds in the JavaScript library, and `postgres://u:` repeated to 195k characters took about 5 seconds. Each repeat was a new start for the regex, and each start scanned to the end of the text. The JWT rule now uses an anchor that also refuses a `-` before `eyJ`, and a DB-URI password may not run across another `://`, so each scan stops at the next start (no length cap, so long and URL-encoded passwords still redact). Both probes now finish in well under a second, in both languages. New limits, documented and tested: a JWT glued onto `-` (`token-eyJ…`, `cache-eyJ….json`) and a DB-URI password that contains `://` are not redacted.

### Commit-message mode printed part of the secret it caught

**Re-pull:** `scripts/check-staged-secrets.mjs`.

`--message-file` (the commit-msg hook) printed the first 60 characters of the message line that matched, which is enough for a whole GitHub token, and this output lands in agent transcripts and CI logs. It now prints the pattern, the line number and the line length, never the line's text. The selftest's MESSAGE arm checks that no part of the line is printed.

### Redactors missed a key that follows an escape sequence

**Re-pull:** `lib/snippet-redact.mjs`, `lib/secret_redaction.py`.

Every prefixed shape (GitHub, AWS, Stripe, Google, Slack, Anthropic, OpenAI, JWT, long hex, credentialed DB URIs, Slack webhooks) was anchored with a leading `\b`. In escaped text, which is how most recalled text is stored, the character before the key is often a letter: a JSONL transcript holds a newline as the two characters `\` `n`. So in `…\nghp_…` the `\b` failed and the whole key came back unredacted. The same was true after `\t`, `\r`, `\uXXXX` and URL-encoded `%XX`. The base64 fallback missed most of these keys too (it stops at `_` and `-`).

The leading anchor is now `(?:(?<![A-Za-z0-9_])|(?<=\\[ntr])|(?<=%[0-9A-Fa-f]{2})|(?<=\\u[0-9A-Fa-f]{4}))`, the same text in both languages. If you ported the shapes into your own code, swap the leading `\b` on each prefixed shape for this anchor.

Still not caught, now documented and tested: a key glued straight onto a word (`xghp_…`), a key behind other escapes (`\x22`, `%2522`, `\b`, `\f`), and a URI whose slashes are escaped (`postgres:\/\/…`). New, accepted false positive: `%XX` is not decoded, so `%62sk-…` is redacted. The extra lookbehinds cost time: on the adversarial probes, about 3× in JavaScript and 5× in Python, still well inside the two-second test bound.
