// Textos da landing por idioma. A estrutura (seções, cards, itens) é a mesma nos dois idiomas;
// os componentes em src/components/landing só leem daqui. Campos com HTML (<strong>, <br>) são
// renderizados com set:html — o conteúdo é nosso, não vem de visitantes.
import type { IconName } from '../lib/icons';
import type { Lang } from './ui';

export interface LinkItem { label: string; href?: string }
export interface Card { icon: IconName; title: string; href?: string; text: string; items: LinkItem[] }
export interface Offer { name: string; description: string }

const BLOG = 'https://felipebarbosa.me';

const pt = {
  meta: {
    title: 'Consultoria em Marketing de Produto',
    description:
      'Ajudo empresas B2B e SaaS a construir estratégias de Marketing de Produto que geram crescimento real. Posicionamento, GTM e lançamentos que convertem.',
    ogLabel: 'Consultoria',
    ogTitle: 'Estratégia que transforma produto em crescimento',
  },
  hero: {
    eyebrow: 'Consultoria em Marketing de Produto',
    title: 'Estratégia que transforma',
    titleEm: 'produto em crescimento',
    subtitle:
      'Ajudo empresas B2B e SaaS a construir posicionamento claro, lançar com confiança e converter mais clientes — com estratégia de Marketing de Produto baseada em dados e execução pragmática.',
    ctaPrimary: 'Conheça os Serviços',
    ctaSecondary: 'Sobre Mim →',
  },
  heroForm: {
    title: 'Vamos conversar?',
    text: 'Deixe seu nome e email que em breve entro em contato. Sem spam — só o que importa.',
    nameLabel: 'Seu nome',
    namePlaceholder: 'Como posso te chamar?',
    emailLabel: 'Seu e-mail',
    emailPlaceholder: 'email@empresa.com',
    submit: 'Quero conversar →',
    privacy: 'Seus dados estão seguros. Cancele quando quiser.',
  },
  about: {
    label: 'Sobre Mim',
    title: 'Felipe Barbosa',
    photoAlt: 'Felipe Barbosa - Consultor e Especialista em Marketing de Produto',
    badgeNum: '10+',
    badgeText: 'Anos em<br>Product Marketing',
    paragraphs: [
      'Profissional de Marketing de Produto com mais de 10 anos de experiência atuando em empresas de diferentes estágios — de startups early-stage a unicórnios como o <strong>Nubank</strong>.',
      'Embaixador no Brasil da <strong>Product Marketing Alliance Brasil</strong>, instrutor no <strong>Curso de Product Marketing da PM3</strong> e reconhecido entre os <strong>Top 100 influentes em Product Marketing</strong> pela PMA.',
    ],
    stats: [
      { icon: 'briefcase', label: '+10 anos', sub: 'em Marketing &amp; Produto' },
      { icon: 'award', label: 'Top 100', sub: 'PMM Influencers - PMA 2021' },
      { icon: 'graduation', label: 'Instrutor PM3', sub: 'Curso de Product Marketing' },
      { icon: 'community', label: 'PMA Brasil', sub: 'Embaixador no Brasil' },
    ] as { icon: IconName; label: string; sub: string }[],
    linkedin: 'Conecte-se no LinkedIn →',
  },
  services: {
    label: 'O que ofereço',
    title: 'Serviços de Consultoria',
    subtitle: 'Soluções sob medida para cada estágio da jornada do seu produto — do posicionamento inicial ao crescimento acelerado.',
    items: [
      {
        icon: 'chart',
        title: 'Posicionamento & Messaging',
        href: `${BLOG}/como-posicionar-produtos-de-tecnologia/`,
        text: 'Defina com clareza quem você serve, qual problema resolve e por que sua solução é a escolha certa — antes do seu concorrente contar essa história melhor do que você.',
        items: [
          { label: 'Pesquisa de mercado e ICP' },
          { label: 'Framework de posicionamento', href: `${BLOG}/positioning-statement-o-que-e-como-escrever/` },
          { label: 'Messaging hierarchy' },
          { label: 'Validação com clientes reais' },
        ],
      },
      {
        icon: 'bolt',
        title: 'Go-to-Market (GTM)',
        href: `${BLOG}/o-que-e-go-to-market/`,
        text: 'Construa e execute estratégias de lançamento que geram adoção real — com canais certos, sequência correta e métricas que mostram o que está funcionando.',
        items: [
          { label: 'Estratégia de lançamento de produto', href: `${BLOG}/lancamento-de-novidades-produto/` },
          { label: 'Playbook de vendas e enablement' },
          { label: 'Segmentação e priorização de canais' },
          { label: 'Métricas e dashboards de GTM' },
        ],
      },
      {
        icon: 'team',
        title: 'Consultoria de Equipe PMM',
        text: 'Estruture e desenvolva seu time de Product Marketing — desde a definição de papéis até processos e rituais que fazem a área gerar impacto consistente no negócio.',
        items: [
          { label: 'Diagnóstico de maturidade PMM' },
          { label: 'Definição de estrutura e papéis' },
          { label: 'Processos e rituais de equipe' },
          { label: 'Mentoria de líderes de PMM', href: `${BLOG}/repensando-area-papel-pmm/` },
        ],
      },
      {
        icon: 'search',
        title: 'Pesquisa de Competidores',
        text: 'Entenda o mercado em que compete de verdade — identifique gaps, oportunidades e como se diferenciar com dados concretos sobre o que seus clientes comparam antes de comprar.',
        items: [
          { label: 'Mapeamento de landscape competitivo' },
          { label: 'Análise de win/loss' },
          { label: 'Battle cards para vendas' },
          { label: 'Monitoramento contínuo' },
        ],
      },
      {
        icon: 'megaphone',
        title: 'Estratégia de Conteúdo PMM',
        text: 'Crie uma narrativa de conteúdo que educa o mercado, reduz o ciclo de vendas e posiciona seu produto como a referência da categoria.',
        items: [
          { label: 'Mapa de conteúdo por jornada' },
          { label: 'Sales enablement content' },
          { label: 'Thought leadership editorial' },
          { label: 'Case studies e provas sociais' },
        ],
      },
      {
        icon: 'calendar',
        title: 'Sessão Estratégica (1:1)',
        text: 'Uma sessão focada de 90 minutos para destravar um desafio específico de Marketing de Produto — com diagnóstico, framework e plano de ação que você leva para executar na semana seguinte.',
        items: [
          { label: 'Revisão de posicionamento atual', href: `${BLOG}/positioning-statement-o-que-e-como-escrever/` },
          { label: 'Diagnóstico de GTM', href: `${BLOG}/o-que-e-go-to-market/` },
          { label: 'Priorização de iniciativas' },
          { label: 'Plano de ação documentado' },
        ],
      },
    ] as Card[],
  },
  mentoring: {
    label: 'Mentoria Individual',
    title: 'Evolua sua Carreira em Marketing de Produto',
    titleHref: `${BLOG}/carreira-marketing-produto/`,
    subtitle: 'Desenvolvimento personalizado para cada momento da sua jornada: do primeiro passo na área até a liderança de times de alta performance.',
    items: [
      {
        icon: 'book',
        title: 'Migrando para Marketing de Produto',
        text: 'Quer entrar na área de PMM mas não sabe por onde começar? Vamos construir juntos um plano estratégico para sua transição, com clareza sobre o que o mercado busca e como você se posiciona de forma competitiva.',
        items: [
          { label: 'Diagnóstico de perfil e habilidades transferíveis' },
          { label: 'Roadmap de transição e desenvolvimento pessoal' },
          { label: 'Como montar um portfólio de PMM do zero' },
          { label: 'Preparação para entrevistas e processos seletivos' },
          { label: 'Networking estratégico para entrar na área' },
        ],
      },
      {
        icon: 'trend',
        title: 'Profissional de PMM em Evolução',
        text: 'Já atua em Marketing de Produto e quer crescer de júnior para sênior, ampliar seu impacto e desenvolver as habilidades que levam sua carreira ao próximo nível dentro e fora da empresa.',
        items: [
          { label: 'Desenvolvimento de habilidades core de PMM' },
          { label: 'Posicionamento, messaging e narrativa de produto' },
          { label: 'Estratégia de GTM e lançamentos que convertem' },
          { label: 'Como aumentar influência cross-funcional' },
          { label: 'Construção de autoridade e marca pessoal na área' },
        ],
      },
      {
        icon: 'star',
        title: 'Líder de Times de PMM',
        text: 'Lidera ou está assumindo a gestão de um time de Marketing de Produto? Vamos trabalhar juntos na estruturação da área, no desenvolvimento do time e em como conectar PMM aos resultados que o negócio exige.',
        items: [
          { label: 'Estruturação e diagnóstico de maturidade PMM' },
          { label: 'Definição de processos, rituais e métricas de impacto' },
          { label: 'Desenvolvimento e gestão de talentos PMM' },
          { label: 'Alinhamento estratégico com produto e negócio' },
          { label: 'Como demonstrar e comunicar o ROI da área' },
        ],
      },
    ] as Card[],
    ctaText: 'Sessões individuais, personalizadas para o seu momento e objetivos de carreira.',
    cta: 'Quero uma mentoria →',
  },
  blog: {
    label: 'Conteúdo',
    title: 'Últimas Publicações',
    subtitle: 'Estratégia, frameworks e análises sobre Marketing de Produto aplicado.',
    all: 'Ver todos os posts →',
  },
  faq: {
    label: 'Dúvidas Comuns',
    title: 'Perguntas Frequentes',
    subtitle: 'Tudo o que você precisa saber sobre a consultoria e a mentoria de Marketing de Produto.',
    items: [
      {
        q: 'Como funciona a consultoria de Marketing de Produto?',
        a: 'A consultoria é adaptada para o desafio da sua empresa. Começamos com um diagnóstico detalhado para mapear gargalos e estruturamos um plano focado em posicionamento, estruturação de GTM (lançamentos) ou sales enablement. A execução é pragmática, com rituais de acompanhamento semanais ou quinzenais e entregáveis acionáveis.',
      },
      {
        q: 'Para quem é indicada a mentoria individual?',
        a: 'A mentoria é focada em profissionais de PMM, PM, fundadores ou líderes de marketing que desejam migrar para a área, acelerar seu crescimento (de júnior/pleno para sênior) ou estruturar a área de Product Marketing em suas empresas. As sessões são individuais, personalizadas e focadas no seu contexto real.',
      },
      {
        q: 'Qual é a diferença entre a Sessão Estratégica 1:1 e os outros serviços?',
        a: 'A Sessão Estratégica é um encontro único de 90 minutos focado em destravar um problema imediato (ex: validar um posicionamento, estruturar um checklist de GTM). Os serviços de consultoria contínua são de médio/longo prazo, onde trabalhamos juntos no desenvolvimento e execução das estratégias da empresa.',
      },
      {
        q: 'Como posso iniciar o contato para contratação?',
        a: 'Basta preencher qualquer um dos formulários nesta página informando seu nome e melhor e-mail. Você receberá um e-mail meu para agendarmos uma conversa inicial de alinhamento sem compromisso, onde entenderei melhor os desafios do seu negócio.',
      },
    ],
  },
  cta: {
    label: 'Vamos trabalhar juntos',
    title: 'Pronto para transformar seu Marketing de Produto?',
    subtitle: 'Preencha o formulário e responda o email que receber contando mais sobre seus desafios — entrarei em contato o mais rápido possível.',
    namePlaceholder: 'Seu nome',
    nameAria: 'Seu nome',
    emailPlaceholder: 'Seu melhor e-mail',
    emailAria: 'Seu e-mail',
    submit: 'Quero fazer parte →',
    privacy: 'Sem spam. Cancelamento com 1 clique. Seus dados não são compartilhados.',
  },
  jsonLd: {
    jobTitle: 'Consultor de Marketing de Produto',
    personDescription:
      'Especialista em Marketing de Produto com mais de 10 anos de experiência em empresas B2B e SaaS. Marketing Manager na Nubank, instrutor na PM3 e embaixador da Product Marketing Alliance no Brasil.',
    knowsAbout: ['Marketing de Produto', 'Product Marketing', 'Go-to-Market', 'Posicionamento de Produto', 'Marketing B2B', 'SaaS Marketing', 'Estratégia de Go-to-Market', 'Liderança de times de PMM'],
    serviceName: 'Felipe Barbosa | Consultoria em Marketing de Produto',
    serviceDescription:
      'Consultoria especializada em Marketing de Produto para empresas B2B e SaaS que querem crescer com estratégia, posicionamento claro e execução orientada a dados.',
    areaServed: 'Brasil',
    serviceType: 'Consultoria em Marketing de Produto',
    catalogName: 'Serviços de Consultoria em Marketing de Produto',
    contactType: 'customer service',
    availableLanguage: ['Portuguese', 'English'],
    offers: [
      { name: 'Posicionamento & Messaging', description: 'Definição de ICP, framework de posicionamento, messaging hierarchy e validação com clientes reais.' },
      { name: 'Go-to-Market (GTM)', description: 'Estratégia de lançamento de produto, playbook de vendas e enablement, segmentação de canais e métricas de GTM.' },
      { name: 'Consultoria de Equipe PMM', description: 'Diagnóstico de maturidade PMM, definição de estrutura e papéis, processos e rituais de equipe, mentoria de líderes de PMM.' },
      { name: 'Pesquisa de Competidores', description: 'Mapeamento de landscape competitivo, análise de win/loss, battle cards para vendas e monitoramento contínuo do mercado.' },
      { name: 'Estratégia de Conteúdo PMM', description: 'Mapa de conteúdo por jornada do comprador, sales enablement content, thought leadership editorial e case studies.' },
      { name: 'Sessão Estratégica (1:1)', description: 'Sessão focada de 90 minutos para destravar um desafio específico de Marketing de Produto, com diagnóstico, framework e plano de ação documentado.' },
    ] as Offer[],
  },
};

