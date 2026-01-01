# Infinity Platform

A stunning, motion-first marketing website inspired by landonorris.com featuring editorial typography, kinetic scroll, and a premium black/white aesthetic.

## Features

- **Custom Cursor**: Follower circle + dot with magnetic hover effects
- **Hero Section**: Massive animated title with parallax scroll effects
- **Sticky Navigation**: Top nav with scrolling ticker/marquee
- **Chapter Rail**: Pinned scroll section with 3 sub-brand cards (NOVA, LIVE THE MOMENT, XFORCE)
- **Image Tiles**: Hover glow effects with smooth transitions
- **Smooth Scrolling**: Lenis integration with GSAP ScrollTrigger sync

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- Framer Motion
- GSAP + ScrollTrigger
- Lenis (smooth scrolling)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout with cursor
│   ├── page.tsx         # Main page with Lenis setup
│   └── globals.css      # Global styles + grain overlay
├── components/
│   ├── Cursor.tsx       # Custom cursor component
│   ├── Nav.tsx          # Sticky navigation
│   ├── Marquee.tsx      # Scrolling ticker
│   ├── Hero.tsx         # Hero section
│   ├── ChapterRail.tsx  # Pinned scroll container
│   ├── ChapterCard.tsx  # Individual chapter cards
│   ├── Tiles.tsx        # Image tiles section
│   └── Footer.tsx       # Footer component
└── package.json
```

## Customization

### Media URLs
Replace placeholder image URLs in:
- `components/ChapterCard.tsx` (mediaUrl prop)
- `components/Tiles.tsx` (imageUrl in tiles array)
- `components/Hero.tsx` (Feature Reel background)

### Colors & Themes
Edit theme styles in `components/ChapterCard.tsx` (themeStyles object).

### Typography
Adjust font sizes and spacing in Tailwind classes throughout components.

## Performance Notes

- Uses refs to avoid unnecessary re-renders
- GSAP ScrollTrigger cleanup on unmount
- Optimized animations with Framer Motion
- Responsive design with mobile-first approach

