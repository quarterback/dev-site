# AAR: share cards and metadata (2026-12-17)

## Intent
Every page on ronbronson.dev gets a title, a meta description and a working share card, consistent with ronbronson.design and ronbronson.com.

## What changed
- Titles use one separator everywhere: "Page | Ron Bronson". Five pages and the project template used a dash before.
- The projects page and the protocol-native applications page had no Open Graph tags. Both now have og type, site name, title, description, URL and the 1200 by 630 social card, with a large Twitter card.
- The front page share image was the raw 1400 by 933 photo, which share previews crop. It now uses the 1200 by 630 social card like the rest of the site.

## Not changed
- Descriptions stay as written.
- The 404 page keeps noindex and no card.

## Checks
- An audit of every page shows title, description, og:image, og:title and a large Twitter card on all but the 404 and the template.
