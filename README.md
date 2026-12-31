# Martin Kayondo · research portfolio

A static, responsive research portfolio for **seccompgeek**, intended for **https://seccompgeek.github.io/**. The site runs without a build step, frameworks, remote fonts, analytics, or a backend.

## Preview locally

From this directory:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173/. You can also open `index.html` directly. To stop the server, press Ctrl+C.

## Edit the site

- `index.html`: biography, four research interests, six publications, teaching, background, and contact details.
- `assets/styles.css`: colors, typography, desktop/mobile layouts, and print styles. Color variables are at the top. The page uses a profile sidebar, one reading column, and a consistent system sans-serif typeface.
- `assets/site.js`: publication filtering and theme controls.
- `assets/theme.js`: applies the theme before the page is painted. With no saved preference, the site follows the visitor’s system setting.
- `assets/portrait.jpg`: the supplied portrait, displayed in a circular CSS frame. The original image file is unchanged.
- `assets/Martin_Kayondo_CV.pdf`: the supplied CV, unchanged.
- `assets/favicon.svg`: the initials mark.

To add a paper, copy an `<article class="pub">` inside `#publication-list`, set `data-type` to `conference` or `journal`, and update the title, authors, year, and links. Update the initial publication count in the HTML; the interactive controls calculate counts dynamically. Use `*` for co-first authors, as explained above the list.

Update the footer date when making substantive edits. If your address changes, update the canonical and Open Graph URLs in the head.

## Publish to your GitHub account

Repository: https://github.com/seccompgeek/seccompgeek.github.io. Publish the `main` branch from the repository root using GitHub Pages.

1. Sign in to GitHub as **seccompgeek**.
2. Create a repository named exactly **seccompgeek.github.io**. If it already exists, review its contents before updating it.
3. Put the contents of this directory in the repository root: `index.html`, `404.html`, `assets/`, and `.nojekyll` (the README is optional). Do not upload the containing folder, the ZIP itself, preview screenshots, or validation files.
4. In **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**, and save.
5. Check that the deployment succeeds, then visit **https://seccompgeek.github.io/**. GitHub says publication can take up to 10 minutes. Verify the CV, theme control, filters, and mobile layout on the live address.

GitHub’s current instructions: https://docs.github.com/en/pages/quickstart and https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site.

## Behavior and accessibility

The complete content and links remain available without JavaScript. Interactive controls appear only after initialization. Filters use pressed states and announce result counts. Light and dark palettes, keyboard focus indicators, a skip link, reduced motion, and print styles are included. Printing shows every publication, even after filtering.

Development checks covered responsive layouts, publication filtering, keyboard access, theme persistence, reduced motion, print visibility, and the JavaScript-free fallback. Automated accessibility checks supplement manual review; they do not certify full accessibility.
