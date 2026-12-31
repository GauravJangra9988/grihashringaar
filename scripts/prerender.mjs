// Runs after `vite build`: writes the rendered page into dist/index.html,
// fills in the site URL, and generates sitemap.xml + robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, siteUrl } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);

const url = siteUrl.replace(/\/+$/, '');
const indexPath = path.join(dist, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');
html = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`);
html = html.replaceAll('%SITE_URL%', url);
fs.writeFileSync(indexPath, html);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}/</loc><lastmod>${today}</lastmod></url>
</urlset>
`);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${url}/sitemap.xml
`);

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Pre-rendered dist/index.html for ${url}`);
