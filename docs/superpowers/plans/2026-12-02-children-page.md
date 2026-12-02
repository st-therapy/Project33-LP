# Children landing page

## Approved scope
Create a local sibling of the adult landing page using the supplied Japanese copy in full. Retain the broad hero / service / about / price / FAQ structure and responsive behavior. Use bright yellow/orange waves and a replaceable hero-photo placeholder; reuse the existing practitioner's portrait.

## Implementation
- [x] Add children.html and a scoped css/children.css, sharing common layout/behavior with style.css and main.js.
- [x] Derive two warm wave SVGs without altering the adult SVGs.
- [x] Connect adult header/footer child links to children.html and provide reciprocal adult links.
- [x] Validate supplied content, local links, asset paths, CSS scope and price/time consistency; request a focused independent review.

## Verification results
- Static HTML nesting, unique IDs, fragment targets, relative file references and UTF-8 checks passed.
- Both wave SVGs parsed as XML; CSS asset references and brace balance passed.
- Six services, three consultation steps and three consistent child consultation CTAs are present; supplied credentials, FAQ categories and evaluation caveats were checked.
- Independent static review found an SVG aspect-ratio mismatch; both child SVG roots now use preserveAspectRatio="none" so their contours fill the configured background dimensions.
- Shared adult CSS, JavaScript and wave SVGs were not changed. Only its two child-page links were enabled.
- Browser rendering remains unverified for the reason below.

## Decisions
- Existing phone destination is reused for the child consultation CTA; no unprovided LINE/form URL is invented.
- Service and FAQ categories are informational cards. No adult detail/FAQ content is reused as child-specific answers.
- Preserve all supplied credentials, price wording and caveats without adding tax claims or treatment promises.
- Hero photo placeholder is explicitly marked and replaceable in HTML. No fabricated child photos.
- Local-only work in the established repository; no publication.

## Verification limit
The previous browser escalation was blocked by automatic approval-review credit exhaustion. Do not bypass that restriction. Use static checks and code review; disclose that new page rendering is unverified until browser verification is available.
