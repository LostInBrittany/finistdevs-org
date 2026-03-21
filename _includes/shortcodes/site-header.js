/**
 * @file Defines a shortcode for the page header
 * @author Reuben L. Lillie <reubenlillie@gmail.com>
 * @author Horacio Gonzalez <horacio.gonzalez@gmail.com>
 * @see {@link https://www.11ty.dev/docs/languages/javascript/#javascript-template-functions JavaScript template functions in 11ty}
 */

/**
 * A JavaScript Template module for the page header
 * @module _includes/shortcodes/site-header
 * @param {Object} eleventyConfig 11ty’s Config API
 */
export default eleventyConfig =>

  /**
   * The page header markup
   * @method
   * @name siteHeader
   * @param {Object} data 11ty’s data object
   * @return {String} The rendered shortcode
   * @example `${this.siteHeader(data)}`
   * @see {@link https://www.11ty.dev/docs/data/ Using data in 11ty}
   */
  eleventyConfig.addShortcode('siteHeader', function (data) {
    var l10n = data.site[data.locale]
    // Inform screen readers when the home page link is for the current page
    return /* html */ `
    <header id="site_header">
      <div id="site_header_content">
        <a href="#main" class="screen-reader-text">${l10n.skipToContent}</a>
        <h1 id="site_title">
          <a href="/"${data.page.url === '/' ? ' aria-current="page"' : ''}>
            <img id="site_logo" src="/img/uploads/2023/11/cropped-logo_FinistDevs_bandeau.png" alt="${l10n.title}">
          </a>
        </h1>
      </div>
      ${this.nav(data.collections.nav, data.page, '', l10n.nav.primary)}
    </header>`
  })
