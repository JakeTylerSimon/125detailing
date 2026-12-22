import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { origin, pages } from '../src/routes.js';

const out = new URL('../dist/public/', import.meta.url);
const index = await readFile(new URL('index.html', out), 'utf8');
const escapeHtml = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;');

// Give crawlers and shared links the correct metadata before JavaScript executes.
for (const [path,[title,description]] of Object.entries(pages)) {
  const dir = path === '/' ? out : new URL(path.slice(1) + '/', out);
  await mkdir(dir,{ recursive:true });
  const html = index
    .replace(/<title>.*?<\/title>/, '<title>' + escapeHtml(title) + '</title>')
    .replace(/(<meta name="description" content=")[^"]*"/, '$1' + escapeHtml(description) + '"')
    .replace('</head>', `<link rel="canonical" href="${origin + path}">
<meta property="og:url" content="${origin + path}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta name="twitter:title" content="${escapeHtml(title)}">
<meta name="twitter:description" content="${escapeHtml(description)}">
</head>`);
  await writeFile(new URL('index.html',dir), html);
}
const entries = Object.keys(pages).map(path => '  <url><loc>' + origin + path + '</loc></url>');
await writeFile(new URL('sitemap.xml',out),
  ['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...entries,'</urlset>',''].join('\n'));
