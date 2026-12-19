# After action record: open source descriptions, Dec. 18, 2026

## Intent
Bring the open source section on the front page in line with the package descriptions on the GitHub profile README (quarterback/quarterback), which are the newer, plainer versions.

## Action
- Replaced the description paragraph for nine npm packages with the README wording, unchanged: hei-web, closedtab, plain-language-default, prosekeep, authorityy, kidpermissions, trafficlyte, ux-writing and red-pen-editor.
- authorityy's version line now reads 0.2.0, matching npm (published Dec. 10). Every other listed version already matched the registry.
- The two Python entries (One Stop Business Portal SDK, varsityapex) keep their descriptions; the README has none for them.

## Judgment
- Install commands, version lines, links and download counters are untouched.

## Risks
- Download counts load live from api.npmjs.org in the browser; the fallback numbers in the markup were not refreshed, since that host is unreachable from the build sandbox.

## Follow-up: order and research pairings
- The open source section moves up to sit right after fractional leadership. The front page now runs: introduction, fractional leadership, open source, selected software and research, writing and talks, research and practice. The introduction is unchanged.
- The open source section opens with a list pairing each line of research with the software built from it:
  - Judgment Routing: trafficlyte
  - Agent accountability: closedtab
  - Delegated authority: authorityy, kidpermissions, One Stop Business Portal SDK
  - Agent experience: hei-web
  - Plain language and editorial standards: prosekeep, red-pen-editor, plain-language-default, ux-writing
  - Independent verification: Snaprates, varsityapex
- Corrections to the proposed pairings: authorityy moves to delegated authority, since it records who granted an agent permission; hei-web pairs with agent experience in place of Consequence Design; plain-language-default joins the editorial tools; the editorial row is named for plain language and editorial standards in place of content strategy and information architecture, since none of the four tools does information architecture.
- Styled as .pairs in assets/research.css; one column on phones.

## Follow-up: download counts
- Fallback download counts in the open source section are refreshed to npm totals as of Dec. 18: closedtab 2,181, prosekeep 1,769, plain-language-default 738, red-pen-editor 717.
- authorityy (623), trafficlyte (323), hei-web (311) and ux-writing (253) now show counts too, using the same live counter as the others. Eight of the nine npm packages show counts; kidpermissions has none yet.
- The live counter still replaces each number with npm's figure when npm returns a higher one.

## Follow-up: descriptions kept in step with the README
- scripts/sync-tools.mjs runs on every Vercel build (vercel.json buildCommand). It fetches the GitHub profile README and rewrites the description paragraph of each matching open source entry in index.html, matching on the entry's npm link or its title. Nine entries match.
- The README is cached in data/profile-readme.md and used when the fetch fails; if the script cannot run, the deploy serves the committed page.
- Same source as the Tools lists on ronbronson.design and ronbronson.com.

## Follow-up: kidpermissions on npm
- kidpermissions is published on npm, and its README now installs it with `npm install kidpermissions`. The open source entry drops the GitHub install command for the npm one and adds an npm link beside GitHub and the format spec.

## Follow-up, Dec. 18: tools in llms.txt
- llms.txt now carries the same tools list as the page, as a "## Tools" section ahead of "## Profiles": each npm package linked to npm with its README description. The build regenerates it from the GitHub profile README on every deploy, so the page and llms.txt stay in step.

## Follow-up, Dec. 19: Zeroback
- The hero's Currently line now opens with founder of Zeroback, a free tool that hundreds of organizations use to activate their members. Unlinked; screenshots of the tool will follow once captured.
- Zeroback now links to zeroback.app and opens in a new window.
