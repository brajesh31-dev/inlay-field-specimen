# Inlay Field Specimen

A fictional graphic-arts portfolio template and live bounded composition bench. The independently written site presents three original SVG specimen studies, a process and privacy note, and a real partition editing interface. The design combines oversized serif type, ink-blue margins, warm paper, coral and ochre fields. It is a static HTML/CSS/JS site, not a Framer project export or marketplace template.

![Original inlay field cover](site/art/folio.svg)

[Home](https://brajesh31-dev.github.io/inlay-field-specimen/) · [Specimens](https://brajesh31-dev.github.io/inlay-field-specimen/work.html) · [Live bench](https://brajesh31-dev.github.io/inlay-field-specimen/bench.html) · [Notes](https://brajesh31-dev.github.io/inlay-field-specimen/notes.html)

## Portfolio structure

- Home: oversized studio masthead, original full-width field composition, three linked specimen thumbnails and clear live-bench entry.
- Specimens: three fictional studies in large image-and-text rows with numbered captions and links to the editor. No invented clients, credentials, transactions or commercial offers.
- Bench: actual SVG color region partitions and selected region controls, area and adjacency receipts, applied/draft diagrams.
- Notes: model summary, independent design provenance, privacy and scope limits.
- Custom missing-page route and sitemap for the four canonical pages.

## Interaction

The symbolic field is 12×8 integer units with an initial vertical split at x7, yielding left7×8 and right5×8. Choose an actual leaf region, seam direction and positive integer offset within its dimension. Split replaces the selected leaf with two children; each child retains the corresponding part of the rectangular field. Merging is permitted only when both siblings are current leaves. It restores precisely their parent rectangle. No arbitrary overlapping, deleting or merging merely adjacent regions. The draft updates immediately; Apply copies a changed valid draft, Undo restores last applied snapshot, Reset returns to original split. Maximum16 leaves; history32. State is ephemeral in page memory.

| Example | Regions | Area | Adjacencies |
|---|---:|---:|---:|
| Initial left7/right5 | 2 | 96 | 1 |
| Split left at x3 | 3 | 96 | 2 |
| Split new left horizontally at y3 | 4 | 96 | 4 |
| Merge two horizontal siblings | 3 | 96 | 2 |

The actual SVG viewBox360×240 scales each integer coordinate by30. The selected draft region has a white outline. Every leaf's origin, width, height, area and adjacent-region identifiers with shared-boundary lengths are displayed in a table. Adjacency requires a shared positive-length segment, not corner contact. A separate unit-cell oracle independently fills the entire96-cell plane and counts neighboring unit edges to cross-check exact adjacency.

## Design system

The visual identity is deliberately graphic rather than schematic: warm paper background, dark blue text, muted red accents and flat original color-field illustrations. The title uses system Georgia and compact spaced system labels; the layout stacks at smaller widths and does not depend on third-party fonts or images. All SVG illustrations are independent original studies. The fixed graphical model is abstract, not a physical material, manufacturing or engineering plan.

The official public [Kerning Framer listing](https://www.framer.com/marketplace/templates/kerning/) informed only the broad specimen-book hierarchy of image-led work, captions and process notes. No marketplace source, asset, branding, proprietary layout or animation was copied, and there is no Framer affiliation or claim of compatibility with the proprietary editor.

## Run and verify

Serve the static site directory over HTTP, no runtime dependencies. Node24 npm test enumerates every possible first split and every legal second split and checks independent unit-cell coverage and adjacency, deeper deterministic sequences, exact sibling merge inverse, invalid bound handling and snapshots. Hosted browser fixture checks actual navigation from home, real SVG rectangles, draft isolation, nested split and sibling-only merge, keyboard/touch, history, invalid offset, strict mobile overflow/local table and all four canonical pages plus custom404/errors at four widths × two motion settings. See the completed launch evidence below.

No private information, analytics, account, contact forms, upload, persistence, real maps or measurements. Public source availability does not grant a distribution license.

[Model](docs/MODEL.md) · [Design](docs/DESIGN.md) · [Testing](docs/TESTING.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Security](SECURITY.md) · [Contribution](CONTRIBUTING.md) · [Notice](NOTICE.md)

## Verified launch, 2026-12-29 UTC

**[Live original portfolio](https://brajesh31-dev.github.io/inlay-field-specimen/) · [Interactive partition bench](https://brajesh31-dev.github.io/inlay-field-specimen/bench.html)**

Initial complete source commit `77d87b82dda4b134cdb07d5585b8c434abe47175` contained exactly 33 original files, 43,572 bytes. Every frozen path, Git file mode, size and blob hash was compared against the actual repository tree.

| Evidence | Completed result |
| --- | --- |
| [Pages workflow](https://github.com/brajesh31-dev/inlay-field-specimen/actions/runs/52572233281) | Three Node model tests passed; eight hosted Chromium width/motion journeys and verified deployment succeeded. |
| [CodeQL workflow](https://github.com/brajesh31-dev/inlay-field-specimen/actions/runs/52572233432) | JS/TS and Actions analyses passed and uploaded their results. |
| Source independent oracle | 114,964 model assertions, including all legal first and second splits and deeper operations. |
| Additional oracle | 24,000 exact operation states, 152,233 positive shared-edge receipts, and 11,054 invalid operations correctly rejected without changing state. |
| Deployed editor | Native split directions, real draft/applied SVG geometry, sibling-only merge guard, apply/undo, invalid offset and reset verified. |
| Repository health | Main only; no open pull requests or issues; zero open CodeQL, Dependabot, malware and secret scanning alerts observed. |

### Read a partition proof

The initial composition has exactly two regions: R0 occupies 7×8 units at (0,0), R1 occupies 5×8 at (7,0). Their areas 56 and 40 total 96; the one shared boundary is length8. Splitting R0 vertically at offset3 adds a third leaf (R00). Its sibling R01 and R1 give a two-adjacency chain. The applied specimen stays at two rectangles. Splitting R00 horizontally at offset3 yields four draft rectangles and four adjacencies; the new top/left child area9 and lower child area15 account for the prior area24. Their adjacency with the larger vertical rectangle is divided into shared lengths3 and5, while the complete digital field still totals96. Attempting to merge R01 now is disallowed because its sibling is a branch, not a leaf. Selecting R000 permits a sibling merge back to R00, restoring three regions and two adjacencies. Apply transmits this valid draft only within page memory; Undo restores the earlier two-region composition and empty history. An offset beyond the selected region dimension is disabled rather than clamped into a false geometry result. Reset returns the initial selection and offset.

The resulting diagrams and original gallery illustrations are deliberately symbolic. The editor does not generate material quantities, physical measurements, fabrication layouts or workshop instructions. There is no user account, server-side state, analytics, runtime dependency, package release or distribution license. [Testing details](docs/TESTING.md) records the exact coverage and its limitations.
