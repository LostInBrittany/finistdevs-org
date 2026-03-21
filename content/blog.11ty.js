/**
 * @file Archives page - chronological tree + tag list
 */

export var data = {
  title: 'Archives',
  navTitle: 'Archives',
  tags: 'nav',
  weight: 3,
  layout: 'layouts/base',
  templateEngineOverride: '11ty.js',
  permalink: '/archives/index.html',
}

export function render(data) {
  var posts = [...data.collections.posts].reverse()
  var l10n = data.site[data.locale]

  // Group posts by year then month
  var byYear = {}
  for (var post of posts) {
    var d = post.data.page.date || post.date
    var year = new Date(d).getFullYear()
    var month = new Date(d).getMonth()
    if (!byYear[year]) byYear[year] = {}
    if (!byYear[year][month]) byYear[year][month] = []
    byYear[year][month].push(post)
  }

  var monthNames = [
    'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
    'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
  ]

  // Build chronological tree HTML
  var years = Object.keys(byYear).sort((a, b) => b - a)
  var chronoHtml = years.map(year => {
    var yearPosts = Object.values(byYear[year]).flat()
    var months = Object.keys(byYear[year]).sort((a, b) => b - a)
    var monthsHtml = months.map(month => {
      var monthPosts = byYear[year][month]
      var postsHtml = monthPosts.map(post =>
        `<li><a href="${post.data.page.url}">${post.data.title}</a></li>`
      ).join('\n')
      return `<li><strong>${monthNames[month]}</strong> (${monthPosts.length})
        <ul>${postsHtml}</ul>
      </li>`
    }).join('\n')
    return `<details ${year === years[0] ? 'open' : ''}>
      <summary><h3 class="archive-year">${year} (${yearPosts.length})</h3></summary>
      <ul class="archive-months">${monthsHtml}</ul>
    </details>`
  }).join('\n')

  // Build tag list
  var tagCounts = {}
  for (var post of posts) {
    var postTags = post.data.tags || []
    for (var tag of postTags) {
      if (tag === 'posts' || tag === 'pages' || tag === 'nav' || tag === 'home') continue
      tagCounts[tag] = (tagCounts[tag] || 0) + 1
    }
  }

  var sortedTags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1])
  var tagsHtml = sortedTags.map(([tag, count]) =>
    `<a href="/tag/${encodeURIComponent(tag)}/" class="tag-link">${tag} (${count})</a>`
  ).join(' ')

  return `<article>
    <header class="article-header">
      <h2>Archives</h2>
    </header>

    <section class="archive-chronological">
      <h2>Par date</h2>
      ${chronoHtml}
    </section>

    <section class="archive-tags">
      <h2>Par tag</h2>
      <div class="tag-cloud">
        ${tagsHtml}
      </div>
    </section>
  </article>`
}
