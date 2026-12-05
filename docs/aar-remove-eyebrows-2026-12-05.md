# AAR: Remove eyebrow labels (2026-12-05)

**Instruction.** Ron: "remove all eyebrows."

**Changes.** A scan of every public page for a short label sitting directly above a heading or a standfirst found five. All are gone:
- `index.html`: "Featured project · October 2026" above the Tallmere 311 heading, and its `.tallmere-date` style.
- `atproto/index.html`: "Protocol-Native Applications" above the page title, and its `.project__kicker` style.
- `page-types/catalogue.html` and `page-types/catalogue-story.html`: the same "Protocol-Native Applications" label in the page type templates, so new pages don't copy it.
- `projects/glowrm.html` and `projects/leafroll.html`: "The pitch" and "The premise" labels in front of each project's standfirst.

**Left alone.** Metadata under titles (the project line under each lede, bylines on writing, dates in the talks list), the page type banner on internal `page-types/` files and the Projects tab, none of which sit above a heading as a label. Pages in `archive/` are unlinked and unchanged.
