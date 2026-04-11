# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Local Development

No build tools or package manager. Serve the site with:

```bash
npx serve . --listen 3000
```

Then open http://localhost:3000. No compilation step — edits to HTML/CSS/JS are reflected on page refresh.

## Architecture

Pure static site — HTML/CSS/JS only. Designed for Hostinger shared hosting (no Node, no PHP required).

**Shared infrastructure per page:**
- Every page inlines its own `<header class="nav">` and `<footer class="footer">` — there are no server-side includes or JS-rendered components. Nav changes must be applied to all 7 HTML files.
- Every page loads `css/styles.css` and `js/main.js`.
- Floating widgets (chat popup, WhatsApp button, cookie banner) are inlined at the bottom of every page's `<body>`.

**`css/styles.css`** — single file, ~1800 lines. Organised by section comments (`/* ═══ NAVIGATION ═══ */` etc.). Uses CSS custom properties defined in `:root`. No utility classes — everything is component-scoped.

**`js/main.js`** — single IIFE, no dependencies. Initialises: nav scroll effect, mobile hamburger, `IntersectionObserver` scroll-reveal (`.reveal` class), process timeline animation, FAQ accordion, chat widget popup, cookie banner (`localStorage` key: `optimaai_cookies`), contact form validation.

**Scroll animations** — add class `reveal` to any element; optionally `reveal-delay-1` through `reveal-delay-4` for staggered timing. The observer adds `visible` on viewport entry.

**Contact form** — posts to `https://formsubmit.co/YOUR_EMAIL` (no backend). Honeypot field has class `honeypot` (display:none).

## Placeholder TODOs

All placeholders are documented with `<!-- TODO: -->` comments in the HTML and in `README.md`. Key ones:

| Placeholder | Files |
|---|---|
| `YOURNUMBER` (WhatsApp) | All HTML files |
| `YOUR_CALENDLY_LINK` | `contact.html` |
| `YOUR_EMAIL` (FormSubmit) | `contact.html` |
| `YOUR_TIDIO_KEY` | All HTML `<head>` sections (commented out) |
| `href="#"` on LinkedIn links | All HTML files |
| `(306) XXX-XXXX` | All HTML files |

## Content Guidelines

Per the project brief — avoid overusing "AI" in copy. Prefer:
- "software solutions" over "AI solutions"
- "automation system" over "AI model"
- "intelligent" / "automated" over "AI-powered"
