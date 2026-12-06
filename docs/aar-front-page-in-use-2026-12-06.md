# Agent Action Record: front page leads with what people use (6 December 2026)

**Review date:** 2026-12-06
**Reviewed by:** agent self-review
**Agent / system:** Claude (cloud session)
**Task or period under review:** Reordering `index.html` around ClosedTab, Zeroback and Oregon Tennis, from mockups Ron reviewed in chat
**Accountable human (name or role):** Ron Bronson, site owner

## 1. Intent: what was supposed to happen
**Instruction given (actual wording, excerpts):** Ron wanted .dev to move "away from silly billy side projects on the front page" toward "showing the most useful stuff that people are using" and to "weave these bonafides into the page's design." He said the career story "stays on .design and .dev becomes action oriented." After reviewing mockups, he objected to new section headings ("I HAD HEADINGS BEFORE WHY DID YOU CHANGE THEM"), asked "do i need headings at all? not sure i do," and then said "open the pr." He gave Zeroback's usage as hundreds of organizations.
**Success defined in advance as:** the page matches the last mockup he saw (mock-c): ClosedTab with the Tallmere 311 demo first, then Zeroback, then Oregon Tennis, then the other tools; no section headings above those groups; his own headings, captions and descriptions kept word for word; short plain detail lines under each entry.
**Authority granted to the agent:** edit dev-site on a branch and open a PR. Not merging.
**Out of scope:** the hero, research and practice, writing and talks, the Projects room, other sites.

## 2. Action: what actually happened
1. Branched `front-page-in-use-2026-12-06` from `main` at 2359953, which already included the Dec. 6 hero and description edits from PR #133. Those are kept as they are.
2. `index.html`:
   - **ClosedTab** is now its own section with the current description, install command, links and the Tallmere 311 heading and three screens with their captions as the demo. The two Tallmere text paragraphs are no longer on the front page.
   - **Zeroback** gets its own section with the hero's description, two detail lines ("Used by hundreds of organizations"; "Each new organization is approved before it can email anyone") and the Reports screen from the Vloora repo's Zeroback page, copied to `assets/zeroback/reports.webp`.
   - **Oregon Tennis** gets its own section with the line used for it on ronbronson.design, two detail lines from the or-tennis-data workflow (the data refreshes every four hours in season, and tests run before the refresh) and the existing `assets/oregon-tennis/home.png`.
   - **Prosekeep, Red Pen Editor and Plain Language Default** keep their entries unchanged under a visually hidden heading, with no divider lines.
   - **PBBG Content Schema** is off the front page. Its project page and the Projects room still link it.
   - **npm download counts** load from `api.npmjs.org` (past year) and fill a line under each package. If the request fails, the line stays hidden.
   - The front page order comment now records this order.
3. `EDITORIAL.md`: the Home row and a dated paragraph record the new order and how the detail lines are written.
4. Checked with Playwright at 1440 px and 390 px (no horizontal scroll). With the npm API mocked, counts appear. With it blocked, the lines stay hidden. `npx prosekeep check index.html` reports 0 mechanical findings.

## 3. Judgment: decisions the agent made alone
- **Detail lines.** Wording is the agent's, stated as plain facts. Ron saw them in the mockup and did not object, but they are his to rewrite.
- **"In the past year"** for download counts. Ron did not choose between monthly and cumulative. The npm API gives the past year in one request.
- **Zeroback image.** The Reports screen from the Vloora repo over the People screen from the voluntold repo, because it shows renewals and participation.
- **Visually hidden heading** for the tools list, to keep the heading order for screen readers without a visible section heading.

## 4. Deviation
- `EDITORIAL.md` still says the home page emphasizes research interests and should not feature tools. Ron's Dec. 6 instruction supersedes those lines; the dated paragraph records that, but the older lines were not rewritten.
- Zeroback's description repeats the hero's line about Zeroback.

## 5. Consequence and risk
- If the npm API stops allowing browser requests, the counts vanish quietly. Nothing else breaks.
- "Hundreds of organizations" is Ron's figure. Update it when it changes.

## 6. Change: what should happen next
- Ron rewrites the detail lines and the Zeroback and Oregon Tennis descriptions as he wants.
- Decide whether the hero or the Zeroback entry carries the Zeroback description.
- Rewrite the older EDITORIAL.md lines about the research focused homepage if this order stays.

**Trace:** none reconciled; this record is from the session transcript.

