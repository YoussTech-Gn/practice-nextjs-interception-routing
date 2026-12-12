# Next.js interception and parallel routes

A learning project demonstrating App Router interception and parallel routes through a feed, gallery and modal views. The sample feed uses generated text and local images.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000/feed`. Navigate to a photo or profile from the feed, then compare that navigation with opening its URL directly. The `app/feed/@modal` and `app/feed/gallery/@modal` directories contain the intercepted routes; the corresponding full-page routes live under `app/`.

## Checks

```sh
npm run lint
npm run build
```

This repository is an educational routing experiment, not a production feed.
