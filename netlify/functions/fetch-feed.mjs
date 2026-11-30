// Proxy do RSS do blog para a seção "Últimas Publicações" (o navegador não pode ler o feed de
// outro domínio direto). PT: felipebarbosa.me/feed.xml; EN (?lang=en): felipebarbosa.me/en/feed.xml.
// ESM porque o package.json do projeto Astro tem "type": "module" (o antigo exports.handler em .js
// deixaria de funcionar). A URL continua /.netlify/functions/fetch-feed.
const FEEDS = {
  'pt-br': 'https://felipebarbosa.me/feed.xml',
  en: 'https://felipebarbosa.me/en/feed.xml',
};

export default async function handler(request) {
  const lang = new URL(request.url).searchParams.get('lang') === 'en' ? 'en' : 'pt-br';

  try {
    const response = await fetch(FEEDS[lang]);
    if (!response.ok) {
      return new Response('Failed to fetch feed', { status: 502 });
    }
    const xml = await response.text();
    return new Response(xml, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (err) {
    console.error('fetch-feed failed', err);
    return new Response('Error fetching feed', { status: 500 });
  }
}
