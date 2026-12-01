# Agent Action Record: dev-site front page reordered around open source and agent experience (1 December 2026)

**Review date:** 2026-12-01
**Reviewed by:** agent self-review
**Agent / system:** Claude Code (cloud session)
**Task or period under review:** Rewriting `index.html` to Ron's new order and introduction
**Accountable human (name or role):** Ron Bronson, site owner

## 1. Intent: what was supposed to happen
**Instruction given (actual wording, excerpts):** "I want to redo the dev-site order and language so its more clear and puts the right projects in front of people and cuts the fluff." It gave a four-paragraph introduction to use. "Immediately below the introduction, I would establish a dedicated Open source & developer tools section." Four starting tools: Closedtab, Prosekeep, Red Pen Editor, PBBG Content Schema. "Each entry should link to its GitHub repository, npm package and documentation where available. Package installation commands, release versions and supported environments." The order: Introduction, Open source & developer tools, Selected software, AI research & engineering, Research & practice, Writing & talks. "I would also put GitHub and npm alongside your primary contact links near the top of the page." "I haven't verified the complete package inventory or current release versions." Then: "Agent experience!"
**Success defined in advance as:** the page follows that order, uses his introduction, and lists tools with checked install commands, versions and links.
**Authority granted to the agent:** edit dev-site on a branch and open a PR. Not merging.
**Out of scope:** the Projects page, the project pages, other sites.

## 2. Action: what actually happened
1. Branched `claude/friendly-allen-7u5gyo` from `origin/main` at d06e33d.
2. Checked the npm registry for packages maintained by `ronbronson`. There are four: closedtab 0.5.0, prosekeep 0.3.0, red-pen-editor 0.2.1 and plain-language-default 0.1.0. All need Node.js 20 or later where an engine is declared. Install commands come from each package's README. PBBG Content Schema is not on npm; its version (0.6.0) comes from its project page.
3. Rewrote the front page:
   - **Introduction:** Ron's four paragraphs. Zeroback links to zeroback.app (its title is "Zeroback: Activate your members"). A row under it links GitHub, npm (the `~ronbronson` profile), Email, LinkedIn and Bluesky.
   - **Open source and developer tools:** five entries, each with a description, install command where there is one, version, runtime, and GitHub, npm and Docs links. Docs points at the project page on this site where one exists.
   - **Selected software:** Viperball, Play To Clinch, Oregon HS Tennis Power Rankings, Occupant Indices, Cap Buffet and Mallo, using the one-line descriptions from the Projects page, then links to All projects and Arcade.
   - **Agent experience:** context engineering, multi-agent orchestration, delegated authority and human oversight, in the order of his introduction, each tied to a post or a tool.
   - **Research and practice:** the four existing entries. The decision-models link moved to Agent experience.
   - **Writing and talks:** the old Writing and Talks sections in one. The two agent posts moved to Agent experience.
   - The nav, title and descriptions now match.
4. Updated `EDITORIAL.md`: the home row of the page table and the positioning line now record this order.
5. Checked with Playwright at 1440 and on iPhone 14 emulation (no errors, no horizontal scroll, no install command overflowing), and ran `npx prosekeep@0.3.0 check index.html` (0 mechanical findings).

## 3. Judgment: decisions the agent made alone
- **"Agent experience!"** was read as the name for the section Ron called "AI research & engineering".
- **Plain Language Default added** as a fifth tool. It is his on npm and is a skill, CLI and MCP server. Remove it if he wants only the four.
- **Descriptions.** ClosedTab and PBBG Content Schema keep his lines. Prosekeep ("Writing and editorial workflow tooling") and Red Pen Editor ("Software for editorial workflows and revision") got concrete lines from their own package descriptions, since the instruction was to cut fluff.
- **AP style** on his introduction: "Assistant Professor of Practice" lowercased after the name, "$50M+" written "$50 million-plus", and "&" in the headings written as "and".
- **Agent experience copy** states only what the sources show: the post titles and dates, what ClosedTab records, Vloora requiring it, and Coalition built with coding agents. Two paraphrases of post arguments were cut because the policy holds interpretations until Ron confirms them.
- **The nav** lost its Projects link; All projects now sits under Selected software.
- **The old introduction's line** about starting the Expeditionary Digital Service and a delivery school is gone, because Ron's new introduction replaces it.

