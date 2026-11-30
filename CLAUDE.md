# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Project Overview

Landing page da consultoria em Marketing de Produto do Felipe Barbosa (https://consultoria.felipebarbosa.me),
em PT-BR (`/`) e EN (`/en/`). Site estático em **Astro 7**, publicado na **Netlify**.
O visual (tokens de cor, header, footer, imagens OG) segue o blog `felipe-c-barbosa/blog-to-netlify`.

## Development Setup

```bash
npm install          # Node >= 22.23.4 (o mesmo do blog)
```

## Common Commands

```bash
npm run dev          # servidor local em http://localhost:4321
npm run build        # gera dist/ (páginas, /og/*.png, robots.txt, sitemap.xml)
npm run preview      # serve o dist/
```

As funções em `netlify/functions/` e o Netlify Forms só rodam na Netlify (ou com `netlify dev`).

## Architecture

- `src/pages/index.astro` (PT) e `src/pages/en/index.astro` (EN) renderizam `components/landing/Landing.astro`.
- Textos da landing: `src/i18n/content.ts` (mesma estrutura nos dois idiomas). Strings de interface
  (header, footer, formulários, feed): `src/i18n/ui.ts`.
- `src/layouts/Base.astro`: `<head>` (tema anti-flash, SEO, JSON-LD, GA4), header, footer e HubSpot.
- Header, `FomPortal` (robô do felipeomatic.xyz), footer, `art.ts` e `og-render.ts` são cópias adaptadas
  do blog. Não há sincronização automática: ao mudar no blog, replicar aqui.
- Estilos: `src/styles/global.css` (tokens claro/escuro e header do blog) + `src/styles/landing.css`.
- Imagens de compartilhamento geradas no build: `src/pages/og/[slug].png.ts` → `/og/index.png`, `/og/en.png`.
- Formulários `hero-signup` e `cta-signup` (Netlify Forms, campo oculto `idioma`) →
  `netlify/functions/submission-created.mjs` → Resend (contato + evento `site.lead.created`).
  Não renomear forms nem campos sem atualizar a função.
- Feed do blog: `netlify/functions/fetch-feed.mjs` (`?lang=en` para o feed em inglês).
- Tracking: HubSpot (`components/HubSpot.astro`, chat via links `#hs-chat-open`) e GA4 com `window.track`
  (`components/Tracking.astro`). Eventos: `theme_toggle`, `felipeomatic_click`, `language_switch`,
  `cta_click` (elementos com `data-track`), `form_submit`, `form_error`, `blog_post_click`.
- `netlify.toml`: build, CSP (inclui HubSpot, GA4 e Cloudflare), cache e redirect de `/feed.xml`.

## Guidelines

- Follow existing code style and conventions
- Mantenha PT e EN em paridade: todo texto novo entra nos dois idiomas em `src/i18n/`
- Os ids das seções (`sobre`, `servicos`, `mentoria`, `blog`, `faq`, `contato`) são usados pelo footer do blog: não mudar
- Keep commits focused and descriptive
