# After-action report for the desktop game pages

Dec. 31, 2026 · [Site changes in PR 154](https://github.com/quarterback/dev-site/pull/154)

## Where the work went off course

I treated a request for current screenshots and missing details as permission to write new project narratives. I drafted from the game features before checking which design decisions Ron had already explained. That put sports trivia ahead of the reasons for building the software and made Ron repeat the scope.

I discarded those drafts before committing. The published pages keep their introductions, structure and existing explanations. The Arcade keeps its descriptions and links to the three projects.

For the next refresh, start with the existing page and mark each outdated claim, missing screenshot and broken link. Match any proposed addition to a gap in the page and evidence in the code. Read the text changes separately from the image markup before publishing.

## What the additions explain

- [SuperInnings](https://github.com/quarterback/hybrid-baseball/blob/0c5b0045f866888ae4eab283179b6fe8fb8e319f/o27v2/positions.py) separates a temporary assignment from a player's skills. The engine considers all assignments together and favors continuity during the season.
- [Viperball](https://github.com/quarterback/viperball/blob/a03ceffc25ce6be8463c574a6b26e6b31f9258be/stats_site/delta_skill.py) estimates how much of an advantage comes from starting conditions. It gives individual results more weight as evidence accumulates.
- [Play To Clinch](https://github.com/quarterback/tennis-team-manager/blob/b7b9ed9b8061c6194c5415aaa6626e2123b9abdd/app/jhsaa_college_v2.py) models competition for a limited number of openings. A shared roster allows graduates to affect one another's prospects without running a second full simulation.

## Verification and limits

I captured seven screenshots from fresh local simulations at the revisions linked above. I checked image loading, local links and horizontal overflow in Chromium at widths of 320, 390, 768, 1024 and 1440 pixels. The editorial check passed. Vercel served all four pages with HTTP 200 and the expected screenshot and download links.

I checked all seven ZIP links against GitHub release assets. I did not install the Mac or Windows packages. The screenshots show the interfaces running locally from source. The game repositories, releases and existing saves stayed untouched.

During capture, one Play To Clinch screen showed a fixed “First to 4” label for a format with a different threshold. The game interface still needs a separate check against the selected format.
