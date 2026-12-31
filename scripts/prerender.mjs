// Runs after `vite build`: writes the rendered page into dist/index.html,
// fills in the site URL, and generates sitemap.xml + robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, siteUrl, prints, guides, bedsheetPrice, panIndiaShipping } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);

const url = siteUrl.replace(/\/+$/, '');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const writePage = (pagePath, pageHtml) => {
  const target = path.join(dist, pagePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, pageHtml);
};
const renderPage = (route, meta = {}) => {
  let html = template.replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`).replaceAll('%SITE_URL%', url);
  if (meta.title) html = html.replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`).replace(/(<meta property="og:title" content=")[^"]*/, `$1${meta.title}`).replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${meta.title}`);
  if (meta.description) html = html.replace(/(<meta name="description" content=")[^"]*/, `$1${meta.description}`).replace(/(<meta property="og:description" content=")[^"]*/, `$1${meta.description}`).replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${meta.description}`);
  if (meta.url) html = html.replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}${meta.url}`).replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}${meta.url}`);
  if (meta.jsonLd) html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script></head>`);
  return html;
};
writePage('index.html', renderPage('/'));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}/</loc><lastmod>${today}</lastmod></url>
  ${prints.map((print) => {
    const route = `/bedsheets/${print.slug}`;
    const description = `${print.tone} ${print.name} hand block printed cotton bedsheet from Rajasthan. ₹${bedsheetPrice} plus ₹${panIndiaShipping} pan-India shipping.`;
    writePage(`${route.slice(1)}/index.html`, renderPage(route, {
      title: `${print.name} Bedsheet | Hand Block Printed Cotton | Grihashringaar`,
      description,
      url: `${route}/`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${print.name} Hand Block Printed Bedsheet`,
        description,
        sku: print.id,
        category: 'Hand block printed cotton bedsheet',
        material: 'Cotton',
        brand: { '@type': 'Brand', name: 'Grihashringaar' },
        image: [`${url}${print.image}`, `${url}${print.detail}`],
        url: `${url}${route}/`,
        offers: { '@type': 'Offer', priceCurrency: 'INR', price: bedsheetPrice.toFixed(2), availability: 'https://schema.org/InStock', url: `${url}${route}/`, shippingDetails: { '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: panIndiaShipping.toFixed(2), currency: 'INR' }, shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IN' } } },
      },
    }));
    return `<url><loc>${url}${route}</loc><lastmod>${today}</lastmod></url>`;
  }).join('\n  ')}
  ${guides.map((guide) => {
    const route = `/guides/${guide.slug}`;
    writePage(`${route.slice(1)}/index.html`, renderPage(route, {
      title: `${guide.title} | Grihashringaar`,
      description: guide.description,
      url: `${route}/`,
      jsonLd: {
        '@context': 'https://schema.org', '@type': 'Article', headline: guide.title,
        description: guide.description, mainEntityOfPage: `${url}${route}/`,
        author: { '@type': 'Organization', name: 'Grihashringaar', url },
        publisher: { '@type': 'Organization', name: 'Grihashringaar', url, logo: { '@type': 'ImageObject', url: `${url}/favicon.png` } },
      },
    }));
    return `<url><loc>${url}${route}</loc><lastmod>${today}</lastmod></url>`;
  }).join('\n  ')}
</urlset>
`);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${url}/sitemap.xml
`);

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Pre-rendered dist/index.html for ${url}`);
