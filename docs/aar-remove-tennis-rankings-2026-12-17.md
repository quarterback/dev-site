# AAR: take the Oregon tennis rankings off ronbronson.dev (2026-12-17)

## What Ron asked for
Remove the tennis rankings from ronbronson.dev. They will go on ronbronson.design later, rewritten. The rest of .dev stays as it is for now.

## What changed
- Front page: the featured Oregon Tennis Rankings entry (screenshot, description, live and how-it-works links) is gone from Selected software and research. Judgment Routing now leads that list.
- Projects page: removed the list entry, the "Oregon high school tennis rankings" model from Under the hood and its contents link, and its node and lines from the static project map.
- Stack map: removed the entry from tools/stack-map/src/stack-map.jsx and rebuilt assets/stack-map.js.
- Deleted projects/oregon-tennis.html. vercel.json now sends /projects/oregon-tennis and /projects/oregon-tennis.html to oregontennis.org, so old links still land on the live rankings.
- llms.txt and standard-mapping.json no longer list the page.
- page-types/catalogue.html and catalogue-story.html: removed their Oregon tennis sample entries.

## Judgment calls made alone
- Redirected the old project URL to oregontennis.org instead of letting it 404.
- Left the screenshots in assets/oregon-tennis and the Under the hood data files in place; nothing on the site links to them now.
- Left Ron's own sentence on the Play To Clinch page that mentions building the Oregon tennis rankings; it carries no link.

## Checks
Local server and Chrome: index.html and projects.html load with no script errors and no tennis rankings text. JSON files parse.

## Trace
None available beyond this session's shell history.

## Follow-up: ux-writing package
- Added ux-writing (version 0.1.0, an Agent Skill on npm) to the packages list on the front page, after prosekeep, with its GitHub and npm links and the install command from its README. No download count line, since the npm API was unreachable when this was built; the live counter can be added later like the others.
- Added it to llms.txt.
