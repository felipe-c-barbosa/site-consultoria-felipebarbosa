// sitemap.xml com as duas versões da página e os pares de idioma (hreflang).
import { homePath, languages } from '../i18n/ui';
import { site } from '../site.config';

const abs = (p: string) => new URL(p, site.url).href;
const hreflang = (l: string) => (l === 'pt-br' ? 'pt-BR' : l);

export const GET = () => {
  const alternates = [
    ...languages.map((l) => `    <xhtml:link rel="alternate" hreflang="${hreflang(l)}" href="${abs(homePath[l])}"/>`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(homePath['pt-br'])}"/>`,
  ].join('\n');
  const urls = languages
    .map((l) => `  <url>\n    <loc>${abs(homePath[l])}</loc>\n${alternates}\n    <changefreq>weekly</changefreq>\n    <priority>${l === 'pt-br' ? '1.0' : '0.9'}</priority>\n  </url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
