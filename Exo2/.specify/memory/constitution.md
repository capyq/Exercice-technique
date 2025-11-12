<!--
Sync Impact Report:
- Version change: 0.0.0 → 1.0.0
- Initial constitution creation from README requirements
- Added principles: Semantic Compliance, Responsive Design, Accessibility Standards, Performance Optimization, CSS Methodology
- Templates requiring updates:
  ✅ Updated constitution template
  ⚠ Pending review of other template files for alignment
- Follow-up TODOs: Review and align all template files with new constitution principles
-->

# Exo2 Web Interface Constitution

## Core Principles

### I. Semantic Compliance (NON-NEGOTIABLE)

HTML MUST follow semantic structure and W3C standards. Every element MUST serve its intended semantic purpose. Validation against W3C standards is mandatory before deployment. Custom elements MUST have clear semantic meaning and proper ARIA attributes when necessary.

_Rationale: Ensures accessibility, SEO optimization, and long-term maintainability while providing a solid foundation for all other principles._

### II. Accessibility Standards (NON-NEGOTIABLE)

All components MUST meet WCAG 2.1 AA accessibility standards. Navigation MUST be keyboard accessible. Visual content MUST have appropriate alternative text. Color contrast ratios MUST meet minimum requirements. Screen reader compatibility is mandatory.

_Rationale: Ensures inclusive design and legal compliance while expanding user base to all abilities._

### III. Responsive Design First

Design MUST adapt fluidly across all device sizes. Mobile-first approach is mandatory. Breakpoints MUST be content-driven, not device-specific. Images MUST adapt orientation (portrait for desktop, landscape for mobile). No horizontal scrolling allowed except for intentional carousel functionality.

_Rationale: Ensures optimal user experience across all devices and future-proofs against new screen sizes._

### IV. Performance Optimization

Web performance criteria MUST be met. Images MUST be optimized for web delivery. CSS and JavaScript MUST be minified for production. Lazy loading MUST be implemented where appropriate. Core Web Vitals MUST pass Google's thresholds.

_Rationale: Ensures fast loading times, better user experience, and improved search engine rankings._

### V. CSS Methodology Standards

CSS MUST follow a recognized methodology (BEM, OOCSS, SMACSS, or similar). CSS preprocessors are encouraged with source files included. Naming conventions MUST be consistent throughout the project. CSS MUST be modular and reusable.

_Rationale: Ensures maintainable, scalable, and collaborative CSS development._

## Design Standards

### Typography Requirements

Font family MUST be Amaranth from Google Fonts with weights 400 and 700. Base text size MUST be 16px. Titles MUST be 23px. Subtitles MUST be 13px. Line height and spacing MUST ensure readability across all devices.

### Component Specifications

Header background images MUST fill available space regardless of resolution. Navigation MUST remain visible during page scroll (sticky behavior). Menu links MUST provide smooth scrolling to target sections with active state indication. Carousel MUST contain minimum 5 items with hover effects and horizontal scroll capability without visible scrollbars. Footer MUST be fully responsive.

## Development Workflow

### Code Quality Gates

All code MUST pass HTML validation before commit. CSS MUST be linted and follow established methodology. Cross-browser testing MUST be performed on major browsers. Accessibility testing MUST be conducted with automated tools and manual verification.

### Asset Management

All source files MUST be version controlled including preprocessor sources. Compiled assets MUST be included for deployment. Image assets MUST be optimized and include multiple formats when beneficial. External dependencies MUST be documented and version-locked.

## Governance

Constitution supersedes all coding preferences and shortcuts. All development decisions MUST align with core principles. Amendments require documentation of impact on existing components and user experience. Performance and accessibility compliance are non-negotiable and MUST be verified before any release.

**Version**: 1.0.0 | **Ratified**: 2025-11-12 | **Last Amended**: 2025-11-12
