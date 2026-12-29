# ProfileWebpage

Personal academic website of Dr. Adeel Arif. Plain HTML, CSS and JavaScript, with no build step, hosted on GitHub Pages.

## Structure

```
index.html          Home: introduction and latest updates
about.html          Biography, education, appointments, service, training
honors.html         Honors & awards
research.html       Research areas and "Work With Me" for prospective students
publications.html   Journal publications
projects.html       Research projects and supervised student projects
services.html       Consulting & training
courses.html        Courses taught
contact.html        Contact details and contact form

assets/css/style.css   Shared styles (theme colors and fonts are at the top)
assets/js/main.js      Shared script: mobile menu, fade-in, back-to-top, contact form
assets/images/         Photos
```

## Editing

- **Page content** lives in that page's HTML file.
- **The header, footer and icon sprite are repeated in every page.** When you
  add a page or change a nav link, footer text or an icon, make the same change
  in all nine files.
- **The current nav link** is marked in each page's own header with
  `class="active" aria-current="page"`.
- **Page title and description** (for search engines and link previews) are in
  each page's `<head>`.
- **Old links** such as `index.html#projects` from the single-page version are
  redirected to the matching page by `assets/js/main.js`.

## Preview locally

Serve the folder over HTTP on port 8080, the port the VS Code launch configs
use, for example with the VS Code Live Server extension. You can also open
`index.html` directly in a browser.
