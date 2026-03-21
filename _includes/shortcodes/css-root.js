/**
 * @file Defines a shortcode for inserting variable data into the CSS `:root`
 * @author Reuben L. Lillie <reubenlillie@gmail.com>
 * @author Horacio Gonzalez <horacio.gonzalez@gmail.com>
 * @see {@link https://www.11ty.dev/docs/languages/javascript/#javascript-template-functions JavaScript template functions in 11ty}
 */

/**
 * A JavaScript Template module for defining CSS `:root` custom properties
 * @module _includes/shortcodes/cssRoot
 * @param {Object} eleventyConfig 11ty’s Config API
 */
export default eleventyConfig =>

  /**
   * CSS `:root` custom properties
   * @method
   * @name cssRoot
   * @param {Object} data 11ty’s data object
   * @return {String} The rendered shortcode
   * @example `${this.cssRoot(data)}`
   * @see {@link https://www.11ty.dev/docs/data/ Using data in 11ty}
   */
  eleventyConfig.addShortcode('cssRoot', data =>
    `:root {
      /* Color Codes */
      --black: ${data.colors.grayscale[900].hex};
      --grayscale-100: ${data.colors.grayscale[100].hex};
      --grayscale-400: ${data.colors.grayscale[400].hex};
      --grayscale-600: ${data.colors.grayscale[600].hex};
      --grayscale-800: ${data.colors.grayscale[800].hex};
      --white: ${data.colors.grayscale.white.hex};
      /* Named Properties */
      --primary: #cf2e2e;
      --primary-dark: #6b1515;
      --surface-color: #FFFFFF;
      --background-color: var(--white);
      --text-color: var(--black);
      --header-background-color: var(--white);
      --header-text-color: var(--black);
      --gray: var(--grayscale-600);
      --border: 1px solid #e0e0e0;
      --base-unit: 1em;
      --content-width: 650px;
      --wide-width: 1200px;
      --font-family: 'DM Sans', system-ui, -apple-system, sans-serif;
    }`)
