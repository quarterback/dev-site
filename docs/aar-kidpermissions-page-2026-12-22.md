# Agent Action Record: kidpermissions release page (22 December 2026)

## 1. Intent
Give kidpermissions a release page at ronbronson.dev/kidpermissions. ronbronson.design and ronbronson.com link to this page, so one copy exists.

## 2. Action
- `kidpermissions/index.html`: a timeline of who has one fictional child's information, a request checker, a changed record check, three cases with sources, install steps and related tools.
- `kidpermissions/social-card.png`: sharing image, taken from the page.
- `index.html`: the kidpermissions title in the package list opens the page. GitHub and npm keep their own links. The colophon lists the page's fonts and D3.
- `llms.txt`: page added.

## 3. Judgment
- The page loads kidpermissions 0.1.0 and D3 7.9.0 from jsDelivr by version number, so the repo holds no copy of either. The examples run the same code people install.
- The explanations in the colored boxes are written for the page. The yes, no and not confirmed answers come from the library. Its own message appears under "Your code gets this back."
- The page uses its own colors and Switzer, so it stands apart from the rest of the site.
- Fonts load from `/assets/fonts`, and links use absolute paths, so the address works with or without the closing slash.

## 4. Checks
- Tested at 1200 and 390 px with the npm package files standing in for jsDelivr: no page errors, no sideways scroll, and every example gives the expected answer.
- plain-language-default flagged the subtitle for length. It stays as written.

## 5. Open
- npm and GitHub both say 0.1.0, but the library's messages and README differ. Publish 0.1.1 from GitHub, then change the version in the page's import line and in the package list.
- The library accepts any name as the person giving permission. The page tells readers to check this themselves.
- The library doesn't track copies after a permission's end date, only after someone takes permission back.
