# Research: UI Specification from Galactic Center Mockup

**Date**: 2025-11-12  
**Scope**: Resolve unknowns and document design choices for navigation, carousels, images, typography, accessibility, and performance.

## Decision 1: CTA ("voir plus") Behavior

- Decision: Navigate to a dedicated detail page in the same tab
- Rationale: Simplest mental model, supports deep links and SEO; consistent with mockup card CTA semantics
- Alternatives:
  - Modal overlay: faster but increases a11y complexity (focus trap, scroll freeze)
  - Inline expansion: keeps context but reflows layout and complicates carousel track height

## Decision 2: CSS Methodology & Preprocessing

- Decision: BEM naming; optional Sass for authoring with compiled CSS checked in
- Rationale: Predictable class composition; easy team onboarding; Sass enables variables and mixins without runtime cost
- Alternatives: Utility-first only (e.g., heavy atomic classes) — rejected to keep HTML semantic and classes meaningful; SMACSS acceptable but BEM clearer for components

## Decision 3: Carousel Mechanics

- Decision: CSS Scroll Snap for track/viewport + progressive enhancement via small JS for arrow controls, keyboard, and active item handling
- Rationale: Native smooth scrolling and momentum on touch; minimal JS; accessible with proper roles and focus management
- Alternatives: Full JS carousel libraries — heavier; pure CSS with no JS — arrows and keyboard less reliable

## Decision 4: Image Art Direction & Orientation

- Decision: Use <picture> with media queries to swap portrait (desktop) vs landscape (mobile) sources; fallback to <img> with object-fit: cover
- Rationale: Ensures correct cropping and composition per device while keeping layout stable
- Alternatives: Single image with CSS cropping — simpler but may waste bandwidth and produce poor composition

## Decision 5: Breakpoints

- Decision: Content-driven breakpoints around ~600px (mobile), ~1024px (tablet/desktop) with additional tweaks as necessary
- Rationale: Matches typography and card grid requirements; aligns with common device ranges
- Alternatives: Device-specific breakpoints — not future‑proof per constitution

## Decision 6: Accessibility & Reduced Motion

- Decision: All interactive elements keyboard operable; visible focus; aria-labels for carousel controls; `prefers-reduced-motion` disables nonessential animations
- Rationale: WCAG 2.1 AA compliance and inclusive UX

## Decision 7: Performance Strategy

- Decision: Optimize images (responsive sizes, modern formats where available), defer JS, minify CSS/JS, lazy-load below-the-fold images; ensure no layout shift from late-loading assets
- Rationale: Meet LCP/TTI/CLS targets

## Decision 8: Validation & Tooling

- Decision: Use W3C validator during CI (manual for this exercise), run Lighthouse + axe audits locally; CSS/HTML linters optional
