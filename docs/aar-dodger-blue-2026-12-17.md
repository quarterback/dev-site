# AAR: dodger blue for the cobalt rooms, 17 December 2026

## What Ron asked for
Change the blue on ronbronson.dev to dodger blue (#1e96fc), the blue from his palette. Cherry and porcelain become the ronbronson.design colors, so the two sites stop sharing a cobalt.

## What changed
- Every cobalt (#1f2bff) ground is now #1e96fc: the projects room (room.css), Under the hood (under-the-hood.css), the home page (research.css), the blue project pages (slabs.css, body.pg-blue), the workshop pull tab (workshop.css), the page dissolve cover (dissolve.js) and the theme color in index.html.
- Text on those grounds moved from white to near black (#0b0b14), with #16244a for secondary text. White on dodger blue measures 3.08:1, which only passes for large type, so body text, labels and links could not stay white.
- Lime highlights became white, used for fills, strokes and large type only. The Occupant Indices ticker keeps its dark navy strip with its original white, lavender and lime text, which still reads on navy.
- Under the hood tokens: accent white, on-accent near black, white formula panel, dark red (#5c0b22) for Hall of Famers below the line. The Marginal Player Line caption now says white and dark red dots.
- The stack map source (tools/stack-map/src) uses the same inks, and assets/stack-map.js was rebuilt with npm run build.

## Left alone
- The white project pages keep their electric blue (#1e4fff) headings and links. Dodger blue on white measures 3.08:1, too low for links and small labels.
- arcade.html and the og card keep #1e4fff.

## Checked
Local screenshots of the home page, the projects page and a blue project page at 1440 px: all text reads on the new ground.
