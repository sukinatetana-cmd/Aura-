# Aura Digital Asset Studio

Static, multi-page website for Aura Digital Asset Studio. The site uses semantic HTML, shared CSS and lightweight JavaScript, and is published from the root of the `main` branch on GitHub Pages at https://aura.cx.ua/.

## Pages

- `index.html` — studio homepage, service directions, journal preview and services.
- `about.html` — studio philosophy, engineering standards and migration approach.
- `blog.html` — journal articles.
- `invest.html` — service scope, redesign and domain migration details.
- `articles/` — individual journal articles with Article structured data.

## Local preview

Run `python3 -m http.server 4173` from the repository root and open http://localhost:4173/.

The `assets/` directory contains the optimized WebP photographs used across the site. The domain is configured by the root `CNAME` file.
