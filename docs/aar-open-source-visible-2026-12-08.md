# Agent Action Record: open source tools visible, Ron's language kept (8 December 2026)

**Accountable human:** Ron Bronson, site owner
**Agent:** Claude (cloud session)

## 1. Intent
PR #137 from another agent added the new SDKs but rewrote Ron's language and moved the open source section to the top of the page. Ron wants the open source work visible without the rest of the page being reorganized around it.

## 2. Action
Built from main, so every heading, the hero, the metadata, the Judgment Routing entry and each existing card keep Ron's wording.
- Moved Open source and developer tools up one place, to sit right after Selected software and research. Leadership and selected work still come first.
- Added cards for authorityy (from PR #138), Trafficlyte, Project Seven and the VarsityApex SDK. The three SDK descriptions come from PR #137.
- ClosedTab card: version 0.7.0 and a Reconciliation demo link. Its description is unchanged.
- ClosedTab project page: stack version 0.7.0 and a Demo link in the link row. The lede, metadata and Result text are unchanged.
- VarsityApex project page: link to the SDK under the title, from PR #137.
- Left out PR #137's new EDITORIAL.md rule, since rules on this site come from Ron.
- Prosekeep 0.3.0 on all three pages: 0 mechanical findings. Checked at 1440 and 390 pixels wide with no horizontal overflow.

## 3. Judgment
- Tried an "Open source" link in the top navigation. On a phone it pushed the GitHub icon to a second line, so it was removed. A navigation change is a design call for Ron.
- The authorityy description and the three SDK descriptions are agent-written. Ron writes his own site copy, so all four are his to replace.

## 4. Deviation
None.

## 5. Risk
PR #137 and PR #138 overlap this branch. Merging either after this one will conflict.

## 6. Next
Merge this PR, then close #137. #138 is already closed.

**Trace:** none reconciled; this record is from the session transcript.

## Follow-up (same day)
Ron asked to bring the "Open source" navigation link back and to make Contact an email icon. The front page menu is now Projects, Open source, Blog, Design, then an envelope icon and the GitHub icon. The envelope keeps `data-contact`, so it opens the same contact panel. At 390 pixels wide the whole menu now fits on one line. Other pages keep their own menus.
