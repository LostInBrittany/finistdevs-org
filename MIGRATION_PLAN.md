# FinistDevs.org Migration Plan: WordPress → 11ty

## Overview

Migrate FinistDevs.org from WordPress to 11ty, reusing the Drowstar.com 11ty scaffold.
Replace all Drowstar content and branding with FinistDevs content, styling, and images.

---

## Phase 1: Site Identity & Configuration

**Goal:** Replace Drowstar branding with FinistDevs identity.

### 1.1 Update `_data/site.js`
- `baseUrl` → `https://finistdevs.org`
- `defaultLocale` → `fr`
- Rename `es` locale block to `fr` with French translations:
  - `title` → `FinistDevs`
  - `tagline` → appropriate French tagline (e.g., "La communauté dev du Finistère")
  - `separator` → something fitting (e.g., ` | `)
  - Translate all pagination labels, nav labels, archive strings to French
  - `dateOptions.locale` → French formatting
- Add `postsArchive.headline` → "Derniers articles"

### 1.2 Update `_data/author.js`
- Keep Horacio as primary author
- Consider adding multi-author support for mik and nivdul (data structure for 3 authors)

### 1.3 Update `_data/colors.js`
- Replace pink/magenta/purple palette with FinistDevs brand colors
- Derive from the WordPress theme or choose new brand colors
- The WP theme was minimalist black/white/gray — consider keeping it simple or adding a tech-community accent color

### 1.4 Update `_data/colophon.js` and `_data/copyright.js`
- Update credits, copyright holder, year range (2011–2026)

### 1.5 Update `package.json`
- `name` → `finistdevs-org`
- `description` → French description of the site

### 1.6 Update `netlify.toml`
- Verify build settings are correct for new site

---

## Phase 2: Content Migration Script

**Goal:** Parse the WordPress XML export and generate 11ty-compatible Markdown files.

### 2.1 Write a migration script (`scripts/wp-to-11ty.js`)
- Parse `references/finistdevs.WordPress.2026-03-21.xml`
- For each published post (`<wp:post_type>post</wp:post_type>`, `<wp:status>publish</wp:status>`):
  - Extract: title, date, slug, author, categories, tags, content (HTML), excerpt
  - Generate front matter:
    ```yaml
    ---
    title: "Post Title"
    date: "YYYY-MM-DD"
    permalink: "/YYYY/MM/DD/post-slug/"
    tags: ["posts", "category-name", "tag1", "tag2"]
    author: "author-login"
    locale: "fr"
    layout: "layouts/post"
    templateEngineOverride: "11ty.js,md"
    description: "Excerpt or first paragraph"
    ---
    ```
  - Convert HTML content to Markdown (use a library like `turndown` or keep as HTML with `templateEngineOverride`)
  - Rewrite image URLs: `https://finistdevs.org/wp-content/uploads/...` → `/img/uploads/...`
  - Save as `content/posts/YYYY-MM-DD-slug.md`
- For pages: generate in `content/pages/`
- Handle draft posts optionally (with `draft: true` front matter)

### 2.2 Content decisions
- **HTML vs Markdown**: Given 146 posts with complex HTML (galleries, embedded content), recommend keeping HTML content with 11ty.js+md template engine override. Converting to pure Markdown risks losing formatting.
- **URL preservation**: Keep `/YYYY/MM/DD/slug/` structure to preserve SEO and external links
- **Categories vs Tags**: WordPress has both; 11ty uses tags for collections. Map WP categories and tags both to 11ty tags, with a `category` front matter field for filtering.

---

## Phase 3: Image Migration

**Goal:** Move WordPress images into the 11ty image pipeline.

### 3.1 Copy images to `img/` directory
- `wp-content/uploads/` → `img/uploads/` (preserve year/month structure)
- `wp-content/gallery/` → `img/gallery/` (preserve gallery names)
- Skip WordPress-generated thumbnails (`-150x150`, `-300x200`, etc.) — keep only originals
- This reduces the ~1,377 files significantly

### 3.2 Update `.eleventy.js` passthrough copy
- Add `img/uploads/` and `img/gallery/` to passthrough copy (already covered by `img/` rule)

### 3.3 Update image references in migrated posts
- The migration script (Phase 2) handles URL rewriting
- Also handle `wp-content/gallery/` references
- Handle both `finistdevs.org` and legacy `finistjug.fr` URLs

