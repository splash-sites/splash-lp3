// Os três planos de criação de sites. Valores e escopo informados pela Splash.
// Cada plano tem um valor de criação (uma vez) e uma mensalidade.

export type Plan = {
  name: string;
  summary: string;
  priceSetup: string;
  priceMonthly: string;
  timeframe: string;
  delivers: string[];
  monthly: string[];
  whatsappText: string;
};

export const plans: Plan[] = [
  {
    name: 'Standard',
    summary: 'Landing page de 1 página',
    priceSetup: 'R$ 1.490',
    priceMonthly: 'R$ 49,90/mês',
    timeframe: '5 a 7 dias úteis',
    delivers: [
      'Landing page de 1 página',
      'Design personalizado com a identidade visual da sua marca',
      'Responsivo no celular e no desktop',
      'Formulário de contato ou botão de WhatsApp',
      'SEO básico: título, meta descrição e velocidade',
      'Até 2 rodadas de ajustes no desenvolvimento',
    ],
    monthly: [
      'Hospedagem e domínio (1 ano)',
      '1 alteração por mês',
      'Suporte pelo WhatsApp',
    ],
    whatsappText: 'Oi! Quero o plano Standard de criação de sites.',
  },
  {
    name: 'Pro',
    summary: 'Site institucional de 5 a 6 páginas',
    priceSetup: 'R$ 2.490',
    priceMonthly: 'R$ 49,90/mês',
    timeframe: '10 a 14 dias úteis',
    delivers: [
      'Site institucional de até 5 a 6 páginas (Home, Sobre, Serviços, Depoimentos, Contato)',
      'Design 100% customizado',
      'Copywriting revisado e aprimorado para conversão',
      'Integração com WhatsApp, Google Maps e formulários avançados',
      'SEO on-page completo, com Google Analytics e Meta Pixel',
      'Até 3 rodadas de ajustes no desenvolvimento',
    ],
    monthly: ['Tudo o que o Standard cobre', 'Até 2 alterações por mês'],
    whatsappText: 'Oi! Quero o plano Pro de criação de sites.',
  },
  {
    name: 'Premium',
    summary: 'Site institucional + 1 landing page de campanha',
    priceSetup: 'R$ 3.990',
    priceMonthly: 'R$ 97,00/mês',
    timeframe: '10 a 14 dias úteis',
    delivers: [
      'Site completo: institucional mais 1 landing page interna para campanhas',
      'Direção de arte exclusiva e copywriting estratégico',
      'Painel administrativo (CMS) para você editar o site sozinho',
      'SEO avançado: estrutura técnica, palavras-chave e blog otimizado',
    ],
    monthly: [
      'Tudo o que o Pro cobre',
      'Até 5 alterações por mês',
      'Suporte prioritário e reunião mensal de acompanhamento',
      'Otimizações contínuas de SEO',
    ],
    whatsappText: 'Oi! Quero o plano Premium de criação de sites.',
  },
];
