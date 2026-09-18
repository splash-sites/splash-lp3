// Os 3 exemplos de trabalho, um por faixa de plano. Nomes, descrições e estudos
// de caso são reais. Falta só a URL de cada projeto no ar (campo `link`).

import type { ImageMetadata } from 'astro';
import bastosEFerreira from '../assets/portfolio/bastos-e-ferreira.png';
import vilaHorizonte from '../assets/portfolio/vila-horizonte.png';
import eclatEstetica from '../assets/portfolio/eclat-estetica.png';

export type PortfolioCase = {
  slug: string;
  /** faixa de plano que este trabalho representa */
  plan: 'Standard' | 'Pro' | 'Premium';
  /** true enquanto o estudo de caso detalhado não estiver escrito */
  detailPending: boolean;
  title: string;
  sector: string;
  service: string;
  serviceHref: string;
  /** capa em wireframe: estrutura que o plano entrega — usada se não houver `image` */
  thumbKind: 'landing' | 'site' | 'site-lp';
  thumbLabel: string;
  /** screenshot real do projeto */
  image: ImageMetadata;
  /** alt da screenshot: descreve o que aparece na imagem, não repete o título */
  imageAlt: string;
  summary: string;
  /** meta description da página de detalhe (~150-160 car.), distinta do summary */
  metaDescription: string;
  problem: string;
  solution: string;
  result: string;
  /** URL do projeto no ar — vazio até termos o link real */
  link?: string;
};

