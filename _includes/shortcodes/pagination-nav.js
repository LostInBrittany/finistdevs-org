/**
 * @file Defines a shortcode for pagination navigation
 * @author Reuben L. Lillie <reubenlillie@gmail.com>
 * @see {@link https://www.11ty.dev/docs/languages/javascript/#javascript-template-functions JavaScript template functions in 11ty}
 */

/**
 * A JavaScript Template module for pagination navigation
 * @module _includes/shortcodes/pagination-nav
 * @param {Object} eleventyConfig 11ty's Config API
 */
export default eleventyConfig =>

  /**
   * The pagination navigation markup
   * @method
   * @name paginationNav
   * @param {Object} data 11ty's data object
   * @return {String} The rendered pagination navigation
   * @example `${this.paginationNav(data)}`
   * @see {@link https://www.11ty.dev/docs/data/ Using data in 11ty}
   * @see {@link https://www.11ty.dev/docs/pagination/nav/ Pagination navigation in 11ty}
   */
  eleventyConfig.addShortcode('paginationNav', (data) => {
    var l10n = data.site[data.locale].pagination

    return `${data.pagination.pages.length > 1
      ? `<nav class="pagination" aria-label="${l10n.navLabel}">
        ${data.pagination.href.previous
          ? `<a href="${data.pagination.href.previous}">&larr; Pr&eacute;c&eacute;dente</a>`
          : ''}
        ${data.pagination.href.next
          ? `<a href="${data.pagination.href.next}">Suivante &rarr;</a>`
          : ''}
      </nav>`
    : '' }`
  })
