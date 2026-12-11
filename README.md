# lanamireille.github.io

Lana's personal website: a soft, underwater, menu-style design inspired by JRPG menu UIs. Plain HTML, CSS and JS, so GitHub Pages serves it directly with no build step.

Live at **https://lanamireille.github.io** once GitHub Pages is on.

## Editing your content

| What | Where |
| --- | --- |
| Name, tagline, bio, quick facts, skills, contact links | `index.html` (look for `EDIT ME` comments) |
| Projects | `data/projects.js` (one entry per project) |
| Colours | `css/style.css`, the variables at the top |

## Colours

All colours are CSS variables at the top of `css/style.css` (the sea gradient, cyan, navy, pink and red). Change them there to recolour the whole site.

## After changing CSS or JS

Bump the `?v=2` number on the `<link>` and `<script>` tags in `index.html` (to `?v=3`, and so on). Browsers cache these files for a few minutes, and the new number makes them fetch the fresh copy right away.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Accessibility

Keyboard friendly (arrow keys move through the main menu), has a skip link and visible focus outlines, and turns off animations for people who have "reduce motion" on.