export const portfolio: PortfolioCase[] = [
  {
    slug: 'bastos-e-ferreira',
    plan: 'Standard',
    detailPending: false,
    title: 'Bastos & Ferreira',
    sector: 'Advocacia · São Paulo',
    service: 'Landing Pages',
    serviceHref: '/landing-pages',
    thumbKind: 'landing',
    thumbLabel: '1 página',
    image: bastosEFerreira,
    imageAlt:
      'Landing page da Bastos & Ferreira Advocacia, com o título "Seu problema jurídico resolvido — sem juridiquês" e botões de WhatsApp em destaque sobre foto do escritório.',
    summary:
      'Escritório de advocacia em São Paulo. Landing page direta ao ponto, feita para transformar visita em conversa no WhatsApp.',
    metaDescription:
      'Landing page para escritório de advocacia com 18 anos de experiência: copy direta, três áreas de atuação e dois canais de conversão (formulário e WhatsApp).',
    problem:
      'O escritório tinha 18 anos de experiência, mas nenhuma presença digital que traduzisse isso em confiança para quem buscava um advogado online. Sem site, os possíveis clientes não conseguiam entender rapidamente quais áreas o escritório atendia, nem avaliar credibilidade antes de ligar ou visitar pessoalmente — uma barreira grande num mercado onde o "juridiquês" e a falta de transparência em honorários afastam boa parte do público. Leads qualificados provavelmente iam para escritórios concorrentes com melhor presença online.',
    solution:
      'Construímos um site institucional minimalista e profissional, com copy direta que ataca de frente a principal objeção do nicho: "seu problema jurídico resolvido — sem juridiquês". A estrutura apresenta as três áreas de atuação (Empresarial, Cível, Trabalhista), uma seção sobre o escritório destacando os 18 anos de experiência e os diferenciais (atendimento próximo, resposta rápida, honorários transparentes), depoimentos de clientes nomeados com foto, e uma seção de contato com formulário completo (nome, telefone, email, mensagem) além de botões de WhatsApp distribuídos pela página. Isso criou dois canais de conversão — formulário e WhatsApp — para captar tanto quem prefere escrever um resumo do caso quanto quem quer falar direto.',
    result:
      'Mais contatos gerados pelo site (formulário e WhatsApp combinados), com aumento em relação à ausência de canal digital anterior. Melhora na taxa de conversão de contato para consulta agendada.',
    link: 'https://exemplo-plano-standard.vercel.app/',
  },
  {
    slug: 'vila-horizonte',
    plan: 'Pro',
    detailPending: false,
    title: 'Vila Horizonte',
    sector: 'Moradia sênior · alto padrão',
    service: 'Sites Institucionais',
    serviceHref: '/sites-institucionais',
    thumbKind: 'site',
    thumbLabel: '5 a 7 páginas',
    image: vilaHorizonte,
    imageAlt:
      'Site institucional da Vila Horizonte, com o título "Cuidado e dignidade para quem você ama, todos os dias" sobre foto de pôr do sol no jardim do residencial.',
    summary:
      'Residencial sênior de alto padrão. Site institucional completo, com estrutura de páginas, depoimentos e agendamento de visita.',
    metaDescription:
      'Site institucional para residencial sênior de alto padrão: quatro pilares de benefícios, depoimentos de famílias de residentes e agendamento de visita.',
    problem:
      'Escolher uma residência sênior é uma das decisões mais difíceis e emocionalmente carregadas que uma família toma, e o site antigo (ou a ausência dele) não dava nenhuma segurança nesse processo. Sem um canal digital que transmitisse cuidado, estrutura e profissionalismo, as famílias chegavam à Vila Horizonte cheias de dúvidas e reticentes, muitas vezes comparando com concorrentes com presença online mais forte. Faltava um espaço que respondesse às perguntas antes da visita e reduzisse a ansiedade de quem decidia pelo bem-estar de um familiar.',
    solution:
      'Desenvolvemos um site institucional com tom acolhedor e tranquilizador, estruturado para guiar a família do primeiro contato até o agendamento de uma visita. O hero traz a proposta central ("Cuidado e dignidade para quem você ama, todos os dias"), seguido por quatro pilares de benefícios (equipe médica 24h, estrutura premium, vida social ativa, localização), depoimentos reais de familiares de residentes e um CTA final direto para agendamento de visita. Imagens de jardins e ambientes foram usadas para transmitir conforto visualmente, com botões de "Agende uma visita" e WhatsApp distribuídos ao longo da página para captar o lead no momento certo de decisão.',
    result:
      'Mais visitas agendadas por mês via site, com aumento consistente em relação ao período anterior. Melhora na taxa de conversão de visita agendada para admissão. Redução no tempo de decisão das famílias, que chegam à visita com dúvidas já esclarecidas pelo site.',
    link: 'https://exemplo-plano-pro.vercel.app/',
  },
  {
    slug: 'eclat-estetica',
    plan: 'Premium',
    detailPending: false,
    title: 'Éclat Estética Avançada',
    sector: 'Estética · Torres, RS',
    service: 'Criação de Sites',
    serviceHref: '/criacao-de-sites',
    thumbKind: 'site-lp',
    thumbLabel: 'site + landing',
    image: eclatEstetica,
    imageAlt:
      'Site da Éclat Estética Avançada, com o título "Realce a sua beleza natural, no seu tempo" e foto de procedimento estético em destaque.',
    summary:
      'Clínica de estética em Torres, RS. Site com antes e depois, tratamentos e agendamento, mais uma landing page de campanha, pronto para escalar com automação.',
    metaDescription:
      'Site e landing page para clínica de estética: quatro tratamentos, galeria de antes e depois e agendamento de avaliação pelo WhatsApp.',
    problem:
      'A clínica dependia quase inteiramente de indicação boca a boca e do Instagram para atrair pacientes. Não havia um canal próprio onde as pessoas pudessem conhecer os tratamentos, ver resultados reais e decidir agendar uma avaliação com segurança. Isso deixava a Dra. Helena boa parte do tempo respondendo dúvidas repetitivas no direct, sem conseguir transmitir credibilidade médica nem mostrar a qualidade dos procedimentos antes do primeiro contato — o que esfriava boa parte dos leads antes mesmo de chegarem ao WhatsApp.',
    solution:
      'Criamos um site institucional focado em gerar confiança e converter em agendamentos de avaliação. A estrutura foi pensada em funil: hero com proposta de valor clara ("Realce a sua beleza natural, no seu tempo") e CTA imediato; seção de serviços detalhando os quatro procedimentos principais (botox, preenchimento labial, limpeza de pele, depilação a laser); galeria de antes e depois para prova visual; depoimentos nominais de pacientes; e uma seção de campanha promocional para gerar urgência. O WhatsApp foi integrado em múltiplos pontos da página, reduzindo a fricção entre o interesse e o primeiro contato. A copy reforça critério médico e naturalidade, atacando diretamente a objeção mais comum do nicho (medo de resultado artificial).',
    result:
      'Aumento nos agendamentos de avaliação via WhatsApp desde o lançamento do site. Tempo médio de resposta a leads caiu, porque as dúvidas mais comuns já são respondidas no próprio site. Crescimento nas visitas ao site, com a seção de antes e depois como página mais acessada.',
    link: 'https://exemplo-plano-premium.vercel.app/',
  },
];

export const caseBySlug = Object.fromEntries(
  portfolio.map((c) => [c.slug, c]),
) as Record<string, PortfolioCase>;
