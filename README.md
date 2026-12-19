# Nimbus: Soft Landing Page

A responsive, accessible landing page for a fictional SaaS product, "Nimbus." Built with React, TypeScript, Vite and Framer Motion as Task 1 of the Arrowstack Frontend Development Internship (Batch 2026).

**Live demo:** _add your Vercel link here_
**Demo video:** _add a 15 to 30 second screen recording here_

## Design

The look is soft and handmade: a flat cream background, blush, sage and lavender accents, italic serif headings, rounded shapes and slow, gentle motion. There are no gradients, glows or heavy shadows.

- **Colours:** cream `#FFF8F0`, blush `#F4C2C2`, sage `#B2C9AB`, lavender `#D9CCEB`, with plum-brown text
- **Type:** Playfair Display (headings), Nunito (body), Caveat (handwritten notes, used sparingly)
- **Motion:** blobs morph and drift slowly, cards lift on hover, and text fades in as you scroll. Everything stops when reduced motion is on.

## Sections

1. Navbar with a mobile menu
2. Hero with a staggered headline and a live stats card
3. Customer logo chips
4. Features grid
5. How it works (three steps)
6. Pricing with a monthly/yearly switch
7. Testimonials
8. FAQ accordion
9. Signup form with validation and loading, success and error states
10. Footer

## Tech stack

- React 18 with TypeScript (strict mode)
- Vite for development and builds
- Framer Motion for animations
- Plain CSS with design tokens in `:root`

## Getting started

Requires Node.js 18 or later.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks and builds to dist/
npm run preview    # serves the production build
```

## Project structure

```
src/
├── components/
│   ├── Blob.tsx          Decorative shapes with scroll parallax
│   ├── FadeUp.tsx        Scroll-reveal wrapper
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── LogoStrip.tsx
│   ├── Features.tsx
│   ├── HowItWorks.tsx
│   ├── Pricing.tsx
│   ├── Testimonials.tsx
│   ├── FAQ.tsx
│   ├── SignupCTA.tsx
│   └── Footer.tsx
├── data.ts               All copy, prices and FAQs (edit text here)
├── App.tsx               Section order
└── index.css             Colours, fonts, shapes and component styles
```

## Accessibility

- Semantic landmarks (`header`, `main`, `nav`, `footer`) and one `h1` per page
- A skip link for keyboard users
- Visible focus rings on every interactive element
- ARIA on the mobile menu (`aria-expanded`), billing switch (`role="switch"`), FAQ (`aria-expanded`, `aria-controls`) and form (`aria-invalid`, `aria-describedby`, live regions)
- Body text meets 4.5:1 contrast on cream; text on tinted sections uses plum
- Motion is disabled for users who ask their device to reduce it

### Still to verify

- [ ] Full keyboard walkthrough of every section
- [ ] Screen reader pass with VoiceOver or NVDA
- [ ] Lighthouse accessibility score of 90 or higher

## Known limitations

- The design is an original interpretation of the brief, not a pixel-for-pixel copy of a Figma file.
- Customer names, quotes, stats and logos are placeholders.
- The signup form simulates a request and does not send real emails.
- No automated tests yet.

## Next improvements

1. Add tests with Vitest and React Testing Library for the form and billing switch.
2. Connect the form to a real backend with rate limiting.
3. Replace the placeholder logos and quotes with real customer content.
4. Add analytics events on CTA clicks.

## Author

**Your Name**, Frontend Development Intern at [Arrowstack](https://arrowstack.in)
