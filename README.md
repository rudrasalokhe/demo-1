# City Studio Manchester

A responsive website concept for City Studio Manchester, using original studio photography, locally hosted fonts, and GSAP scroll animations.

## Run locally

Requires Python 3. No package installation or build step is needed.

```sh
python -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open http://localhost:4173. On Windows, `start-local.ps1` runs the same server from the project directory.

## Features

- Layered hero photography and animated display typography.
- Scroll-driven parallax and an expanding, pinned image reveal on desktop.
- Seven selectable studio sets, with details and booking preferences.
- Responsive mobile layouts and reduced-motion support.
- Session, date, time and contact-detail selection with a downloadable booking summary.

## Deploy to Vercel

Import this repository with the project root set to the repository root. The included `vercel.json` selects `dist` as the output directory and skips installation and builds because the website is already static. Git pushes to `main` trigger Vercel's connected deployment.

## Booking status

This is an independent design concept. The booking flow uses sample slots and creates a demo summary. It does not check live availability, reserve a slot, send enquiries or accept payments.

## Project files

- `dist/`: the complete static website; deploy this directory to a static host.
- `start-local.ps1`: Windows local launch script.
- `build-preview.py`: generates self-contained local previews and interaction checks.
- `content-sources.json` and `image-sources.json`: business information and image provenance.

Motion techniques were informed by JavaScript Mastery's [GSAP tutorial](https://www.youtube.com/watch?v=AW1yfBKRMKc). GSAP and ScrollTrigger are vendored locally under their included license headers.
