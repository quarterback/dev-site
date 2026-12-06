# Editorial policy for ronbronson.dev

This document belongs to Ron Bronson. His latest explicit instruction takes precedence over anything here, over any linter finding, and over any agent's judgment.

## Purpose and audience

- Publisher and author: Ron Bronson.
- Primary readers: people interested in critical urbanism, economic sociology, civilian mission engineering, sociotechnical systems, resilience, repair, and speculative computation.
- The homepage introduces the research interests and connects readers with existing writing, talks, and independent inquiry. Software may support an inquiry but is not the primary subject of the site.
- Preserve existing project pages, tool pages, arcade, and published URLs. Keep a Projects link in the homepage navigation, pointing to the original interactive projects room. Do not feature the project catalogue, arcade, tools or pull tab on the homepage. Preserve the room's interactive graphics, models and transitions. The research homepage uses the Projects room's original cobalt, white and lime palette and IBM Plex typography. The former homepage is preserved at `workshop-archive.html`.
- Sideline Engineering is at `blog.ronbronson.dev`; the other publication is at `blog.ronbronson.com`. Preserve original link hosts.

## Voice and register

**A representative paragraph we want to preserve**, from the live site:

> Tennis Polo is pretty straightforward. Two teams try to score goals using a tennis-sized ball, defended by a goalkeeper holding a tennis racket. The team with the most points wins. A sport I invented by accident at summer camp in 2004.

Short sentences, no staging, and a fact at the end that only he could supply. This card was the one the October 2026 rewrite left untouched, because it was already written like a person.

**Language we deliberately use:** concrete nouns and counts. What it is, who it is for, what it took. "Directed agent build" where that is what happened, with the split between technical direction and agent-authored code stated rather than blurred.

**Language we avoid:** claims of adoption, usage, or traction that nobody measured.

**Never frame the leadership and convening work as play.** No "serious play", "engaged in play", "playful", or games-as-fun framing for the exercises, trainings and convenings. Ron's ruling, 5 November 2026: it reads as dismissive of the work. Describe it the way he does: convening people, training leaders, and preparing people for leadership and for the decisions ahead. The games and simulations are the instruments, not the frame.

## Page responsibilities

| Type | Reader question and job | Required sections | Primary source |
| --- | --- | --- | --- |
| Home | "Who is he, and what has he built and published?" | introduction, ClosedTab with the Tallmere 311 demo, Zeroback, Oregon Tennis, the other open source tools, research and practice, writing and talks | Ron’s own introduction, the npm registry, the project repos, existing writing and talks |
| Project | "How does this work and what did he decide?" | problem, model, what shipped, what changed after release | the project itself |

