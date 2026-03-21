/**
 * WordPress XML Export to 11ty Migration Script
 *
 * Parses a WordPress WXR (WordPress eXtended RSS) export file and generates
 * 11ty-compatible Markdown files with YAML front matter.
 *
 * Usage: node scripts/wp-to-11ty.js [path-to-xml]
 *
 * If no path is provided, defaults to:
 *   references/finistdevs.WordPress.2026-03-21.xml
 *
 * No external dependencies required - uses only Node.js built-in modules.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PROJECT_ROOT = join(__dirname, '..');

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const DEFAULT_XML_PATH = join(
  PROJECT_ROOT,
  'references',
  'finistdevs.WordPress.2026-03-21.xml',
);

const POSTS_DIR = join(PROJECT_ROOT, 'content', 'posts');
const PAGES_DIR = join(PROJECT_ROOT, 'content', 'pages');

// URL rewrite rules: [pattern, replacement]
const URL_REWRITES = buildUrlRewrites();

function buildUrlRewrites() {
  const domains = [
    'https://finistdevs.org',
    'http://finistdevs.org',
    'https://www.finistdevs.org',
    'http://www.finistdevs.org',
    'https://finistjug.fr',
    'http://finistjug.fr',
    'https://www.finistjug.fr',
    'http://www.finistjug.fr',
  ];

  const rules = [];
  for (const domain of domains) {
    rules.push([`${domain}/wp-content/uploads/`, '/img/uploads/']);
    rules.push([`${domain}/wp-content/gallery/`, '/img/gallery/']);
  }
  // Relative URLs (no domain)
  rules.push(['/wp-content/uploads/', '/img/uploads/']);
  rules.push(['/wp-content/gallery/', '/img/gallery/']);

  return rules;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Extract text from a CDATA section, or return the raw text. */
function cdata(raw) {
  if (!raw) return '';
  const m = raw.match(/<!\[CDATA\[([\s\S]*?)\]\]>/);
  return m ? m[1] : raw.trim();
}

/**
 * Extract the text content of a given XML tag from a string.
 * Returns the raw match (may include CDATA wrapper).
 */
function tagContent(xml, tagName) {
  // Handle namespaced tags like wp:post_date, dc:creator, content:encoded
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<${escaped}>([\\s\\S]*?)</${escaped}>`);
  const m = xml.match(re);
  return m ? m[1] : '';
}

/** Extract all matches for a tag (e.g. multiple <category> elements). */
function tagContentAll(xml, tagName) {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<${escaped}[^>]*>([\\s\\S]*?)</${escaped}>`, 'g');
  const results = [];
  let m;
  while ((m = re.exec(xml)) !== null) {
    results.push(m[0]); // full match including attributes
  }
  return results;
}

