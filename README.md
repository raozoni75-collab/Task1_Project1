# Pulse — Responsive Focus Timer

**DecodeLabs Full Stack Development Internship — Project 1: Responsive Frontend Interface**

Pulse is a distraction-free focus timer with habit streaks, built as a fully responsive
frontend interface using **only HTML, CSS, and vanilla JavaScript** — no frameworks.

## Live Demo
Open `index.html` in any browser, or deploy the folder to GitHub Pages / Netlify.

## Key Requirements Covered

- **Semantic HTML5** — `header`, `nav`, `main`, `section`, `article`, `footer` landmarks for accessibility and SEO.
- **Mobile-first responsive design** — single-column base layout, expanded with `min-width` media queries at `768px` (tablet) and `1024px` (desktop).
- **CSS Grid** for macro page layout (hero, feature grid, footer columns) and **Flexbox** for micro components (nav bar, buttons, timer controls).
- **Fluid typography** using `clamp()` so headings and body text scale smoothly across screen sizes.
- **2025 design palette** — Mocha Mousse, Ethereal Blue, and Moonlit Grey, paired with Montserrat (display) and Open Sans (body), max 2 font families / 3 weights.
- **Vanilla JavaScript state management** — a real working countdown timer (start/pause/reset), session-length picker, and a daily streak counter saved to `localStorage`.
- **Accessibility (WCAG)** — skip-to-content link, visible focus states, `aria-live` timer updates, `aria-expanded` mobile menu, `prefers-reduced-motion` support, and color contrast checked for text vs. background.

## Project Structure

```
pulse-app/
├── index.html        # Semantic page structure
├── css/
│   └── style.css      # Mobile-first styles, design tokens, media queries
├── js/
│   └── script.js       # Nav toggle + timer logic (state management)
└── README.md
```

## Design Decisions

- **Signature element:** the "focus ring" motif (concentric pulsing circles behind the
  hero, and the SVG progress ring in the timer) ties the brand name *Pulse* directly to
  the product's core action — running a focus session.
- **Color usage:** Mocha Mousse and Ethereal Blue are used as accents (icons, borders,
  progress rings) rather than large text backgrounds, so all body text stays on
  high-contrast ink/white/grey surfaces for readability.
- **Interactivity:** the timer is a genuine working feature, not a decorative mockup —
  it demonstrates JavaScript state management (running/paused/complete states) as
  required by the project brief.

## How to Test Responsiveness

1. Open `index.html` in a browser.
2. Open DevTools → Toggle device toolbar.
3. Check breakpoints at ~375px (mobile), 768px (tablet), and 1024px+ (desktop).

---
Built for the DecodeLabs Industrial Training Kit, Batch 2026.
