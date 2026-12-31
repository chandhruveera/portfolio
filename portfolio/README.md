# Chandhru V, iOS engineer portfolio

React + Vite, single page.

- `src/data.js`: all career content, contact links, skills and job-match keywords. Edit this first.
- `src/Stage.jsx`, `src/screens.js`: the 3D iPhone in the projects section (three.js) and its concept screens; `public/hero.webp` is the still image shown without WebGL.
- `public/chandhru.webp`: profile photo, a cutout with a transparent background.
- `src/main.jsx`, `src/styles.css`: page and styling.
- Light and dark mode: colours are the variables at the top of `src/styles.css`; the script in `index.html` picks the theme before first paint.
- `public/Chandhru_iOS_Developer_Resume.pdf`: the file behind every résumé link. Replace it when the résumé changes.

`npm install`, then `npm run dev`. `npm run build` writes the site to `dist/`, ready for Vercel, Netlify or any static host at a domain root.
