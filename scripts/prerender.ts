import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

async function prerender() {
  const rootDir = process.cwd();
  const distDir = path.resolve(rootDir, 'dist');
  const distHtmlPath = path.resolve(distDir, 'index.html');
  const ssrEntryPath = path.resolve(rootDir, 'dist-ssr', 'entry-server.js');

  if (!fs.existsSync(distHtmlPath)) {
    throw new Error(`Missing built HTML at ${distHtmlPath}`);
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing SSR bundle at ${ssrEntryPath}`);
  }

  const ssrModule = (await import(pathToFileURL(ssrEntryPath).href)) as {
    render: () => { html: string; jsonLd: string };
  };
  const { html, jsonLd } = ssrModule.render();

  if (!html.includes('<h1')) {
    throw new Error('Prerender check failed: rendered HTML does not contain an <h1> element.');
  }

  let template = fs.readFileSync(distHtmlPath, 'utf-8');
  const rootPlaceholder = '<div id="root"><!--app-html--></div>';
  const emptyRoot = '<div id="root"></div>';

  if (template.includes(rootPlaceholder)) {
    template = template.replace(rootPlaceholder, `<div id="root">${html}</div>`);
  } else if (template.includes(emptyRoot)) {
    template = template.replace(emptyRoot, `<div id="root">${html}</div>`);
  } else {
    throw new Error('Prerender check failed: could not find #root mount node in dist/index.html.');
  }

  const safeJsonLd = jsonLd.replace(/</g, '\\u003c');
  template = template.replace(
    /<script id="plumber-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="plumber-jsonld" type="application/ld+json">${safeJsonLd}</script>`
  );

  fs.writeFileSync(distHtmlPath, template, 'utf-8');

  const requiredMarkers = [
    '<h1',
    'Rishipal Kashyap',
    'FAQPage',
    'OfferCatalog',
    'og:image',
    'https://rishipalkashyap.in/',
  ];
  for (const marker of requiredMarkers) {
    if (!template.includes(marker)) {
      throw new Error(`Prerender verification failed: missing "${marker}" in dist/index.html`);
    }
  }

  console.log(
    `Prerendered dist/index.html (${Buffer.byteLength(template, 'utf-8')} bytes) with full HTML and Schema.org JSON-LD.`
  );
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
