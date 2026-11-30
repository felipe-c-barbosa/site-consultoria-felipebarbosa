// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://consultoria.felipebarbosa.me',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  i18n: {
    locales: ['pt-br', 'en'],
    defaultLocale: 'pt-br',
    // PT-BR continua na raiz (URL atual intacta); EN fica em /en/. Mesmo esquema do blog.
    routing: { prefixDefaultLocale: false },
  },
});
