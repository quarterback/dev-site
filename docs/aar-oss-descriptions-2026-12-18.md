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
