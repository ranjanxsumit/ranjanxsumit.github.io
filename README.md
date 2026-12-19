# react-portfolio

My personal site: https://ranjanxsumit.github.io/react-portfolio/

It's a single page covering how I work, what I've built at work and on my own, and how to reach me. Built with React, TypeScript and Vite, with plain CSS. No UI library.

## Running it locally

You need Node 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

`npm run build` writes the production build to `dist/`, and `npm run preview` serves that build locally if you want to check it before pushing.

## Where things are

- `src/data.ts` has all the text, links, projects and skills. Most edits only touch this file.
- `src/App.tsx` is the page layout, one component per section.
- `src/styles.css` has the styling, including the light and dark themes and the scroll animations.
- `src/NetworkCanvas.tsx` draws the animated graph behind the header.
- `public/` holds the photo, the resume PDF and the project screenshots.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to the `gh-pages` branch. GitHub Pages serves that branch. The Vite config uses a relative base path, so the build works whether the site lives at the root of a domain or under `/react-portfolio/`.
