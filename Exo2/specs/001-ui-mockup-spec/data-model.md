# Data Model (Component Entities)

This feature is a static UI; entities represent UI components and their key properties for testing and content binding.

## Entities

### NavigationSection

- id: string (anchor target)
- label: string
- isActive: boolean (derived from intersection/scroll position)
- order: number

### Carousel

- id: string
- label: string (e.g., "Carrousel – vignette simple")
- items: [CarouselCard]
- visibleCount: number (varies by viewport)
- controls: { prev: button, next: button }
- ariaLabel: string

### CarouselCard

- id: string
- title: string
- category: string (e.g., Star, Galaxy, Black hole)
- description: string (short)
- image: { alt: string, portraitSrc: URL, landscapeSrc: URL }
- cta: { label: string ("voir plus"), href: URL }

### FooterCluster

- title: string
- links: [{ label: string, href: URL }]
- social: [{ name: string, href: URL, icon: string, ariaLabel: string }]

## Validation Rules

- Each NavigationSection must map to a unique anchor id
- Each Carousel must contain at least 5 CarouselCard items
- Each CarouselCard must include alt text for image and a CTA href
- Color contrast of text in cards and footer must meet WCAG 2.1 AA
- Keyboard focus must be visible on links and controls

## Relationships

- Page contains many NavigationSections
- Page contains two Carousels (can be generalized to many)
- Each Carousel has many CarouselCards
- Footer contains many FooterClusters and social links