**Front page, set by Ron on Dec. 6, 2026.** The front page opens with the hero and the fractional technology and innovation leadership section (PR #135), then leads with what people use, in this order: ClosedTab with the Tallmere 311 demo, Zeroback, Oregon Tennis, then the other open source tools. No section headings above these groups; each product name is its heading. Under each entry, short plain lines state facts from the repo or from Ron (usage, tests, approvals, update schedule). Write them for a nontechnical reader and set them in body type. Zeroback's usage figure ("hundreds of organizations") comes from Ron. npm download counts show total downloads since Jan. 1, 2026. Each starts from the total Ron recorded on Dec. 6, 2026 (ClosedTab 1,876; Prosekeep 1,516; Plain Language Default 661; Red Pen Editor 654) and updates from the npm API when it returns a higher number. Say each thing once on the page: the hero does not repeat what an entry below already says.

## The specs rows, and the one that is missing

Each project card carries `Status`, `Audience`, and `My contribution`. There is deliberately **no `Adoption` row**. The editorial reference says to report metrics only when measured, and no verified usage figure exists for these. Add the row to a project when a real number does. Never add it as a placeholder.

`Status` is a claim about the world. "Live" means live today. Check it before a release, and change it when a project goes quiet.

**This is Ron's independent research and writing site.** The home page emphasizes sustained intellectual interests. The professional practice belongs on ronbronson.design; the personal introduction belongs on ronbronson.com. Set by Ron on 29 November 2026.

## Identity across the three sites

Set by Ron, 7 November 2026. Every edit to any of the three sites keeps this:

- Ron is a designer, a technology executive, and a hands-on AI practitioner, all in the present tense.
- On .dev, Ron leads technology teams, develops open source software and organizes communities (the hero from PR #135, which Ron preferred on Dec. 6, 2026). State each claim once; no follow-up sentence to prove it.
- Name technical methods when relevant to an inquiry. Do not turn the .dev homepage into a technical capability catalogue.
- On .dev, emphasize research questions and published work. Mention institutional affiliations when relevant and current.
- Support technical claims with specific workflows and artifacts, and keep the broader range of his work visible.
- The .dev test: a reader can identify Ron’s research interests and find existing writing or talks without browsing a software catalogue.
- New copy goes through the humanizer pass and prosekeep before it ships.
- No placeholders on any page. If the content doesn't exist, delete the reference.
- Voice: ronbronson.design is written in the third person; ronbronson.dev and masthead are written in the first person, with contractions. Meta descriptions and OG tags are third person on all three. Set by Ron, 7 November 2026.

## Writing mechanics

For new public-facing copy, use AP style (Nov. 29, 2026). Use AP date abbreviations with specific dates, spell out month names when used alone with a year, omit the serial comma in simple series and retain it where necessary for clarity. Preserve official names and published titles. Use first person and contractions on .dev. Lead with present work and documented contributions. Avoid institution, institutions and institutional as generic stand-ins for governments, agencies, companies, public services, rules or systems. Name the actual actor or mechanism. Each research area should have evidence from teaching, published writing, speaking or completed work. Related fields can appear as secondary subject terms; do not present them as credentials. Remove generic claims, filler, forced contrasts, rhetorical triplets and promotional summaries. Apply the no-ai-slop/humanizer review before shipping. Preserve personal voice and do not invent evidence.

Conventions taken from Ron's existing corpus, not imposed on it.

| Convention | Ruling | Why |
| --- | --- | --- |
| Contractions | Use them in first person | Every first-person page already does: "I'm a systems designer", "Build what's missing". Copy without them reads as written by someone else. This is the fastest tell that an agent wrote a section. |
| Em dashes | Allowed | Used throughout the corpus by choice. `STYLE-04` is **off** in `.editorial.json` for this reason; it alone produced 94% of the findings on first run. The humanizer skill defers to the writer's sample on dashes, and this is the sample. |
| Dates | AP style for new public copy | Preserve historical titles and archived pages. |
| Serial comma | AP style | Omit in simple series; use where needed for clarity. |
| Headings | Sentence case, name the subject | `STYLE-07` is on. A heading reading "Overview" fails it, and should. |
| Numbers | Spell out in prose where the corpus does ("more than a hundred people signed up"), figures where precision is the point ("more than 40 designers", "400+ engagements") | Both patterns are already in use and both are deliberate. |
| Person | First person on the live pages, third person in meta descriptions and OG tags | Already the split across all three sites. |

## Factual fidelity and decisions

**Evidence states.** Every claim about Ron's record sits in one of these, and the state decides how it may be written:

| State | How it may appear |
| --- | --- |
| Documented | Stated plainly. Backed by a performance plan, a public artifact, or a published page. |
| Firsthand account | Stated plainly, but flagged in the AAR so Ron can confirm before a page ships. |
| Plausible interpretation | Not published until Ron confirms it. |
| Needs verification | Not published. |

**Decisions an agent may not revise on its own:**

- Positioning. Masthead is the personal introduction; .design is the professional practice and record; .dev is the independent research and writing platform. The 29 November 2026 direction supersedes the earlier shipped-software campaign. On 1 December 2026 Ron set the home page order: introduction (his professional identity and Zeroback), open source and developer tools, research and practice, writing and talks, with GitHub and npm beside the main contact links. Each tool entry carries its install command, published version and what it needs to run, checked against the npm registry; update them when a package is released.
- Any claim of authority held: headcount set, hiring approved, who he advised, what he was accountable for.
- Any project's status. "Live" is a claim about the world, not a style choice.
- Any number. A figure may be carried from existing copy or from the career register. It may not be rounded, upgraded, or invented.
- Whether Ron founded Vloora or works with it. The sites currently disagree and only he can settle it.

**Where a human decision is required:** any new claim about his record, any change to a status, and any copy that would make one site say what another site is supposed to say.

## How the checks run

```sh
# what CI runs: changed files only
npx prosekeep@0.3.0 check --changed --base origin/main

# the whole repo
npx prosekeep@0.3.0 check .

# plain language, on the rendered copy rather than the markup
npx plain-language-default@0.1.0 check <extracted-copy>.md
```

`plain-as-day` reads a file as prose. Pointed straight at an HTML page it scores the markup and the inline scripts, so extract the rendered visible text first and terminate headings, buttons, and definition-list rows with a full stop. Without that it runs the next sentence onto the previous block and reports long sentences no reader ever sees.

A passing check proves nothing about accuracy, voice, or whether a claim is true. It only means no pattern matched.

## Colophon
Every page's colophon is a real colophon. It lists, first and as short bold-labelled lines: **Type** (every face the page loads), **Built with** (the page's whole stack in plain names: HTML, CSS, JavaScript, SVG, canvas, any library), and where relevant **Data**, **Embeds**, **Hosting** and **Cited**. No sentences about what controls what. The rotating digression comes last. Update the colophon whenever a page gains a font, library, embed or data source.
