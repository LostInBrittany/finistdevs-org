# FinistDevs.org - 11ty Migration

## Project Overview

Migration of **FinistDevs.org** (formerly FinistJUG.fr) from WordPress to 11ty (Eleventy 3.x).
The site is a French tech community blog for Java/DevOps/Web meetups in Finistère, Brittany.

Base template: forked from Drowstar.com (Spanish RPG blog) — all Drowstar content/branding to be replaced.

## Tech Stack

- **11ty 3.x** with ES modules (no CommonJS)
- **JavaScript templates** (`.11ty.js`) for layouts and shortcodes
- **Markdown** for content (posts/pages)
- **Plain CSS** with CSS custom properties (no preprocessor)
- **Netlify** for deployment
- Node version: see `.nvmrc`

## Architecture

```
_data/           → Global data (site config, author, colors, copyright, colophon)
_includes/       → Layouts, filters, shortcodes, transforms
content/         → All content: posts/, pages/, links/, index.md, blog.11ty.js
css/             → Stylesheets (index, forms, home, pages, posts)
img/             → Site images (logo, favicon, banner, post images)
wp-content/      → WordPress legacy (uploads/, gallery/, themes/) — migration source
references/      → WordPress XML export
```

## Key Files

- `.eleventy.js` — Main config (passthrough copy, plugins, filters, shortcodes, transforms)
- `_data/site.js` — Site metadata, locale strings, URLs
- `_data/author.js` — Author info and social links
- `_data/colors.js` — Color palette (CSS custom properties)
- `content/content.11tydata.js` — Default locale for all content

## Content Model

- Posts: `content/posts/YYYY-MM-DD-slug.md` with front matter (title, date, permalink, tags, layout, description)
- Pages: `content/pages/*.md`
- Layouts chain: post/page/home/archive → base
- Collections: `posts` (tagged), `nav` (navigation items)
- Pagination: 20 posts per page on `/blog`

## Migration Source (WordPress)

- **146 published posts** (2011–2024), 1 page, 305 attachments
- **3 authors**: admin (Horacio), mik (Mik Arber), nivdul (Ludwine Probst)
- **4 categories**: Evénement, Humour, JUG Info, Uncategorized
- **222 tags**: Java, Docker, Kubernetes, Spring, speakers, events, etc.
- **Language**: French
- **URL structure**: `/YYYY/MM/DD/post-slug/`
- **Images**: ~1,377 files (138 MB) in `wp-content/uploads/` + 90 gallery images (6.4 MB) in `wp-content/gallery/`
- **XML export**: `references/finistdevs.WordPress.2026-03-21.xml`

## Conventions

- All layouts use `.11ty.js` (JavaScript template functions)
- Shortcodes are modular files in `_includes/shortcodes/`
- CSS uses custom properties generated from `_data/colors.js` via `cssRoot` shortcode
- Dark mode supported via `prefers-color-scheme` media query
- Images are passthrough-copied from `img/` to `_site/img/`

## Build Commands

```bash
npm run dev      # Development server (ELEVENTY_ENV=development)
npm run build    # Production build (ELEVENTY_ENV=production)
npm run debug    # Debug with verbose output
```

## Important Notes

- Do NOT delete `wp-content/` or `references/` — they are migration sources
- The `.eleventyignore` excludes CONTRIBUTING.md and README.md files
- Netlify config in `netlify.toml` (publish dir: `_site`)
- Package name still says "drowstar.com" — needs updating
