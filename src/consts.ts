// Constantes do site: marca, contato, navegacao e mensagens de WhatsApp.
// Unico lugar do numero de WhatsApp, do e-mail, do horario e dos links das demos.

export const SITE = {
  url: 'https://splashsistemas.com.br',
  name: 'Splash Sistemas',
  shortName: 'Splash',
  locale: 'pt_BR',
  ogImage: '/og-image.png',
  ogImageAlt: 'Splash Sistemas: sites e software para clínicas e consultórios médicos',
  themeColor: '#0e1420',
  // Preencher na publicacao (Caio/Davi). Texto da Privacidade: "Atualizada em ...".
  privacyUpdated: '13 de dezembro de 2026',
} as const;

export const CONTACT = {
  whatsappNumber: '5551982135882',
  whatsappDisplay: '(51) 98213-5882',
  whatsappE164: '+5551982135882',
  email: 'contato@splashsistemas.com.br',
  instagramHandle: '@splash.sistemas',
  instagramUrl: 'https://instagram.com/splash.sistemas',
  googleProfileUrl: 'https://share.google/QJmW4C8l3bvzW9kFc',
  hours: 'Segunda a sexta, das 9h às 18h',
  hoursShort: 'Segunda a sexta, 9h às 18h',
  addressLocality: 'Torres',
  addressRegion: 'RS',
  addressCountry: 'BR',
  geo: { latitude: -29.3336, longitude: -49.7264 },
  areaServed: [
    'Torres',
    'Arroio do Sal',
    'Capão da Canoa',
    'Três Cachoeiras',
    'Terra de Areia',
    'Litoral Norte do Rio Grande do Sul',
    'Rio Grande do Sul',
    'Brasil',
  ],
} as const;

/** Mensagens prontas do WhatsApp (05-design.md, 4.1). Uma por contexto. */
export const WA_MESSAGES = {
  geral: 'Oi! Vim pelo site e quero conversar sobre o site do meu consultório.',
  criacao: 'Oi! Vim pelo site e quero saber qual plano de site serve para o meu consultório.',
  landing: 'Oi! Vim pelo site e quero saber do plano Landing Page para o meu consultório.',
  institucional: 'Oi! Vim pelo site e quero saber do plano Institucional para a minha clínica.',
  sistemas: 'Oi! Vim pelo site e quero conversar sobre um sistema para a minha clínica.',
  local: 'Oi! Vim pelo site e quero conversar sobre um site para o meu consultório em Torres ou no litoral norte.',
} as const;

export function waLink(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Links dos projetos conceito (demos). URLs reais na Vercel, confirmadas pelo Selso em 15/12/2026. O Selso confirma o
 * endereco real depois de importar as demos; se mudar, alterar aqui e em `scripts/validar.mjs` (lista `permitidos`).
 */
export const DEMO_URLS: Record<string, string> = {
  // PREVISTO: as demos ainda nao estao no ar. O Selso confirma o endereco depois de importar na Vercel (22/12/2026).
  'consultorio-kleinert': 'https://demo-vanessa-kleinert.vercel.app', // previsto, o Selso confirma depois de importar
  'dr-caetano-lenzi': 'https://demo-caetano-lenzi.vercel.app', // previsto, o Selso confirma depois de importar
};

export const NAV = [
  { href: '/criacao-de-sites', label: 'Planos' },
  { href: '/portfolio', label: 'Portfólio' },
  { href: '/blog', label: 'Blog' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/contato', label: 'Contato' },
] as const;

export const NAV_MOBILE_SUB = [
  { href: '/landing-pages', label: 'Landing Page' },
  { href: '/sites-institucionais', label: 'Institucional' },
] as const;
