/**
 * @file Defines a shortcode for displaying an archive of content
 * @author Reuben L. Lillie <reubenlillie@gmail.com>
 * @see {@link https://www.11ty.dev/docs/languages/javascript/#javascript-template-functions JavaScript template functions in 11ty}
 */

/**
 * A JavaScript Template module for a `section` of `article`s
 * @module _includes/shortcodes/archive
 * @param {Object} eleventyConfig 11ty’s Config API
 */
export default eleventyConfig =>

  /**
   * A section of articles
   * @method
   * @name archive
   * @param {Object} data 11ty’s data object
   * @param {Array} arr The 11ty content objects to list
   * @return {String} The rendered shortcode
   * @example `${this.archive(data, data.pagination.items)}`
   * @see {@link https://www.11ty.dev/docs/data/ Using data in 11ty}
   */
  eleventyConfig.addShortcode('archive', function (data, arr) {
    var l10n = data.site[data.locale]

    function extractFirstImage(item) {
      if (item.data.thumbnail) return item.data.thumbnail;
      var content = '';
      try {
        content = String(item.template?.inputContent || item.content || '');
      } catch (e) {
        return null;
      }
      const match = content.match(/<img[^>]+src=["']([^"']+)["']/);
      return match ? match[1] : null;
    }

    return `<section class="grid gap">
    ${arr.map(item => {
      var url = item.data.page.url;
      var thumbnailSrc = extractFirstImage(item) || '/img/default_thumbnail.jpeg';
      var description = (item.data.description || '').length > 120
        ? item.data.description.substring(0, 120) + '...'
        : (item.data.description || '');
      var formattedDate = this.pageDate(item.data);
      return `<article class="card">
        <a href="${url}" class="card_link">
          ${thumbnailSrc ? `<div class="card_thumbnail">
            <img src="${thumbnailSrc}" alt="" loading="lazy">
          </div>` : `<div class="card_thumbnail card_thumbnail_placeholder"></div>`}
          <div class="card_content">
            <h2 class="card_title">${item.data.title}</h2>
            <p class="card_excerpt">${description}</p>
            <time class="card_date">${formattedDate}</time>
          </div>
        </a>
      </article>`;
    }).join('')}
    </section>`
  })
