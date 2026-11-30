# Responsive homepage implementation plan

**Goal:** Keep the 1440px design as the maximum width and fit smaller screens without clipping content.

**Architecture:** CSS-only responsive overrides scoped to the homepage. Use fluid section widths, wrapping text and content-driven heights; switch dense rows to vertical layouts on small screens. Keep the existing wave SVGs, content, destinations and modal behavior.

**Tech stack:** Existing HTML/CSS/JavaScript; Chromium headless for viewport checks when available.

**Approved direction:** User approved a centered maximum width of 1440px, fluid layouts below it, and safe horizontal spacing for text and controls.

## Tasks
- [x] Confirm the fixed 1440px body/site and fixed section widths cause narrow-screen overflow.
- [x] Adjust the homepage frame, header, hero, sections, cards and footer in css/style.css; wrap three long service headings in semantic phrase spans in index.html.
- [x] Check 1440, 1366, 1024, 1000, 768, 700, 390 and 320px for overflow, text fit and overlapping cards; check service-modal opening and body scroll lock at 320px. Navigation destinations and scripts are unchanged.

## Verification
- Headless Chrome: all eight widths have document width equal to client width, no overflowing text/link elements and no overlapping cards.
- Inspected rendered screenshots of hero, services, price and FAQ at desktop/mobile sizes. Mobile header precedes the photo; copy appears below it.
- At 320px the service dialog opens within the viewport, locks page scroll, and its content has no horizontal overflow.
- Independent code review found no critical or important blockers.
- QA artifacts and the local verification script are in ../.responsive-qa relative to the repository, outside published site files.

## Review focus
- Preserve the desktop art direction and corrected wave contours.
- Keep hero faces visible on mobile without placing the main copy over them.
- Preserve FAQ 3+2 grouping while it remains readable; stack on small screens.
- Let price cards grow with wrapped text and keep the flow order.
- Scope the change to the homepage; standalone detail/FAQ pages are separate layouts.
