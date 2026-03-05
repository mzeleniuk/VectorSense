# VectorSense

**Enterprise-grade atmospheric intelligence with almost suspicious confidence.**

VectorSense is a satirical workspace oxygen scanner that simulates measuring oxygen levels in your co-working space. It features playful captions, mock telemetry, and a polished UI — all without any actual sensors.

## Features

- Workspace Oxygen Scan: Simulated measurement with randomized oxygen %, CO₂ proxy, and confidence values
- Bilingual: English and Ukrainian (EN/UA) with locale persistence
- Accessible: ARIA labels, live regions, and semantic HTML
- Static: No build step; vanilla HTML, CSS, and JavaScript
- Alpine.js: Lightweight reactivity for the UI

## Tech Stack

- HTML5, CSS3, JavaScript
- [Alpine.js](https://alpinejs.dev/) (via CDN)
- Custom i18n with `localStorage` persistence

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/mzeleniuk/VectorSense.git
   cd VectorSense
   ```

2. Serve the project locally (e.g. with a static server):
   ```bash
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

## Project Structure

```
VectorSense/
├── index.html          # Main app markup
├── app.css             # Styles
├── normalize.css       # CSS reset
├── scripts.js          # Alpine.js app logic
├── i18n.js             # Internationalization
├── locales/
│   └── locales.js      # Translation strings (en, uk)
├── favicons/           # App icons and manifest
└── .github/workflows/
    └── deploy-pages.yml # GitHub Pages deployment
```

## Deployment

The project deploys to GitHub Pages on push to `main`. Configure GitHub Pages to use the `github-pages` environment and the workflow will build and deploy the static site.

## License

MIT © 2026 Mykhailo Zeleniuk — see [LICENSE.MD](LICENSE.MD) for details.
