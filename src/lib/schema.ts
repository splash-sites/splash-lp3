// Dados estruturados (JSON-LD). Nada de JSON-LD escrito a mao em cada pagina: tudo sai daqui.
// Sem AggregateRating e sem Review sobre a propria empresa (05-design.md, secao 7).
import { SITE, CONTACT } from '../consts';

export const abs = (path: string): string => new URL(path, SITE.url).href;

const ID = {
  org: `${SITE.url}/#org`,
  local: `${SITE.url}/#localbusiness`,
  website: `${SITE.url}/#website`,
};

type Node = Record<string, unknown>;

export function baseGraph(orgExtra: Node = {}): Node[] {
  return [
    {
      ...orgExtra,
      '@type': 'Organization',
      '@id': ID.org,
      name: SITE.name,
      url: SITE.url,
      logo: abs('/android-chrome-512x512.png'),
      image: abs(SITE.ogImage),
      email: CONTACT.email,
      sameAs: [CONTACT.instagramUrl, CONTACT.googleProfileUrl],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: CONTACT.whatsappE164,
        email: CONTACT.email,
        availableLanguage: 'pt-BR',
        areaServed: 'BR',
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': ID.local,
      name: SITE.name,
      url: SITE.url,
      image: abs(SITE.ogImage),
      telephone: CONTACT.whatsappE164,
      email: CONTACT.email,
      parentOrganization: { '@id': ID.org },
      address: {
        '@type': 'PostalAddress',
        addressLocality: CONTACT.addressLocality,
        addressRegion: CONTACT.addressRegion,
        addressCountry: CONTACT.addressCountry,
      },
      geo: { '@type': 'GeoCoordinates', ...CONTACT.geo },
      areaServed: CONTACT.areaServed.map((name) => ({ '@type': name === 'Brasil' ? 'Country' : 'Place', name })),
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    },
    {
      '@type': 'WebSite',
      '@id': ID.website,
      url: SITE.url,
      name: SITE.name,
      inLanguage: 'pt-BR',
      publisher: { '@id': ID.org },
    },
  ];
}

export function breadcrumbs(items: { name: string; path: string }[]): Node {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqPage(items: { q: string; a: string }[]): Node {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

import { OFERTA, ofertaAtiva } from './oferta';

export function service(opts: { name: string; description: string; path: string; minPrice?: number }): Node {
  const node: Node = {
    '@type': 'Service',
    '@id': `${abs(opts.path)}#service`,
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    provider: { '@id': ID.org },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    audience: { '@type': 'BusinessAudience', audienceType: 'Clínicas e consultórios médicos particulares' },
  };
  if (opts.minPrice) {
    node.offers = {
      '@type': 'Offer',
      priceCurrency: 'BRL',
      // Oferta ativa: preco da oferta + validade. Depois de 31/12/2026 (build) so o preco de tabela, sem priceValidUntil.
      ...(ofertaAtiva() ? { price: String(opts.minPrice), priceValidUntil: OFERTA.fim } : {}),
      priceSpecification: { '@type': 'PriceSpecification', minPrice: opts.minPrice, priceCurrency: 'BRL' },
    };
  }
  return node;
}

export function webPage(type: string, name: string, description: string, path: string): Node {
  return {
    '@type': type,
    '@id': `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': ID.website },
    about: { '@id': ID.org },
  };
}

export const ORG_ID = ID.org;
