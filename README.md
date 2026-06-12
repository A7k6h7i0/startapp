# Soft – SaaS, Software & AI Startup Theme

A pixel-faithful React replica of the [Soft WordPress theme](https://soft.ancorathemes.com/) built with modern tooling for ThemeForest-style product demos.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (scroll animations, counters, transitions)
- **Lucide React** (icons)

## Features

- Fully responsive layout (mobile, tablet, desktop)
- Dark AI/SaaS aesthetic matching the original theme
- Animated hero, stats counters, parallax text, sticky step cards
- Infinite marquee sections
- Monthly / yearly pricing toggle
- FAQ accordion
- Newsletter signup
- Working images via Unsplash CDN (no broken links)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Sections

1. Hero – AI SaaS headline, ratings, CTA, hero imagery
2. Features – Digital growth cards with images
3. Stats – Animated counters
4. Parallax – Floating keywords + headline
5. CTA – Innovation cards
6. Testimonials – Customer reviews
7. Partners – Trusted companies
8. Steps – Sticky stacked workflow cards
9. Marquee – Visual Sparks / Ideas Unlimited
10. Pricing – 3-tier plans with billing toggle
11. FAQ – Accordion
12. Newsletter – Email signup

## Customization

- Content & data: `src/lib/data.ts`
- Theme colors & styles: `src/app/globals.css`
- Section components: `src/components/sections/`