### 3.4 Replace site images
- Replace `img/favicon.png` with FinistDevs favicon
- Replace `img/logo-drowstar.png` with FinistDevs logo
- Replace `img/banner.png` with FinistDevs banner
- Replace `img/social-share.png` with FinistDevs OG image
- Source these from the WP theme or create new ones

---

## Phase 4: Layout & Styling Adaptation

**Goal:** Adapt the visual design from Drowstar to FinistDevs.

### 4.1 Update layouts
- `_includes/layouts/base.11ty.js` — Update HTML lang to `fr`
- `_includes/shortcodes/site-header.js` — Update site title, navigation
- `_includes/shortcodes/site-footer.js` — Update footer content
- `_includes/shortcodes/author.js` — Multi-author support if needed

### 4.2 Update CSS
- `css/index.css` — Adjust typography, grid, base styles
- Consider importing "Luckiest Guy" font from Google Fonts (from WP theme) or choose a new font
- Keep the responsive grid layout, update colors via CSS custom properties
- Add styles for WP-originated HTML classes: `.box`, `.vignette`, `.rounded`, `.intervenant`

### 4.3 Multi-author display
- Add author data for all 3 contributors in `_data/author.js` or `_data/authors.js`
- Display post author in post layout
- Consider an authors page

### 4.4 Navigation
- Home, Blog/Archive, About page
- Consider category-based navigation (Evénement, JUG Info, etc.)

---

## Phase 5: Remove Drowstar Content

**Goal:** Clean up all Drowstar-specific content.

### 5.1 Delete existing content
- Remove all files in `content/posts/` (Drowstar RPG posts)
- Remove Drowstar-specific images from `img/` (keep favicon/logo placeholders until replaced)
- Update `content/pages/about.md` with FinistDevs about page
- Update `content/index.md` home page
- Remove `content/links/` if not needed

### 5.2 Clean up references
- Remove Drowstar GitLab references (`editThisPage` URLs)
- Update social links in `_data/author.js`

---

## Phase 6: Advanced Features (Optional)

### 6.1 Tag/Category pages
- Create tag archive pages (11ty pagination over tags)
- Useful given 222 tags — at minimum, create pages for the 4 categories

### 6.2 Search
- Add client-side search (pagefind, lunr.js, or similar)

### 6.3 RSS feed
- Add RSS/Atom feed generation (important for a community blog)

### 6.4 Redirects
- If changing URL structure: generate Netlify `_redirects` file
- Handle `finistjug.fr` → `finistdevs.org` redirects if needed

### 6.5 Comments
- WordPress export includes comments — decide whether to migrate (static comments) or drop

### 6.6 Image optimization
- Add `@11ty/eleventy-img` for responsive image generation
- Convert large JPGs/PNGs to WebP

---

## Execution Order

| Step | Phase | Priority | Effort |
|------|-------|----------|--------|
| 1 | Phase 1: Site config | Must | Small |
| 2 | Phase 2: Migration script | Must | Medium |
| 3 | Phase 3: Image migration | Must | Medium |
| 4 | Phase 5: Remove Drowstar content | Must | Small |
| 5 | Phase 4: Layout & styling | Must | Medium |
| 6 | Phase 6.1: Tag pages | Should | Small |
| 7 | Phase 6.3: RSS feed | Should | Small |
| 8 | Phase 6.6: Image optimization | Nice | Medium |
| 9 | Phase 6.2: Search | Nice | Small |
| 10 | Phase 6.4: Redirects | Nice | Small |
| 11 | Phase 6.5: Comments | Nice | Large |

---

## Key Decisions Needed

1. **Keep HTML or convert to Markdown?** Recommendation: Keep HTML content (safer, preserves formatting)
2. **URL structure?** Recommendation: Preserve `/YYYY/MM/DD/slug/` for SEO continuity
3. **Brand colors?** The WP theme was minimal black/white — keep it or add color?
4. **Font?** "Luckiest Guy" from WP theme, or choose something new?
5. **Multi-author handling?** Display author per post, or single-author attribution?
6. **Draft posts?** Include the 15 drafts or skip them?
7. **Gallery handling?** Convert WP galleries to image grids, or simplify?
8. **Comments?** Migrate as static content, drop, or integrate a service (Disqus, etc.)?
