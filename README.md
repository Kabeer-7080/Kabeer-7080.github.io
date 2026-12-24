# Mohamed Kabeer — Portfolio

Personal AI and Data Science portfolio built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The production site is built to `dist/`. Coursera certificate PDFs are kept in `public/certificates/` and are copied into the production build unchanged.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and deploys `dist/` to GitHub Pages when code is pushed to `main`.
