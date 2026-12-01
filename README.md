# BLK MKT Productions — static HTML/CSS site

Plain HTML + one stylesheet + one small script. No build step, no framework.

## Setup
1. Upload the folder to any static host (Netlify, Cloudflare Pages, GitHub Pages, S3, plain Apache/Nginx).
2. Local preview: `python3 -m http.server` (or `npx serve`) from this folder, then open http://localhost:8000.

## Structure
- `index.html`, `about/`, `services/`, `rental/`, `contact/`, `cases/`, `cases/tradeit/`, `cases/ukic/`: each page is a folder with `index.html`, so `/about` style URLs work as before.
- `404.html`: not-found page (most static hosts pick this up automatically).
- `css/global.css`: all design tokens and styles (the Astro global.css plus the expertise panel styles).
- `js/site.js`: theme toggle, expertise panel (hover / wheel / touch swipe), rental category filter.
- `brand/`: logo (dark and light theme versions), favicon, share image and the background pattern SVGs.
- Media sits at the site root, where the pages expect it: `hero.mp4`, client logos, `Event-BG.png`, `cases/*/` photos and `rentals/` product shots. Keep new assets at the root too; there is no `public/` folder in a static site.

## Still to do 
- Contact form posts to `/api/contact`. Point `action` at a form service (Formspree, Netlify Forms, etc.) or your own endpoint.
- Testimonials are placeholders.
- Header, footer and CTA are repeated in every page. Edit all pages (or search-and-replace) when you change them.