/** Strip HTML tags from a string. */
function stripHtml(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/** Apply all URL rewrites to content. */
function rewriteUrls(content) {
  let result = content;
  for (const [pattern, replacement] of URL_REWRITES) {
    // Use split/join for literal string replacement (no regex escaping needed)
    result = result.split(pattern).join(replacement);
  }
  return result;
}

/** Escape a string for use in YAML double-quoted values. */
function escapeYamlString(str) {
  return str.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

/** Extract slug from a WordPress link URL or post_name. */
function extractSlug(link, postName) {
  // Prefer post_name if available
  if (postName) return postName;

  // Try to get last path segment from the link
  try {
    const url = new URL(link);
    const segments = url.pathname.split('/').filter(Boolean);
    if (segments.length > 0) {
      return segments[segments.length - 1];
    }
  } catch {
    // If URL parsing fails, try regex
    const m = link.match(/\/([^/?]+)\/?(?:\?.*)?$/);
    if (m) return m[1];
  }

  return '';
}

/**
 * Generate a slug from a title when no post_name or link slug is available.
 */
function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove diacritics
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// ---------------------------------------------------------------------------
// Main parsing
// ---------------------------------------------------------------------------

function parseItems(xml) {
  // Split by <item> ... </item>
  const items = [];
  const re = /<item>([\s\S]*?)<\/item>/g;
  let m;
  while ((m = re.exec(xml)) !== null) {
    items.push(m[1]);
  }
  return items;
}

/**
 * Build a map of wp:post_id → attachment URL for all attachment items.
 * First pass over items to collect media URLs before processing posts.
 */
function buildAttachmentMap(rawItems) {
  const map = new Map();
  for (const itemXml of rawItems) {
    const postType = cdata(tagContent(itemXml, 'wp:post_type'));
    if (postType !== 'attachment') continue;
    const postId = cdata(tagContent(itemXml, 'wp:post_id'));
    const attachmentUrl = cdata(tagContent(itemXml, 'wp:attachment_url'));
    if (postId && attachmentUrl) {
      map.set(postId, attachmentUrl);
    }
  }
  return map;
}

/**
 * Extract the _thumbnail_id from wp:postmeta blocks in an item's XML.
 * Returns the ID string, or null if not found.
 */
function extractThumbnailId(itemXml) {
  const metaBlocks = tagContentAll(itemXml, 'wp:postmeta');
  for (const block of metaBlocks) {
    const key = cdata(tagContent(block, 'wp:meta_key'));
    if (key === '_thumbnail_id') {
      return cdata(tagContent(block, 'wp:meta_value'));
    }
  }
  return null;
}

function parseItem(itemXml) {
  const title = cdata(tagContent(itemXml, 'title'));
  const link = tagContent(itemXml, 'link').trim();
  const creator = cdata(tagContent(itemXml, 'dc:creator'));
  const contentEncoded = cdata(tagContent(itemXml, 'content:encoded'));
  const postDate = cdata(tagContent(itemXml, 'wp:post_date'));
  const postName = cdata(tagContent(itemXml, 'wp:post_name'));
  const status = cdata(tagContent(itemXml, 'wp:status'));
  const postType = cdata(tagContent(itemXml, 'wp:post_type'));

  // Extract categories and tags
  const categoryElements = tagContentAll(itemXml, 'category');
  const categories = [];
  const postTags = [];

  for (const el of categoryElements) {
    const domainMatch = el.match(/domain="([^"]+)"/);
    const valueMatch = el.match(/<!\[CDATA\[([\s\S]*?)\]\]>/);
    if (!domainMatch || !valueMatch) continue;

    const domain = domainMatch[1];
    const value = valueMatch[1];

    if (domain === 'category') {
      categories.push(value);
    } else if (domain === 'post_tag') {
      postTags.push(value);
    }
  }

  return {
    title,
    link,
    creator,
    content: contentEncoded,
    postDate,
    postName,
    status,
    postType,
    categories,
    postTags,
  };
}

function generatePostFile(item, thumbnail) {
  const date = item.postDate.substring(0, 10); // YYYY-MM-DD
  const [year, month, day] = date.split('-');

  const slug =
    extractSlug(item.link, item.postName) || slugify(item.title) || 'untitled';

  const permalink = `/${year}/${month}/${day}/${slug}/`;
  const filename = `${date}-${slug}.md`;

  // Build tags array: always start with "posts", then categories, then post tags
  const tags = ['posts'];
  for (const cat of item.categories) {
    if (!tags.includes(cat)) tags.push(cat);
  }
  for (const tag of item.postTags) {
    if (!tags.includes(tag)) tags.push(tag);
  }

  // Generate description: first 160 chars of content stripped of HTML
  const plainText = stripHtml(item.content);
  const description = plainText.length > 160
    ? plainText.substring(0, 157) + '...'
    : plainText;

  // Rewrite URLs in content
  const rewrittenContent = rewriteUrls(item.content);

  // Build front matter
  const tagsYaml = JSON.stringify(tags);
  const frontMatterLines = [
    '---',
    `title: "${escapeYamlString(item.title)}"`,
    `date: "${date}"`,
    `permalink: "${permalink}"`,
    `tags: ${tagsYaml}`,
    `author: "${escapeYamlString(item.creator)}"`,
    `locale: "fr"`,
    `layout: "layouts/post"`,
    `templateEngineOverride: "11ty.js,md"`,
    `description: "${escapeYamlString(description)}"`,
  ];
  if (thumbnail) {
    frontMatterLines.push(`thumbnail: "${escapeYamlString(thumbnail)}"`);
  }
  frontMatterLines.push('---');
  const frontMatter = frontMatterLines.join('\n');

  const fileContent = frontMatter + '\n\n' + rewrittenContent + '\n';

  return { filename, fileContent, slug, date };
}

function generatePageFile(item) {
  const slug =
    extractSlug(item.link, item.postName) || slugify(item.title) || 'untitled';

  const permalink = `/${slug}/`;
  const filename = `${slug}.md`;

  // Generate description
  const plainText = stripHtml(item.content);
  const description = plainText.length > 160
    ? plainText.substring(0, 157) + '...'
    : plainText;

  // Rewrite URLs in content
  const rewrittenContent = rewriteUrls(item.content);

  const frontMatter = [
    '---',
    `title: "${escapeYamlString(item.title)}"`,
    `permalink: "${permalink}"`,
    `description: "${escapeYamlString(description)}"`,
    `layout: "layouts/page"`,
    `templateEngineOverride: "11ty.js,md"`,
    `locale: "fr"`,
    '---',
  ].join('\n');

  const fileContent = frontMatter + '\n\n' + rewrittenContent + '\n';

  return { filename, fileContent, slug };
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

function main() {
  const xmlPath = process.argv[2] || DEFAULT_XML_PATH;

  console.log(`Reading WordPress export from: ${xmlPath}`);

  if (!existsSync(xmlPath)) {
    console.error(`ERROR: File not found: ${xmlPath}`);
    process.exit(1);
  }

  const xml = readFileSync(xmlPath, 'utf-8');
  const rawItems = parseItems(xml);

  console.log(`Found ${rawItems.length} items in the export.`);

  // First pass: build attachment map (post_id → URL) for thumbnail lookups
  const attachmentMap = buildAttachmentMap(rawItems);
  console.log(`Found ${attachmentMap.size} attachments in the export.`);

  // Ensure output directories exist
  mkdirSync(POSTS_DIR, { recursive: true });
  mkdirSync(PAGES_DIR, { recursive: true });

  let postsCount = 0;
  let pagesCount = 0;
  let skippedCount = 0;
  let thumbnailCount = 0;
  const errors = [];

  for (const rawItem of rawItems) {
    try {
      const item = parseItem(rawItem);

      // Only process published posts and pages
      if (item.status !== 'publish') {
        skippedCount++;
        continue;
      }

      if (item.postType === 'post') {
        if (!item.postDate || item.postDate === '0000-00-00 00:00:00') {
          errors.push(`Skipping post "${item.title}": no valid date`);
          continue;
        }

        // Second pass: extract thumbnail URL from postmeta + attachment map
        let thumbnail = null;
        const thumbnailId = extractThumbnailId(rawItem);
        if (thumbnailId && attachmentMap.has(thumbnailId)) {
          thumbnail = rewriteUrls(attachmentMap.get(thumbnailId));
          thumbnailCount++;
        }

        const { filename, fileContent } = generatePostFile(item, thumbnail);
        const outputPath = join(POSTS_DIR, filename);
        writeFileSync(outputPath, fileContent, 'utf-8');
        postsCount++;
        console.log(`  POST: ${filename}`);
      } else if (item.postType === 'page') {
        const { filename, fileContent } = generatePageFile(item);
        const outputPath = join(PAGES_DIR, filename);
        writeFileSync(outputPath, fileContent, 'utf-8');
        pagesCount++;
        console.log(`  PAGE: ${filename}`);
      } else {
        skippedCount++;
      }
    } catch (err) {
      errors.push(`Error processing item: ${err.message}`);
    }
  }

  // Summary
  console.log('\n--- Migration Summary ---');
  console.log(`Posts migrated:  ${postsCount}`);
  console.log(`Pages migrated:  ${pagesCount}`);
  console.log(`Thumbnails found: ${thumbnailCount}`);
  console.log(`Items skipped:   ${skippedCount}`);

  if (errors.length > 0) {
    console.log(`\nErrors (${errors.length}):`);
    for (const err of errors) {
      console.log(`  - ${err}`);
    }
  } else {
    console.log('\nNo errors.');
  }
}

main();
