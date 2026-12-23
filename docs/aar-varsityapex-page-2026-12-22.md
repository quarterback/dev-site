# Agent Action Record: VarsityApex release page (22 December 2026)

## 1. Intent
Give VarsityApex a release page at ronbronson.dev/varsityapex that shows how results get published now and how VarsityApex changes that.

## 2. Action
- `varsityapex/index.html`: a chart of nine sports and the eight tools their state associations assign, seven sourced facts, a score correction example, and a four step view of a results file becoming a record on three websites. Install steps and a citation follow.
- `varsityapex/social-card.png`: sharing image, taken from the page.
- `assets/fonts/gallery/PPObjectSans-HeavySlanted.woff2`: headline font, copied from Prep Network.
- `index.html`: the varsityapex title in the package list opens the page. The colophon lists the font.
- `llms.txt`: page added.

## 3. Judgment
- The chart combines Kentucky, Oregon and Illinois. Each row names its state. Six of the seven facts link to a source.
- TennisReporting shows its price after registration, so that fact has no link. The count of about a dozen states is unchecked.
- File text, checks and fingerprints come from the varsityapex test files and the Wyoming track PDF, run through varsityapex 0.1.0. Runner names from the PDF are left out.
- The page shows each organization with its own repository and CMS. The demo builds all three kinds of website from one repository.
- Headings follow AP headline rules and the 18F content guide.

## 4. Checks
- Tested at 1200 and 390 px: no page errors and no sideways scroll. All four files step through file, record, checks and websites.

## 5. Open
- varsityapex links "Central" to Central High School when Central Catholic High School is also on the list. The README describes the opposite.
- The live demo has no imported results, and 11 of 202 Prep Network tests fail.
- The `track_16` and `swim_16` scoring tables fail the team totals check on the test files.

## Follow-up, same day

- The file visualization now covers eight sports: basketball, football, baseball, hockey, volleyball, tennis, swimming and track. The four new ones use the scorebook fixtures in prep-network (`scorebook-{football,baseball,hockey,volleyball}-boxscore.csv`). Scores, period lines, checks and fingerprints come from running the SDK on each file.
- Football, baseball and hockey report `box_totals` as `not_checked` because their files carry more than one stat table. The page shows that status as returned.
- The "Hand-typed copies fall out of date" section is removed. It did not show anything the chart above it had not shown.
