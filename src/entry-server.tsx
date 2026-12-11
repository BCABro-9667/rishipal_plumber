import { renderToString } from 'react-dom/server';
import App from './App';
import { siteConfig } from './config/siteConfig';
import { buildPlumberJsonLd } from './utils/plumbingSite';

export function render(): { html: string; jsonLd: string } {
  const html = renderToString(<App />);
  const jsonLd = JSON.stringify(buildPlumberJsonLd(siteConfig));
  return { html, jsonLd };
}
