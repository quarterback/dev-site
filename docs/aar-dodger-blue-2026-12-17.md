# AAR: dodger blue for the cobalt rooms, 17 December 2026

## What Ron asked for
Change the blue on ronbronson.dev to dodger blue, the blue from his palette, so it stops sharing a blue with ronbronson.design (now cherry and porcelain). Then: keep white text, and make sure the result meets WCAG.

## The conflict, and Ron's call
White on dodger blue (#1e96fc) measures 3.08 to 1, under the 4.5 to 1 WCAG AA needs for normal text. The first pass kept #1e96fc and switched the text to near black. Ron expected white text, so he chose a deeper dodger blue instead: #0375d7, the same hue darkened until white passes at 4.64 to 1.

## What changed
- Every cobalt (#1f2bff) ground is now #0375d7: the projects room (room.css), Under the hood (under-the-hood.css), the home page (research.css), the blue project pages (slabs.css, body.pg-blue), the workshop pull tab (workshop.css), the page dissolve cover (dissolve.js), the theme color in index.html and the stack map source (tools/stack-map/src, rebuilt into assets/stack-map.js).
- Text stays white. Lavender secondary text (#c9ccff, 2.99 to 1 on the new blue) became white wherever it was text; it stays only as a line color.
- Lime (#d7ff3d) measures 4.03 to 1 on the new blue, so it stays for fills, buttons, highlights and large type. Small lime text (technique labels, research fields, rank gains, the active stack map tag) is now white, with the active tag in bold and underlined.
- Text on lime buttons and tags is now near black (17 to 1) instead of blue (4.03 to 1).
- The Under the hood "down" color moved from #ffb4c8 to #ffd1de so it clears 3 to 1 as a chart color.
- The project meta separator dots moved from #7f86ff (1.49 to 1) to white.
- The Occupant Indices ticker keeps its dark navy strip and its original colors, which pass on navy.

## Checked
A script in a headless browser measured the contrast of every visible text element on the home page, the projects page, Play To Clinch, Occupant and the 404 page at 1440 px, against WCAG AA (4.5 to 1, or 3 to 1 for large type). Nothing fails. The one hit it reports, a white on white figure caption on the Occupant page, sits outside its figure's clipped box and never shows; that predates this change.

## Left alone
- The white project pages keep their electric blue (#1e4fff) headings and links.
- arcade.html and the og card keep #1e4fff.
