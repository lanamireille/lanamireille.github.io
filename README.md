# lanamireille.github.io

Lana's personal website: a bold, angled, menu-style design inspired by JRPG menu UIs. Plain HTML, CSS and JS, so GitHub Pages serves it directly with no build step.

Live at **https://lanamireille.github.io** once GitHub Pages is on.

## Editing your content

| What | Where |
| --- | --- |
| Name, tagline, bio, quick facts, skills, contact links | `index.html` (look for `EDIT ME` comments) |
| Projects | `data/projects.js` (one entry per project) |
| Colours | `css/style.css`, the variables at the top |

## Colour themes

Three palettes are built in: **blue** (default), **red** and **yellow**. Visitors can cycle them with the Theme button. To change the default, edit `data-theme="blue"` on the `<html>` tag in `index.html`. To tweak a palette, change its CSS variables at the top of `css/style.css`.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Accessibility

Keyboard friendly (arrow keys move through the main menu), has a skip link and visible focus outlines, and turns off animations for people who have "reduce motion" on.
