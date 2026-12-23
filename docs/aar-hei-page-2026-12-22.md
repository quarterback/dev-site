# Agent Action Record: HEI release page (22 December 2026)

## 1. Intent
Give Human-Equivalent Interfaces a release page at ronbronson.dev/hei. ronbronson.design and ronbronson.com link to this page, so one copy exists.

## 2. Action
- `hei/index.html`: eight tasks, each showing a person's page beside what an AI agent gets, with ropes between matching items. Also test steps, a command, limits, related tools and a citation.
- `hei/social-card.png`: sharing image, taken from the page.
- `assets/fonts/gallery/PPNeueMontreal-Regular.woff2`: added for body text.
- `index.html`: the HEI title in the package list opens the page. GitHub and npm keep their own links.
- `llms.txt`: page added.
- The citation has a formal title that names the method and what it applies to.

## 3. Judgment
- The tasks come from benchmark cases AD-001 to AD-008. Some wording is shortened into plain English. The page acts out each case and doesn't run hei-web.
- A loose rope marks something one side is missing. A dotted rope marks something only some people can use. Phones hide the ropes and keep the written labels.
- The page shows `inspect` because hei-web 0.1.0 on npm has no `compare-views` command.

## 4. Checks
- Tested all eight tasks before and after the fix, at 1200 and 390 px: no page errors and no sideways scroll.
- Ran `hei-web inspect` from npm with Node.js 24 on the AD-003 page. With the WebMCP launch flag shown on the page, it listed the page's controls and its `report_income` tool.

## 5. Open
- Publish a hei-web version with `compare-views`, then change the command on the page.
