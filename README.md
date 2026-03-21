# FinistDevs.org

Site web de **[FinistDevs](https://finistdevs.org)**, la communauté des développeurs et développeuses du Finistère, en Bretagne.

Anciennement FinistJUG, la communauté organise des meetups, des conférences et des événements autour du développement logiciel depuis 2011.


## An [Eleventy](https://11ty.dev/) site

*[finistdevs.org](https://finistdevs.org)* is statically generated with [Eleventy 3.x](https://11ty.dev/) using [JavaScript templates (*.11ty.js)](https://11ty.dev/languages/javascript/).

Based on [eleventy-dot-js-blog](https://gitlab.com/reubenlillie/eleventy-dot-js-blog) by [Reuben L. Lillie](https://twitter.com/reubenlillie).


## Getting started

Install [Node.js](https://nodejs.org/) (v24 LTS recommended).

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build
```

The generated site will be in the `_site` directory.


## Deployment

The site is deployed to GitHub Pages via GitHub Actions on push to `main`.

When deployed to a subdirectory (e.g. `lostinbrittany.github.io/finistdevs-org/`), set the `PATH_PREFIX` environment variable:

```bash
PATH_PREFIX=/finistdevs-org/ npm run build
```

This is handled automatically by the GitHub Actions workflow.
