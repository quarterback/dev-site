# AAR: Scrumptious UI in the open source list

## What changed

- `index.html` lists Scrumptious UI in the open source section, after ux-writing, in the same format as the other packages: description, install command (`npx scrumptious-ui`), version 0.3.0, Node.js 18 or later, download count, GitHub and npm links. The heading links to the Scrumptious page on ronbronson.design.
- The research pairs list adds scrumptious-ui under plain language and editorial standards, next to ux-writing.
- `llms.txt` lists Scrumptious UI under projects.

## Notes

- The starting download count, 521, is the npm total for 2026 on Dec. 31. The page script raises it when npm reports more.
- The profile README (quarterback/quarterback) does not list scrumptious-ui, so `scripts/sync-tools.mjs` leaves this entry's description as written here and does not add it to the Tools block in `llms.txt`. Adding a row to that README table would bring it into both.
