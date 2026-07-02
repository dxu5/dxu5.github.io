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

The build is fully static (relative asset paths), so:

1. `npm run build`
2. Copy the **contents** of `dist/` into the root of the `dxu5/dxu5.github.io` repo
3. Commit and push — GitHub Pages serves it at https://dxu5.github.io/

## Editing content

All resume content lives in one file: `src/data/resume.js`
(stats, highlights ribbon, experience, projects, skills, education, links).
The career timeline milestones are in `TIMELINE` in the same file.

The downloadable resume is `public/DerekXu_Resume.pdf` — replace that file to update it.
The headshot is `src/assets/headshot.jpg`.

## Keyboard

Number keys **1–6** jump between sections.
