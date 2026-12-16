// Oferta de 50% off: UNICO lugar da data de fim e das regras. A data fica em src/data/plans.json ("oferta.fim").
// A oferta expira sozinha: se a data do BUILD for depois do fim (23:59:59 de Brasilia), o site mostra so o preco de
// tabela (sem riscado, sem selo). Como o site e estatico, a troca acontece no primeiro build/deploy depois da data;
// por isso o Davi precisa republicar em 01/01/2027 (ou o Selso prorroga: nova data em MANUAL-SPLASH.md e em plans.json).
import plans from '../data/plans.json';

export type PlanId = 'landing' | 'institucional';

const fimDaOferta = new Date(`${plans.oferta.fim}T23:59:59-03:00`).getTime();

/** true enquanto a oferta vale (data de build ate o fim da oferta). */
export function ofertaAtiva(agora: number = Date.now()): boolean {
  return agora <= fimDaOferta;
}

export const OFERTA = {
  fim: plans.oferta.fim, // ISO, para priceValidUntil
  fimTexto: plans.oferta.fimTexto,
  selo: `${plans.oferta.desconto} até ${plans.oferta.fimTexto}`,
} as const;

export function brl(n: number): string {
  return 'R$ ' + n.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
}

/** Preco que o cliente paga hoje (oferta, se ativa) e o de tabela. */
export function preco(plan: PlanId) {
  const p = plans[plan];
  const ativa = ofertaAtiva();
  return { tabela: p.tabela, atual: ativa ? p.promo : p.tabela, ativa };
}

/** Texto curto para meta description: "a partir de R$ 1.490 (50% off até 31/12/2026)". */
export function textoPreco(plan: PlanId): string {
  const x = preco(plan);
  return x.ativa
    ? `a partir de ${brl(x.atual)} (${OFERTA.selo})`
    : `a partir de ${brl(x.tabela)}`;
}

/** Frase de preco do subtitulo das paginas de plano (texto aprovado pela Vera em 16/12/2026). */
export function frasePrecoHero(plan: PlanId): string {
  const x = preco(plan);
  const fim = 'Em até 12x no cartão ou com desconto no Pix.';
  return x.ativa
    ? `A partir de ${brl(x.tabela)}; até ${OFERTA.fimTexto}, ${plans.oferta.desconto}: ${brl(x.atual)}. ${fim}`
    : `A partir de ${brl(x.tabela)}. ${fim}`;
}

/** Frase de preco da FAQ (placeholder {{custo}} em faq.json). */
export function fraseCusto(): string {
  const lp = preco('landing');
  const inst = preco('institucional');
  return lp.ativa
    ? `A Landing Page parte de ${brl(lp.tabela)} e o Institucional de ${brl(inst.tabela)}, em até 12x ou com desconto no Pix. Até ${OFERTA.fimTexto} vale ${plans.oferta.desconto}: a Landing Page parte de ${brl(lp.atual)} e o Institucional de ${brl(inst.atual)}.`
    : `A Landing Page parte de ${brl(lp.tabela)} e o Institucional de ${brl(inst.tabela)}, em até 12x ou com desconto no Pix.`;
}