## 4. Deviation
- PBBG Content Schema has no install command shown. Its page says an agent installs it with one command but does not give the command.
- The GitHub repository links could not be opened from this session (the network proxy answered 403). They are taken from each package's npm metadata.

## 5. Consequence and risk
- Versions will go stale when packages are released. `EDITORIAL.md` now says to update them.
- If the red-pen-editor or plain-as-day repositories are private, those GitHub links 404 for visitors.

## 6. Change: what should happen next
- Ron confirms the fifth tool, the two rewritten descriptions, the AP edits to his introduction, and the PBBG install command.
- A later pass could add a small script that reads versions from the registry so the page cannot drift.

**Trace:** none reconciled; this record is from the session transcript.

## Addendum: the nav

**Instruction.** Ron: "i dont want anchors in the nav! Link to the dev blog, projects and github and maybe ronbronson.design".

**Change.** The nav no longer jumps to sections on the page. It links to Projects (`projects.html`, keeping the dissolve into the cobalt room), Blog (`blog.ronbronson.dev`), GitHub (`github.com/quarterback`) and Design (`ronbronson.design`). The labels match the Projects page's own nav. Contact left the nav; Email stays in the links under the introduction and in the footer. Checked at 1440 and on iPhone 14 emulation, with no errors and no horizontal scroll.

**Follow up.** Ron: "Github as an icon and a contact in the nav too". The nav is now Projects, Blog, Design, Contact and a GitHub icon (the footer's GitHub mark at 20px, labeled "GitHub" for screen readers). Contact uses the site's `data-contact` handler, which opens a new email, the same as the footer's email icon. Checked at 1440 and on iPhone 14 emulation.

## Addendum: Selected software removed

**Instruction.** Ron: "Get rid of selected software on this page its distracting".

**Change.** The Selected software section is gone from the front page, along with its All projects and Arcade links. The projects stay one click away through Projects in the nav. The order is now introduction, open source and developer tools, agent experience, research and practice, writing and talks, and `EDITORIAL.md` says the same. Checked at 1440 and on iPhone 14 emulation, with no errors and no horizontal scroll.

## Addendum: introduction trimmed

**Instruction.** Ron:
- Cut "where I teach interaction design and public mechanics". The title should read assistant professor of practice in urban technology at the University of Michigan Taubman College of Architecture and Urban Planning.
- Drop "My work on agent experience covers context engineering, multi-agent orchestration, delegated authority and human oversight. I also build simulation engines, statistical models and applications across sports, economics and public administration."
- Drop "My background includes front-end engineering, information architecture, design systems and product development."
- The opening line becomes: "I'm a service-first product designer, software developer and founder of Zeroback, a totally free membership management platform for nonprofits and associations."

**Change.** All four, in his words. I corrected the typos in his message and kept AP style. The Agent experience section below the introduction still uses the four topic headings (context engineering, multi-agent orchestration, delegated authority, human oversight); he cut them from the introduction only. Checked at 1440 and on iPhone 14 emulation.

## Addendum: Agent experience section removed

**Instruction.** Ron: "Get rid of the jargon and you can just lead with AX posts if needed but i'm not sure how useful it is".

**Change.** The Agent experience section and its four headings are gone. Its two blog posts now open the Writing and talks list: Who Holds the Pen? (January 2026) and Context Engineering for LLMs Starts With Systems, Not Prompts (June 2025). The Vloora post on decision models left the page, because its publication date was unclear in the Vloora source and the list needs one. The order is now introduction, open source and developer tools, research and practice, writing and talks. `EDITORIAL.md` matches. Checked at 1440 and on iPhone 14 emulation.

**Follow up.** Ron: "Get rid of the second graf re building open source tools because its already there. Get rid of technology and everyday life. Its not adding anything". Both are gone. The introduction now opens on the Zeroback line. The page keeps an `<h1>` reading "Ron Bronson" for screen readers and search, hidden from view, so the heading order still starts at level one. Checked at 1440 and on iPhone 14 emulation.

**Follow up.** Ron: "The first ax post was in february 2025 and should be listed it has service design in the title". Added Service Design for AI: The Disintermediation Problem, dated 2 February 2025 on the blog index, after the two later agent posts. Another candidate, Service Design for AI: Why Human Experience (HX) Matters, is linked from the 2026-site year in review but returns 404 on the blog today.
