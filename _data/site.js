/**
 * @file Contains global data for configuring the site
 * @author Reuben L. Lillie <reubenlillie@gmail.com>
 * @author Horacio Gonzalez <horacio.gonzalez@gmail.com>
 */

// Edit the values for the properties in this file to fit your site.
// You can add as many new properties as you want,
// but you shouldn't remove any of the ones already included here
// without also editing the files where those properties are used.
// Otherwise, the site will probably break.

/**
 * Global site data module
 * @module _data/site
 * @see {@link https://www.11ty.dev/docs/data-global/ Global data files in 11ty}
 */
export default {
  // The root for the site domain (without a trailing slash)
  baseUrl: 'https://finistdevs.org',
  // Uses this locale when one is not set in content/content.11tydata.js
  defaultLocale: 'fr',
  // Localized strings and other options for French (fr)
  // To add a language, copy this object, then change the values
  fr: {
    // French as used in France
    locale: 'fr',
    title: 'FinistDevs',
    // The subtitle, slogan, or catchphrase for your site,
    // used in _includes/shortcodes/site-header
    tagline: 'La communauté dev du Finistère',
    // Puncuation between a title and subtitle,
    // used in _includes/shortcodes/title-tag
    separator: ' | ',
    // The link text for skip-to-content links, used by screen readers
    skipToContent: 'Aller au contenu principal',
    // The link text to invite users to edit a page in the project Git repository
    // Link path stored in package.json
    editThisPage: '📝 Modifier la page',
    // The paged navigation for larger archives of content
    // used in _includes/shortcodes/pagination-nav
    pagination: {
      // The aria-label for a pagination navigation
      navLabel: 'Pagination',
      // The aria-label for pages within a pagination navigation
      pageLabel: 'Page',
      // The link text for the first page within a pagination navigation
      first: '1',
      // The aria-label for the first page within a pagination navigation
      firstLabel: '1',
      // The link text for the previous page within a pagination navigation
      previous: 'Précédente',
      // The link text for the next page within a pagination navigation
      next: 'Suivante',
      // The link text for the last page within a pagination navigation
      last: 'Dernière',
      // The aria-label for the last page within a pagination navigation
      lastLabel: 'Dernière page'
    },
    // Options for your archive of posts,
    // used in _includes/layout/archive.11ty.js
    postsArchive: {
      // Heading for your most recent posts, used on the home page only
      homeHeadline: 'Nos derniers rendez-vous',
      // Heading for the paginated listing pages, which reach back to the
      // mixed early archive (event write-ups, photos, community news)
      headline: 'Derniers articles',
      // Invite the user to visit your archive of posts, used on home page
      prompt: '… consultez les archives du blog 👀',
      // The landing page for your archive of posts
      url: '/archives'
    },
    /*
     * Options for displaying dates in this locale
     * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleDateString `toLocaleDateString()` on MDN}
     */
    dateOptions: {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC'
    },
    // Options for navigation elements
    nav: {
      // The `aria-label` to apply to the primary navigation
      primary: 'navigation principale'
    }
  },
}