export type LandingContent = typeof pt;

const en: LandingContent = {
  meta: {
    title: 'Product Marketing Consulting',
    description:
      'I help B2B and SaaS companies build Product Marketing strategies that drive real growth. Positioning, GTM and launches that convert.',
    ogLabel: 'Consulting',
    ogTitle: 'Strategy that turns product into growth',
  },
  hero: {
    eyebrow: 'Product Marketing Consulting',
    title: 'Strategy that turns',
    titleEm: 'product into growth',
    subtitle:
      'I help B2B and SaaS companies build clear positioning, launch with confidence and convert more customers — with data-driven Product Marketing strategy and pragmatic execution.',
    ctaPrimary: 'See the Services',
    ctaSecondary: 'About Me →',
  },
  heroForm: {
    title: "Let's talk?",
    text: "Leave your name and email and I'll get in touch soon. No spam — only what matters.",
    nameLabel: 'Your name',
    namePlaceholder: 'What should I call you?',
    emailLabel: 'Your email',
    emailPlaceholder: 'email@company.com',
    submit: "Let's talk →",
    privacy: 'Your data is safe. Unsubscribe anytime.',
  },
  about: {
    label: 'About Me',
    title: 'Felipe Barbosa',
    photoAlt: 'Felipe Barbosa - Product Marketing Consultant and Specialist',
    badgeNum: '10+',
    badgeText: 'Years in<br>Product Marketing',
    paragraphs: [
      'Product Marketing professional with over 10 years of experience at companies of every stage — from early-stage startups to unicorns like <strong>Nubank</strong>.',
      'Brazil ambassador for the <strong>Product Marketing Alliance</strong>, instructor of the <strong>PM3 Product Marketing Course</strong> and recognized among the <strong>Top 100 Product Marketing influencers</strong> by PMA.',
    ],
    stats: [
      { icon: 'briefcase', label: '10+ years', sub: 'in Marketing &amp; Product' },
      { icon: 'award', label: 'Top 100', sub: 'PMM Influencers - PMA 2021' },
      { icon: 'graduation', label: 'PM3 Instructor', sub: 'Product Marketing Course' },
      { icon: 'community', label: 'PMA Brazil', sub: 'Ambassador in Brazil' },
    ],
    linkedin: 'Connect on LinkedIn →',
  },
  services: {
    label: 'What I offer',
    title: 'Consulting Services',
    subtitle: "Tailored solutions for every stage of your product's journey — from initial positioning to accelerated growth.",
    items: [
      {
        icon: 'chart',
        title: 'Positioning & Messaging',
        href: `${BLOG}/en/how-to-position-tech-products/`,
        text: 'Define clearly who you serve, which problem you solve and why your solution is the right choice — before your competitor tells that story better than you.',
        items: [
          { label: 'Market research and ICP' },
          { label: 'Positioning framework', href: `${BLOG}/en/positioning-statement/` },
          { label: 'Messaging hierarchy' },
          { label: 'Validation with real customers' },
        ],
      },
      {
        icon: 'bolt',
        title: 'Go-to-Market (GTM)',
        href: `${BLOG}/en/what-is-go-to-market/`,
        text: "Build and run launch strategies that drive real adoption — with the right channels, the right sequence and metrics that show what's working.",
        items: [
          { label: 'Product launch strategy', href: `${BLOG}/en/product-launch-process/` },
          { label: 'Sales playbook and enablement' },
          { label: 'Channel segmentation and prioritization' },
          { label: 'GTM metrics and dashboards' },
        ],
      },
      {
        icon: 'team',
        title: 'PMM Team Consulting',
        text: 'Structure and grow your Product Marketing team — from defining roles to the processes and rituals that make the function drive consistent business impact.',
        items: [
          { label: 'PMM maturity assessment' },
          { label: 'Structure and role definition' },
          { label: 'Team processes and rituals' },
          { label: 'Mentoring for PMM leaders', href: `${BLOG}/en/rethinking-the-pmm-role/` },
        ],
      },
      {
        icon: 'search',
        title: 'Competitive Research',
        text: 'Understand the market you really compete in — spot gaps, opportunities and how to stand out with concrete data on what your customers compare before buying.',
        items: [
          { label: 'Competitive landscape mapping' },
          { label: 'Win/loss analysis' },
          { label: 'Sales battle cards' },
          { label: 'Ongoing monitoring' },
        ],
      },
      {
        icon: 'megaphone',
        title: 'PMM Content Strategy',
        text: 'Create a content narrative that educates the market, shortens the sales cycle and positions your product as the category reference.',
        items: [
          { label: 'Content map by buyer journey' },
          { label: 'Sales enablement content' },
          { label: 'Editorial thought leadership' },
          { label: 'Case studies and social proof' },
        ],
      },
      {
        icon: 'calendar',
        title: 'Strategy Session (1:1)',
        text: 'A focused 90-minute session to unblock a specific Product Marketing challenge — with a diagnosis, a framework and an action plan you can put to work the following week.',
        items: [
          { label: 'Review of your current positioning', href: `${BLOG}/en/positioning-statement/` },
          { label: 'GTM diagnosis', href: `${BLOG}/en/what-is-go-to-market/` },
          { label: 'Initiative prioritization' },
          { label: 'Documented action plan' },
        ],
      },
    ],
  },
  mentoring: {
    label: '1:1 Mentoring',
    title: 'Grow your Product Marketing Career',
    titleHref: `${BLOG}/en/my-career-in-marketing-and-product/`,
    subtitle: 'Personalized development for every moment of your journey: from your first step into the field to leading high-performance teams.',
    items: [
      {
        icon: 'book',
        title: 'Moving into Product Marketing',
        text: "Want to break into PMM but don't know where to start? Let's build a strategic plan for your transition together, with clarity on what the market looks for and how to position yourself competitively.",
        items: [
          { label: 'Profile and transferable skills assessment' },
          { label: 'Transition roadmap and personal development' },
          { label: 'How to build a PMM portfolio from scratch' },
          { label: 'Interview and hiring process preparation' },
          { label: 'Strategic networking to get into the field' },
        ],
      },
      {
        icon: 'trend',
        title: 'Growing PMM Professional',
        text: 'Already working in Product Marketing and want to grow from junior to senior, expand your impact and build the skills that take your career to the next level inside and outside your company.',
        items: [
          { label: 'Developing core PMM skills' },
          { label: 'Positioning, messaging and product narrative' },
          { label: 'GTM strategy and launches that convert' },
          { label: 'How to increase cross-functional influence' },
          { label: 'Building authority and a personal brand in the field' },
        ],
      },
      {
        icon: 'star',
        title: 'PMM Team Leader',
        text: "Leading or about to lead a Product Marketing team? Let's work together on structuring the function, developing the team and connecting PMM to the results the business demands.",
        items: [
          { label: 'Structuring and PMM maturity assessment' },
          { label: 'Defining processes, rituals and impact metrics' },
          { label: 'Developing and managing PMM talent' },
          { label: 'Strategic alignment with product and business' },
          { label: 'How to demonstrate and communicate the ROI of PMM' },
        ],
      },
    ],
    ctaText: 'One-on-one sessions, tailored to where you are and your career goals.',
    cta: 'I want mentoring →',
  },
  blog: {
    label: 'Content',
    title: 'Latest Posts',
    subtitle: 'Strategy, frameworks and analysis on applied Product Marketing.',
    all: 'See all posts →',
  },
  faq: {
    label: 'Common Questions',
    title: 'Frequently Asked Questions',
    subtitle: 'Everything you need to know about Product Marketing consulting and mentoring.',
    items: [
      {
        q: 'How does the Product Marketing consulting work?',
        a: "The consulting is tailored to your company's challenge. We start with a detailed diagnosis to map bottlenecks and build a plan focused on positioning, GTM structure (launches) or sales enablement. Execution is pragmatic, with weekly or biweekly check-ins and actionable deliverables.",
      },
      {
        q: 'Who is the 1:1 mentoring for?',
        a: 'The mentoring is for PMMs, PMs, founders or marketing leaders who want to move into the field, accelerate their growth (from junior/mid-level to senior) or build the Product Marketing function at their companies. Sessions are one-on-one, personalized and focused on your real context.',
      },
      {
        q: "What's the difference between the 1:1 Strategy Session and the other services?",
        a: 'The Strategy Session is a single 90-minute meeting focused on unblocking an immediate problem (e.g. validating a positioning, building a GTM checklist). The ongoing consulting services are medium/long term, where we work together on developing and executing the company’s strategies.',
      },
      {
        q: 'How do I get in touch to hire you?',
        a: "Just fill in either form on this page with your name and best email. You'll get an email from me to schedule a no-commitment intro call, where I'll get to know your business challenges better.",
      },
    ],
  },
  cta: {
    label: "Let's work together",
    title: 'Ready to transform your Product Marketing?',
    subtitle: "Fill in the form and reply to the email you receive telling me more about your challenges — I'll get back to you as soon as possible.",
    namePlaceholder: 'Your name',
    nameAria: 'Your name',
    emailPlaceholder: 'Your best email',
    emailAria: 'Your email',
    submit: 'Count me in →',
    privacy: "No spam. One-click unsubscribe. Your data isn't shared.",
  },
  jsonLd: {
    jobTitle: 'Product Marketing Consultant',
    personDescription:
      'Product Marketing specialist with over 10 years of experience at B2B and SaaS companies. Marketing Manager at Nubank, instructor at PM3 and Brazil ambassador for the Product Marketing Alliance.',
    knowsAbout: ['Product Marketing', 'Go-to-Market', 'Product Positioning', 'B2B Marketing', 'SaaS Marketing', 'Go-to-Market Strategy', 'PMM Team Leadership'],
    serviceName: 'Felipe Barbosa | Product Marketing Consulting',
    serviceDescription:
      'Product Marketing consulting for B2B and SaaS companies that want to grow with strategy, clear positioning and data-driven execution.',
    areaServed: 'Worldwide',
    serviceType: 'Product Marketing Consulting',
    catalogName: 'Product Marketing Consulting Services',
    contactType: 'customer service',
    availableLanguage: ['Portuguese', 'English'],
    offers: [
      { name: 'Positioning & Messaging', description: 'ICP definition, positioning framework, messaging hierarchy and validation with real customers.' },
      { name: 'Go-to-Market (GTM)', description: 'Product launch strategy, sales playbook and enablement, channel segmentation and GTM metrics.' },
      { name: 'PMM Team Consulting', description: 'PMM maturity assessment, structure and role definition, team processes and rituals, mentoring for PMM leaders.' },
      { name: 'Competitive Research', description: 'Competitive landscape mapping, win/loss analysis, sales battle cards and ongoing market monitoring.' },
      { name: 'PMM Content Strategy', description: 'Content map by buyer journey, sales enablement content, editorial thought leadership and case studies.' },
      { name: 'Strategy Session (1:1)', description: 'A focused 90-minute session to unblock a specific Product Marketing challenge, with a diagnosis, a framework and a documented action plan.' },
    ],
  },
};

export const content: Record<Lang, LandingContent> = { 'pt-br': pt, en };
