// Imagens de compartilhamento (Open Graph / X) geradas no build, uma por idioma.
// A rota src/pages/og/[slug].png.ts gera os PNGs; o SEO.astro aponta og:image para eles.
// Mesmo gerador do blog (src/lib/og-render.ts + art.ts): fundo navy, rótulo laranja, arte geométrica.
import { content } from '../i18n/content';
import { homePath, languages, type Lang } from '../i18n/ui';
import { site } from '../site.config';
import type { ArtCategory } from './art';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export interface OgCard {
  slug: string; // caminho do PNG em /og/, sem a extensão
  path: string; // URL da página
  lang: Lang;
  label: string; // linha de cima (laranja)
  title: string;
  description: string;
  category: ArtCategory;
  seed: string; // semente da arte: igual em PT e EN, para as duas versões terem a mesma arte
}

/** "/" → "index", "/en/" → "en". */
export function ogSlug(path: string): string {
  const p = path.replace(/^\/+|\/+$/g, '');
  return p === '' ? 'index' : p;
}

export function ogImageUrl(path: string) {
  return `${site.url}/og/${ogSlug(path)}.png`;
}

export function getOgCards(): OgCard[] {
  return languages.map((lang) => {
    const meta = content[lang].meta;
    const path = homePath[lang];
    return { slug: ogSlug(path), path, lang, label: meta.ogLabel, title: meta.ogTitle, description: meta.description, category: 'none', seed: 'consultoria' };
  });
}
