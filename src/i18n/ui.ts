// Strings de interface (header, footer, formulários, feed). Os textos da landing ficam em content.ts.
// As chaves do header e do footer seguem o src/i18n/ui.ts do blog (felipe-c-barbosa/blog-to-netlify).
export const languages = ['pt-br', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'pt-br';

export const htmlLang: Record<Lang, string> = { 'pt-br': 'pt-BR', en: 'en' };
export const ogLocale: Record<Lang, string> = { 'pt-br': 'pt_BR', en: 'en_US' };
export const homePath: Record<Lang, string> = { 'pt-br': '/', en: '/en/' };

export const ui = {
  'pt-br': {
    skip: 'Pular para o conteúdo',
    homeAria: 'Felipe Barbosa, início da consultoria',
    navMain: 'Principal',
    nav: { about: 'Sobre Mim', services: 'Serviços', mentoring: 'Mentoria', content: 'Conteúdo', faq: 'FAQ', contact: 'Contato' },
    blog: 'Blog',
    talk: 'Quero Conversar',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    theme: 'Tema',
    toggleTheme: 'Alternar tema claro/escuro',
    language: 'Idioma',
    fomPortal: 'Conheça meu lado máquina: felipeomatic.xyz (abre em nova aba)',
    fomPortalHint: 'Conheça meu lado máquina ↗',
    // Formulários
    sending: 'Enviando…',
    errName: 'Informe seu nome.',
    errEmail: 'Informe seu e-mail.',
    errEmailInvalid: 'Informe um e-mail válido.',
    errSubmit: 'Ops! Algo deu errado. Tente novamente.',
    successTitle: 'Recebi seu cadastro.',
    successText: 'Obrigado!',
    successBack: '← Voltar ao formulário',
    honeypot: 'Não preencha este campo:',
    // Feed do blog
    feedError: 'Não foi possível carregar os posts agora.',
    feedErrorLink: 'Acesse o blog diretamente →',
    readMore: 'Ler artigo',
    months: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    // Footer (mesmos textos do SharedFooter.astro do blog)
    footer: {
      tagline: 'Especialista em Marketing de Produto para empresas B2B e SaaS que querem crescer com estratégia e sem achismos.',
      product: 'Produto',
      books: 'Livros Profissionais',
      allPosts: 'Ver todos os posts →',
      consulting: 'Consultoria',
      services: 'Serviços',
      mentoring: 'Mentoria',
      aboutMe: 'Sobre Mim',
      contact: 'Contato',
      goConsulting: 'Ir para Consultoria →',
      rights: 'Todos os direitos reservados.',
      home: 'https://felipebarbosa.me',
    },
  },
  en: {
    skip: 'Skip to content',
    homeAria: 'Felipe Barbosa, consulting home',
    navMain: 'Main',
    nav: { about: 'About Me', services: 'Services', mentoring: 'Mentoring', content: 'Content', faq: 'FAQ', contact: 'Contact' },
    blog: 'Blog',
    talk: "Let's Talk",
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    theme: 'Theme',
    toggleTheme: 'Toggle light/dark theme',
    language: 'Language',
    fomPortal: 'Meet my machine side: felipeomatic.xyz (opens in a new tab)',
    fomPortalHint: 'Meet my machine side ↗',
    sending: 'Sending…',
    errName: 'Please enter your name.',
    errEmail: 'Please enter your email.',
    errEmailInvalid: 'Please enter a valid email.',
    errSubmit: 'Oops! Something went wrong. Please try again.',
    successTitle: 'Got it, thanks for signing up.',
    successText: "I'll be in touch soon.",
    successBack: '← Back to the form',
    honeypot: "Don't fill this field:",
    feedError: "Couldn't load the posts right now.",
    feedErrorLink: 'Go to the blog →',
    readMore: 'Read article',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    footer: {
      tagline: 'Product Marketing specialist for B2B and SaaS companies that want to grow with strategy, not guesswork.',
      product: 'Product',
      books: 'Professional books',
      allPosts: 'See all posts →',
      consulting: 'Consulting',
      services: 'Services',
      mentoring: 'Mentoring',
      aboutMe: 'About me',
      contact: 'Contact',
      goConsulting: 'Go to Consulting →',
      rights: 'All rights reserved.',
      home: 'https://felipebarbosa.me/en/',
    },
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}
