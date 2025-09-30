# Design Guidelines - روائع الجمال لتنسيق الحدائق

## Design Approach
**Reference-Based**: Drawing inspiration from modern landscaping and home service websites with a professional, nature-focused aesthetic that builds trust and showcases craftsmanship.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Blue: #1A73E8 (215 82% 50%) - Trust, professionalism
- Turquoise: #00BFA6 (169 100% 37%) - Nature, freshness
- Light Gray: #F5F7FA (210 25% 98%) - Clean backgrounds
- Dark Gray: #2E2E2E (0 0% 18%) - Text, headers

**Usage:**
- Blue for primary CTAs and main headings
- Turquoise for accents, icons, and hover states
- Light gray for section backgrounds (alternating)
- Dark gray for body text and footer

### B. Typography
**Font Family:** Cairo (Google Fonts)
- Headings: Cairo Bold (700) - sizes from 2.5rem to 1.25rem
- Body: Cairo Regular (400) - 1rem base
- Buttons/CTAs: Cairo SemiBold (600)
- All text right-aligned for RTL

### C. Layout System
**Spacing Units:** Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 (desktop), py-12 (mobile)
- Component gaps: gap-6 to gap-8
- Container: max-w-6xl centered

**RTL Considerations:**
- All navigation flows right-to-left
- Margins/padding reversed (mr instead of ml)
- Icons positioned on right side of text
- Grid reads right to left

### D. Component Specifications

**Header (Fixed/Sticky):**
- White background with subtle shadow
- Logo right-aligned with company name in Cairo Bold
- Navigation links centered with 1rem gap
- "اتصل الآن" button left-aligned: Blue background, white text, includes phone icon + 0561172817
- Mobile: Hamburger menu (right side)

**Hero Section:**
- Full-width background image: Lush garden with natural lighting
- Dark overlay (40% opacity) for text readability
- Content centered vertically and horizontally
- Heading: 3rem, white, Cairo Bold
- Subheading: 1.25rem, white/light opacity
- CTA button: Turquoise background, white text, larger size (px-8 py-4), blurred background for overlay buttons

**Services Cards:**
- 3-column grid (desktop), 2-column (tablet), 1-column (mobile)
- White cards with shadow on hover
- Icon/image at top (turquoise accent color)
- Title: 1.5rem, blue
- Description: 1rem, dark gray
- Subtle scale transform on hover

**Gallery:**
- 3-column masonry grid (desktop), 2-column (tablet), 1-column (mobile)
- Images with 4px rounded corners
- Hover: Scale 1.05 + shadow increase
- Overlay with project name appears on hover

**About Section:**
- Light gray background
- Single column max-w-4xl centered
- Heading: Blue, 2rem
- Body text: Dark gray, 1.125rem, line-height 1.8

**Testimonials:**
- 3 cards in row (desktop), stack on mobile
- White cards with left border (4px, turquoise)
- Quote icon (turquoise)
- Customer name: Bold
- Rating stars included

**Contact Form:**
- 2-column layout: Form left, info/social right
- Form fields: White background, border focus (blue)
- Labels above inputs (right-aligned)
- Submit button: Blue background, full-width
- Social icons: Circular, turquoise background, white icons
- Phone number prominent with icon

**Footer:**
- Dark gray background, white text
- 3-column grid: Logo/about, quick links, contact info
- Phone: 0541679046 with WhatsApp icon link
- Copyright centered at bottom

## E. Animations (Framer Motion)
**Subtle & Professional:**
- Fade in + Slide up for sections (50px travel)
- Stagger children in service cards and testimonials
- Duration: 0.6s, ease-out
- Trigger: When section enters viewport
- Hover animations: Scale, shadow changes only

## Images Required

**Hero:**
- Large banner: Beautiful landscaped garden with greenery, flowers, fountain (1920x800px)
- Professional photography with vibrant colors

**Services (6 images/icons):**
- Garden design/planning
- Artificial and natural grass installation
- Irrigation systems
- Vertical/wall gardens
- Canopies and tents
- Fountains and waterfalls

**Gallery (9-12 images):**
- Before/after garden transformations
- Close-ups of irrigation systems
- Completed garden projects
- Fountain installations
- Grass installations
- Various landscaping projects

**About:**
- Team working on garden (optional)

## Responsive Breakpoints
- Mobile: < 768px (single column, stacked)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (3 columns, full layout)

## Key UX Principles
- Clear call-to-action hierarchy: Phone numbers prominent
- Trust indicators: Customer testimonials, professional imagery
- Easy navigation: Sticky header, smooth scroll to sections
- Mobile-first: Touch-friendly buttons (min 44px height)
- RTL consistency: All interactions feel natural for Arabic readers
- Fast loading: Optimized images, minimal animations