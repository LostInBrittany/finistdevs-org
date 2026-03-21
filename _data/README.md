# Drowstar.com

Hace casi 20 años compré mi primer nombre de dominio, *[drowstar.com](https://drowstar.com)*. En aquella época jugaba mucho al sistema [d20](https://en.wikipedia.org/wiki/D20_System) en una ambientación llamada [Dragonstar](https://en.wikipedia.org/wiki/Dragonstar_(role-playing_game)) creada por [Fantasy Flight Games](https://en.wikipedia.org/wiki/Fantasy_Flight_Games), así que elegí Drowstar como nombre para mi página sobre rol...

Los años pasaron, los proyectos también, y Drowstar pasó mucho tiempo en barbecho. Hasta que llegó 2020, la pandemia, el confinamiento... y sin saber muy bien como lancé una campaña de D&D con los amigos del colegio, 25 años después.

Y un día, a principios de 2021, me dije que estaría bien tener un blog en español dedicado a nuestras aventuras. Fue el renacer de Drowstar.


## An [Eleventy](https://11ty.dev/) site

*[drowstar.com](https://drowstar.com)* is statically generated from this source code  with the [Eleventy](https://11ty.dev/) static site generator using [JavaScript templates (*.11ty.js)](https://11ty.dev/languages/javascript/).

It's based on [eleventy-dot-js-blog](https://gitlab.com/reubenlillie/eleventy-dot-js-blog) started made by [Reuben L. Lillie](https://twitter.com/reubenlillie).


## Getting started

Run a local copy of this site on your computer.

Install [Node.js](https://nodejs.org/) on your machine (see [11ty documentation for version requirements](https://www.11ty.dev/docs/getting-started/)).

Then enter the following commands into your terminal:

### 1. Clone this repository and all its dependencies

```cli
git clone git@gitlab.com:reubenlillie/eleventy-dot-js-blog.git my-blog-directory-name
```

### 2. Go to the working directory

```cli
cd my-blog-directory-name
```
Specifically take a look at the file named [`.eleventy.js`](https://gitlab.com/reubenlillie/eleventy-dot-js-blog/-/blob/master/.eleventy.js) to see if you want to [configure any Eleventy options differently](https://www.11ty.dev/docs/config/).

### 3. Install the project dependencies with [NPM](https://www.npmjs.com/)

```cli
npm install
```

### 4. Edit the `.js` files in the [`_data`](https://gitlab.com/reubenlillie/eleventy-dot-js-blog/-/blob/master/_data/site.js) directory with your site information

### 5. Run Eleventy

```cli
npx eleventy
```

Or build and host locally for local development

```cli
npx eleventy --serve
```

Or build automatically when a template changes

```cli
npx eleventy --watch
```

Or in debug mode

```cli
DEBUG=* npx eleventy
```

## Publish your own copy

The command `npm run build` will generate a copy of the site files in a `_site` directory, which you can deploy with any hosting service.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com.com/LostinBrittany/drowstar-com)

&copy; 2021 by [Horacio Gonzalez](https://twitter.com/LostInBrittany)
