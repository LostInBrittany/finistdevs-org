/**
 * @file Paginated homepage - generates / and /page/N/ URLs
 */

export var data = {
  title: 'Accueil',
  layout: 'layouts/base',
  tags: [],
  templateEngineOverride: '11ty.js',
  pagination: {
    data: 'collections.posts',
    size: 9,
    alias: 'posts',
    reverse: true,
  },
  permalink: data => data.pagination.pageNumber === 0
    ? '/index.html'
    : `/page/${data.pagination.pageNumber}/index.html`,
  eleventyExcludeFromCollections: true,
}

export function render(data) {
  var l10n = data.site[data.locale]
  var pageNum = data.pagination.pageNumber
  var totalPages = data.pagination.pages.length

  var intro = pageNum === 0
    ? `<p>Bienvenue sur le site de <strong>FinistDevs</strong>, la communauté des développeurs et développeuses du Finistère, en Bretagne.</p>
       <p>Depuis 2011, nous organisons des meetups, des conférences et des événements autour du développement logiciel. Rejoignez-nous pour échanger sur Java, le Cloud, DevOps, le Web et bien d'autres technologies.</p>`
    : ''

  var headline = pageNum === 0
    ? l10n.postsArchive.homeHeadline
    : l10n.postsArchive.headline

  var paginationInfo = `<div class="pagination-info">Page ${pageNum + 1} / ${totalPages}</div>`

  var paginationNav = totalPages > 1
    ? `<nav class="pagination" aria-label="${l10n.pagination.navLabel}">
        ${data.pagination.href.previous
          ? `<a href="${data.pagination.href.previous}">&larr; ${l10n.pagination.previous}</a>`
          : '<span></span>'}
        ${paginationInfo}
        ${data.pagination.href.next
          ? `<a href="${data.pagination.href.next}">${l10n.pagination.next} &rarr;</a>`
          : '<span></span>'}
      </nav>`
    : ''

  return `<article>
    ${intro}
    <h2>${headline}</h2>
    ${paginationNav}
    ${this.archive(data, data.pagination.items)}
    ${paginationNav}
  </article>`
}
