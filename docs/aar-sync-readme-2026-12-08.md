# Agent Action Record: tool cards synced to Ron's GitHub profile README (8 December 2026)

**Accountable human:** Ron Bronson, site owner
**Agent:** Claude (cloud session)

## 1. Intent
Ron published project-seven-transactions and varsityapex on PyPI and listed every project in his GitHub profile README. The .dev tool cards should match it.

## 2. Action
- authorityy, Trafficlyte, Project Seven transactions and VarsityApex SDK: replaced the agent-written descriptions with Ron's wording from the README, and took links from the same table.
- Install commands now use the published packages: `npm install trafficlyte` (npm 0.1.0, published by ronbronson), `pip install project-seven-transactions` and `pip install varsityapex` (PyPI 0.1.0, Python 3.10 or later).
- Project Seven card renamed "Transaction Lifecycle SDK", the name its own docs use, with the title linking to those docs. Links: GitHub, PyPI, SDK docs.
- Selected software and research: added Absaroka Business Exchange, using the README's description and linking the project-seven repository.
- ClosedTab, Prosekeep, Red Pen Editor, Plain Language Default and PBBG Content Schema keep their existing site text.
- Prosekeep 0.3.0: 0 mechanical findings.

## 3. Judgment
- The research fields line on the Absaroka entry ("X-Road, delegated authority, interoperability") is agent-written, because the README has none.

## 4. Deviation
None.

## 5. Risk
None.

## Follow-up (same day)
The first pass left AAR and Beachwave off on the wrong assumption that they were older work. Ron made both in 2026. Both are now in Selected software and research after Absaroka Business Exchange, with the README's descriptions. Their research fields lines are agent-written.

Renamed the selected work entry "Project Six / Snaprates" to "Snaprates", its name, with the title linking to snaprates.app. The description keeps its links to the repository's data contract and the public simulation.

Renamed the Absaroka Business Exchange entry to "One Stop Business Portal (OSBP)", the name Ron chose.

Rewrote the OSBP description in Ron's requested shape: a simulated one stop business portal for a US state, with X-Road described by what it is (the open source data exchange Estonia and Finland use) instead of by name.

Replaced the OSBP description with Ron's own text, as written.

## 6. Next
Ron reviews the Absaroka fields line.

**Trace:** none reconciled; this record is from the session transcript.

## OSBP description made accurate

Kept Ron's wording and fixed two things: added the missing "to"
("allows ... to file"), and replaced "integrated platform without needing data integration" with what the demo does:
one portal, while each agency keeps its own systems and records. Added city agencies, since the City of Kettle Butte
licenses businesses in the demo.

## SDKs linked to their projects

The Judgment Routing entry now links to the Trafficlyte SDK, and the OSBP entry links to the Transaction Lifecycle
SDK. Each SDK card links back to its project. Published package names are unchanged: `trafficlyte` 0.1.0 on npm and `project-seven-transactions` 0.1.0 on PyPI.
Follow-up: tool names and descriptions now match Ron's profile README (quarterback/quarterback, updated
2026-12-08): closedtab, authorityy, trafficlyte, project-seven-transactions, prosekeep, red-pen-editor,
plain-language-default and varsityapex. PBBG Content Schema is not in the README and keeps its entry.

## Tool order

The open source tools now follow the order of the profile README's package table: closedtab, authorityy,
trafficlyte, One Stop Business Portal SDK, varsityapex, prosekeep, red-pen-editor, plain-language-default.
PBBG Content Schema is not in the README, so it sits last.

## Front page lists reordered (Ron's order)

- Open source and developer tools lists only things people can install, in Ron's order: One Stop Business Portal
  SDK, closedtab, varsityapex, plain-language-default, prosekeep, then authorityy, trafficlyte and red-pen-editor.
- PBBG Content Schema has no published package, so it moved to Selected software and research.
- The separate VarsityApex research entry duplicated the varsityapex package, so it came out. Its build time
  result is now a link on the package card.
- Oregon HS Tennis Power Rankings leads Selected software and research, using the copy from its project page,
  with links to the live rankings and the project page.
- Beachwave, which mostly matters to ATProto developers, moved to the bottom.
- Rebased onto main after PR #142 merged.
- Oregon HS Tennis Power Rankings is now a featured entry: a full width screenshot of the live site sits under its
  description and opens oregontennis.org. No caption. The image crops to 16:9 from the top and scales slightly on
  hover; reduced motion turns that off.
- Download totals Ron recorded on Dec. 6 are back on the four npm package cards (closedtab 1,876, prosekeep 1,516,
  plain-language-default 661, red-pen-editor 654), with the script from PR #134 that swaps in npm's current total
  when it is higher. PR #134 closed without merging, so they had not reached main.
- The Oregon tennis entry now uses Ron's title and description as written ("Oregon Tennis Rankings: Retroactive to
  2021, ..."). The description I had taken from the project page and the fields line are gone.
- Added the stack under the Oregon Tennis Rankings description, from its project page: Python, React, TypeScript,
  Vite, Netlify.