## Follow-up, same day: duplications and total downloads
**Instruction:** "remove the duplications then. and as far as total downloads i found a site that will aggregate them for me so far," with npm-stat links for ClosedTab, Plain Language Default and Red Pen Editor (Jan. 5 to Dec. 5, 2026) and the Prosekeep npm page.
**Changes:**
- Removed Zeroback's description from its entry, since the hero already says it.
- Removed two hero lines that restated what the ClosedTab entry says: "and publish tools to manage agent permissions and record engineering decisions" from the first paragraph, and "My open-source tools explore how to govern agent actions and preserve an audit trail." from the third.
- Download counts now show total downloads since Jan. 1, 2026, from the same npm data npm-stat uses, instead of the past year. The npm API answers ranges of up to 18 months, so the start date needs moving after mid 2027.
- EDITORIAL.md records the totals and a rule to say each thing once.
**Judgment:** which copy of each duplicate to keep. The entry's Zeroback line went and the hero's stayed; the hero's tool lines went and the ClosedTab entry's stayed. The CUGOS keynote still appears in Research and practice and as the talk video; that part of the page was out of scope.
**Not checked:** the real totals. npm-stat and npm render their numbers in the browser, and neither could be read from this session.

## Follow-up: Ron's download totals
**Instruction:** Ron supplied totals from npm-stat: Prosekeep 1,516; ClosedTab 1,876; Plain Language Default 661; Red Pen Editor 654.
**Changes:** each count now shows his total in the HTML, so it appears even when the npm API can't be reached. The script replaces it only when npm returns a higher number. Checked with the API blocked (his totals show) and mocked (higher numbers replace them, lower ones don't).

## Follow-up: introduction to the tools list
**Instruction:** Ron: introduce the tools by saying "These are all agent skills I was using my own workflows and decided to share them in case they're useful to other people."
**Changes:** his sentence sits above Prosekeep, Red Pen Editor and Plain Language Default. One word added: "in" before "my own workflows," which the sentence was missing.

## Follow-up: open source builder in the title, descriptions and hero
**Instruction:** Ron: update the meta description and page title for the executive stance and his npm and open source work; the header should present him as an open source builder, with his career in open source and content management tools like Drupal, his DrupalCon talk, organizing developer communities, and bridging design and development.
**Changes:**
- Title (page, Open Graph, Twitter): "Ron Bronson | Open source builder and technology executive".
- Description (all three, third person): "Ron Bronson is an open source builder and technology executive. He publishes AI agent tools on npm, founded Zeroback and has worked in open source since his Drupal years."
- Hero: "product designer" became "open source builder" in the first sentence. A new paragraph after it covers the open source career, the 2018 DrupalCon talk on moving a small city's website to Drupal, organizing developer communities and bridging designers and developers.
- Structured data: description adds "Open source builder"; topics add open source software, Drupal and content management systems.
- EDITORIAL.md: identity line for .dev records this.
**Judgment:** the new hero paragraph is the agent's wording from Ron's message. The talk details (DrupalCon Nashville, April 2018, "Migrating a Small City to Drupal" with Charles Brandt) come from his talks list in an earlier chat. "Product designer" was replaced rather than kept beside "open source builder" so the first sentence doesn't grow.
**Checked:** Prosekeep, 0 mechanical findings. Page renders at 1440 px and 390 px with no horizontal scroll.

## Follow-up: shorter
**Instruction:** Ron: "that's too fucking long and why do you insist on always adding a second sentence to prove my claims? i hate that it's unnecessary."
**Changes:** the new hero paragraph is one sentence: "I've worked in open source my whole career, from Drupal to developer communities, as the bridge between design and development." The description is one sentence: "Ron Bronson is an open source builder, technology executive and founder of Zeroback." The DrupalCon detail is gone from the page.
**Change for next run:** state Ron's claim once and stop. No follow-up sentence that supports or proves it.

## Follow-up: PR #135's hero and metadata
**Instruction:** Ron: "pr 135 does this a bit better."
**Changes:** merged the PR #135 branch (`editorial/fractional-technology-innovation`) into this one. Where the two conflicted, PR #135's title, descriptions, hero and fractional leadership section were kept, and this PR's sections (ClosedTab with Tallmere 311, Zeroback, Oregon Tennis, the tools list) follow the leadership section. This PR's open source builder title, description and hero sentence are gone.
**Judgment:**
- Removed the divider line above each leadership area (`border-top` on `.leadership__areas > div`), since dividers are banned on Ron's sites. Spacing is unchanged.
- The structured data kept PR #135's topics and dropped this PR's duplicate "Open source software" entry and "Open source builder" description.
- EDITORIAL.md now records PR #135's hero line and the leadership section in the front page order.
**Left for Ron:** PR #135's hero says Ron publishes "open-source tools for managing agent permissions and recording engineering decisions," and the ClosedTab entry says it manages "delegated authority" and records "engineering decisions."
**Checked:** Prosekeep, 0 mechanical findings; JSON-LD parses; no horizontal scroll at 1440 px or 390 px.
