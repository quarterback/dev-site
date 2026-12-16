# Agent Action Record: kidpermissions added to open source and developer tools (16 December 2026)

**Accountable human:** Ron Bronson, site owner
**Agent:** Claude (cloud session)

## 1. Intent
Ron published kidpermissions, the consent and authority library pulled out of the CBE Data Portal prototype, to quarterback/kidpermissions and asked for it on .dev and his GitHub profile README.

## 2. Action
- New card in Open source and developer tools, after authorityy, its sibling package, and before trafficlyte.
- Description is the same text as the kidpermissions row in the profile README, following the Dec. 8 rule that .dev cards match that table.
- Install command: `npm install github:quarterback/kidpermissions`. Tested in a clean folder; it builds on install and both the library and the `kidpermissions` command run.
- Links: GitHub and the format spec (SPEC.md).
- Prosekeep, public service profile: 0 findings on the card.
- Checked at 1280 and 390 px: no horizontal scroll, and the install command wraps inside its block on phones.

## 3. Judgment
- The package isn't on npm yet. EDITORIAL.md rules out placeholders, so the card has no npm link and no download count, and installs from GitHub.
- "Library, CLI, open log format" in the details line is agent-written; the README table has no details line.
- Changed "it stays open" to "the withdrawal stays open" in both the card and the profile README, so the sentence says what stays open.

## 4. Deviation
None.

## 5. Follow up
When 0.1.0 is on npm: change the install command to `npm install kidpermissions`, add an npm link and a `data-npm="kidpermissions"` download count like the other npm cards, and add the npm badge and link to the profile README.
