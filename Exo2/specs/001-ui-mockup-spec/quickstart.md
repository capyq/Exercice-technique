# Quickstart: UI Mockup Feature

## Purpose

Guide manual + automated verification of navigation, carousels, responsive layout, accessibility, and performance.

## 1. Open Page

1. Load `frontend/src/index.html` in a modern browser.
2. Verify Amaranth font applied (check computed font-family).

## 2. Navigation

1. Scroll down — header remains visible.
2. Click "Carrousel" link — smooth scroll and active state animation.
3. Tab through links — focus outline visible, logical order.

## 3. Carousel Interaction

1. Confirm ≥5 cards present.
2. Hover a card — slight scale (no layout shift).
3. Use ArrowRight / ArrowLeft with carousel focused — items advance.
4. Activate previous/next buttons — same behavior.
5. Check scrollbars hidden (no visible native bars).

## 4. Responsive Behavior

1. Resize to mobile width (~375px) — images landscape.
2. Resize to desktop width (~1280px) — images portrait.
3. No horizontal page scrolling.

## 5. Accessibility

1. Run axe (browser extension) — zero critical issues.
2. Inspect carousel controls for aria-labels.
3. Verify color contrast using a contrast checker (≥4.5:1).
4. Enable reduced motion OS setting — active-link animation simplifies.

## 6. Performance

1. Run Lighthouse (Performance + Accessibility) — targets: LCP ≤ 2.5s, TTI ≤ 3.0s, CLS < 0.1.
2. Ensure offscreen images have `loading="lazy"`.

## 7. Validation

1. Run HTML through W3C validator — zero errors.
2. Check no console errors during interaction.

## 8. Next Steps

Proceed to generate tasks with `/speckit.tasks` to implement production HTML/CSS/JS according to this plan.
