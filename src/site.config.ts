// Dados fixos do site (antes em _config.yml).
export const site = {
  url: 'https://consultoria.felipebarbosa.me',
  title: 'Felipe Barbosa',
  author: 'Felipe Barbosa',
  logo: 'https://res.cloudinary.com/felipe-barbosa/image/upload/v1677279984/Brand%20Assets/felipe_barbosa-logo-icon-alternative.png',
  photo: 'https://res.cloudinary.com/felipe-barbosa/image/upload/v1772930654/imagem-perfil-site.png',
  // Imagem usada quando um post do feed não tem imagem própria
  fallbackImage: 'https://res.cloudinary.com/felipe-barbosa/image/upload/v1677306860/Brand%20Assets/social-image-og-alternative-b.png',
  twitter: 'felipecb_',
  linkedin: 'https://www.linkedin.com/in/felipecardosobarbosa/',
  blog: { 'pt-br': 'https://felipebarbosa.me/', en: 'https://felipebarbosa.me/en/' },
  felipeomatic: 'https://felipeomatic.xyz',
  hubspotId: '50933491',
  ga4Id: 'G-QQNXJB6LH4',
  sameAs: [
    'https://twitter.com/felipecb_',
    'https://www.linkedin.com/in/felipecardosobarbosa',
    'https://felipebarbosa.me',
    'https://github.com/felipe-c-barbosa',
  ],
} as const;
