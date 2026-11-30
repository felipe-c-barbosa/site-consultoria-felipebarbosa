// robots.txt (antes um arquivo Jekyll). Mesmas regras: tudo liberado, inclusive rastreadores de IA.
import { site } from '../site.config';

export const GET = () =>
  new Response(
    `# robots.txt — Felipe Barbosa | Consultoria em Marketing de Produto

User-agent: *
Allow: /

# GPTBot (OpenAI), Google-Extended e outros rastreadores de IA
User-agent: GPTBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: CCBot
Allow: /

User-agent: anthropic-ai
Allow: /

Sitemap: ${site.url}/sitemap.xml
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
