# Interaction Contracts

This UI is static with no network API. Contracts define expected user interactions and accessibility behaviors.

## Navigation Contract

- Sticky header remains fixed at top
- Clicking a nav link scrolls smoothly to its section (≤ 500ms animation)
- Active link updated when section top crosses 30% viewport threshold
- Focus order: Logo (if any) → nav links left to right → main content

## Carousel Contract

- Each carousel exposes previous/next buttons (role="button", aria-label)
- Keyboard support: ArrowLeft / ArrowRight scroll by one snap item
- Focus moves only when user triggers navigation, not automatically
- Items are in a scroll-snap container with `aria-roledescription="carousel"`
- `aria-live="off"` (no automatic announcements)

## Card Contract

- Card acts as container (no role) with focusable CTA link
- Image has descriptive alt text
- Hover/focus scale does not exceed 1.05 and does not cause layout shift (transform only)

## Footer Contract

- Logical reading order: clusters left→right, then social icons
- Icons have aria-label with their platform name

## Performance Contract

- Largest image in viewport loaded eagerly; others lazy (`loading="lazy"`)
- Total blocking time under 300ms on reference device (simulated Slow 4G + mid-tier mobile)

## Reduced Motion Contract

- If `prefers-reduced-motion: reduce`, disable scroll-linked animations and active-link animation simplifies to instant state change.
