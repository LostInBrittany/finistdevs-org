/**
 * @file Configures preferences for Eleventy
 * @author Reuben L. Lillie <reubenlillie@gmail.com>
 * @author Horacio Gonzalez <horacio.gonzalez@gmail.com>
 * @see {@link https://www.11ty.dev/docs/config/ 11ty Documentation}
 */

// Require native Node.js modules
import { readFileSync } from 'fs'

/**
 * Require the includes module for the following.
 *
 * - Filters (for modifying content on input)
 * - Shortcodes (for reusable content)
 * - Transforms (for modifying a template’s output)
 *
 * Storing these modules in separate directories,
 * rather than all in this file,
 * helps keep the codebase organized—at least that’s the idea.
 */
import includes from './_includes/index.js'

/**
 * 11ty’s configuration module
 * @module .eleventy
 * @param {Object} eleventyConfig 11ty’s Config API
 * @return {Object} 11ty’s Config object optional
 * @see {@link https://www.11ty.dev/docs/config/ Configuring 11ty}
 */
export default function (eleventyConfig) {

  // Pass 11ty’s Conig object to the includes module (~/_includes)
  includes(eleventyConfig)

  /**
   * Combine data in the Eleventy data cascade, rather than overwriting it
   * @see {@link https://www.11ty.dev/docs/data-deep-merge/ Data deep merge in 11ty}
   */
  eleventyConfig.setDataDeepMerge(true)

  /**
   * Copy static assets to the output directory
   * @see {@link https://www.11ty.dev/docs/copy/ Passthrough copy in 11ty}
   */
  eleventyConfig.addPassthroughCopy('css')
  eleventyConfig.addPassthroughCopy('img')

  /**
   * Have Eleventy watch the following additional files for live browsersync
   * @see @{@link https://www.11ty.dev/docs/config/#add-your-own-watch-targets Add your own watch targets in 11ty}
   */
  eleventyConfig.addWatchTarget('./**/*.css')
  eleventyConfig.addWatchTarget('./**/*.js')
  eleventyConfig.addWatchTarget('./**/*.md')
  eleventyConfig.addWatchTarget('./**/*.jpg')
  eleventyConfig.addWatchTarget('./**/*.png')

  /**
   * Serve the rendered 404 page when using `eleventy --serve` locally
   * @see {@link https://www.11ty.dev/docs/quicktips/not-found/#with-serve Adding a 404 page in 11ty}
   */
  eleventyConfig.setBrowserSyncConfig({
    callbacks: {
      ready: (err, bs) => {
        bs.addMiddleware("*", (req, res) => {
          const content_404 = readFileSync('_site/404.html');
          // Provides the 404 content without redirect
          res.write(content_404);
          // Add 404 http status code in request header
          // res.writeHead(404, { "Content-Type": "text/html" })
          res.writeHead(404);
          res.end()
        })
      }
    }
  })

  // Set pathPrefix from environment variable (for GitHub Pages subdirectory deployment)
  var pathPrefix = process.env.PATH_PREFIX || '/'

  // Add a universal filter to prefix URLs
  eleventyConfig.addFilter('url', function (url) {
    if (!url) return url
    if (pathPrefix === '/') return url
    if (url.startsWith('/') && !url.startsWith(pathPrefix)) {
      return pathPrefix.replace(/\/$/, '') + url
    }
    return url
  })

  // Make pathPrefix available as global data
  eleventyConfig.addGlobalData('pathPrefix', pathPrefix)

  // Transform all absolute paths in HTML output when pathPrefix is set
  if (pathPrefix !== '/') {
    eleventyConfig.addTransform('pathPrefix', (content, outputPath) => {
      if (outputPath && outputPath.endsWith('.html')) {
        return content
          .replace(/(href|src|content)="\/(?!\/)/g, `$1="${pathPrefix.replace(/\/$/, '')}/`)
          .replace(/(url\(['"]?)\/(?!\/)/g, `$1${pathPrefix.replace(/\/$/, '')}/`)
      }
      return content
    })
  }

  return {
    pathPrefix: pathPrefix,
  }
}
