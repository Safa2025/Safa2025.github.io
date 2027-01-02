# Safa Jelassi - Portfolio

Source code of [safa2025.github.io](https://safa2025.github.io), my bilingual (English and French) portfolio.

![Portfolio home page](assets/img/og.png)

## Features

- Interactive 3D node network drawn on a canvas, disabled for reduced-motion and data-saving users
- Project cards with technology filters and a details dialog
- Terminal mode: `help`, `projects`, `skills`, `open <project>`
- Two demos in the browser: a network topology that recomputes the shortest path with Dijkstra, and a dashboard of simulated metrics
- Dark and light themes, English and French content, CV in both languages

## Stack

HTML, CSS and JavaScript modules. No framework, no build step and no tracking cookies. Hosted on GitHub Pages.

## Quality

Lighthouse, mobile, measured on the live site on 1 January 2027: performance 99, accessibility 100, best practices 100, SEO 100.

## Run locally

```powershell
python -m http.server 8080
```

Then open http://localhost:8080.

## Structure

| Path | Content |
|---|---|
| `js/data.js` | Projects and skills |
| `js/i18n.js` | English and French texts |
| `js/hero.js`, `js/topology.js`, `js/metrics.js` | Animation and demos, loaded on demand |
| `js/terminal.js` | Terminal mode |
| `css/style.css` | Themes and layout |

## License

[MIT](LICENSE)
