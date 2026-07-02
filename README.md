# Derek Xu — personal site

Personal site for Derek Xu, designed as an editorial profile: warm ivory paper,
ink text, terracotta accent, set in Fraunces & Newsreader. React + Vite, one-page scroll.

## Run locally

```sh
npm install
npm run dev        # http://localhost:5173
```

## Build

```sh
npm run build      # outputs static site to dist/
npm run preview    # serve the built site locally
```

## Deploy to dxu5.github.io

This repo **is** [`dxu5/dxu5.github.io`](https://github.com/dxu5/dxu5.github.io).
Every push to `main` triggers the GitHub Actions workflow
(`.github/workflows/deploy.yml`), which builds the site and deploys it to
GitHub Pages at https://dxu5.github.io/ — no manual steps.

The old 2022 site is preserved on the `master` branch.

## Editing content

All resume content lives in one file: `src/data/resume.js`
(stats, highlights ribbon, experience, projects, skills, education, links).
The career timeline milestones are in `TIMELINE` in the same file.

The downloadable resume is `public/DerekXu_Resume.pdf` — replace that file to update it.
The headshot is `src/assets/headshot.jpg`.

## Keyboard

Number keys **1–6** jump between sections.
