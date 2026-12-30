# Visveshwaran Muthu Venakatesh — Portfolio

Personal portfolio built with plain HTML, CSS, and JavaScript — no framework, no build step.

## Development

Open [index.html](index.html) directly in a browser, or serve the folder so absolute paths and `fetch` behave normally:

```bash
python3 -m http.server 5500
```

Then visit `http://localhost:5500`.

## Structure

- [index.html](index.html) — page markup and static content (hero, about, contact, nav).
- [css/style.css](css/style.css) — all styling (design tokens, layout, components).
- [js/data.js](js/data.js) — editable site content: skills, focus areas, projects, journey, experience, gallery. Edit this file to update the site without touching markup.
- [js/icons.js](js/icons.js) — inline SVG icon set.
- [js/app.js](js/app.js) — rendering + interaction logic (nav, filters, scroll reveal, live GitHub repo fetch).

## Content

- [portfolio.md](portfolio.md) — original design/content brief.
- [mydetials.md](mydetials.md) — source content used to fill in the site.

Placeholder projects live in `js/data.js` (`projects` array) and the Experience entry (`experienceEntries`) — replace as real projects/details are confirmed.
