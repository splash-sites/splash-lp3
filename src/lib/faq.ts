import faq from '../data/faq.json';
import cfm from '../data/cfm.json';

export type FaqItem = { q: string; a: string };

/** Resolve a referencia `{ "ref": "cfm" }` para o texto unico aprovado pela Vera. */
export function faqFor(group: keyof typeof faq): FaqItem[] {
  return (faq[group] as Array<FaqItem | { ref: string }>).map((it) =>
    'ref' in it ? { q: cfm.faq.q, a: cfm.faq.a } : it,
  );
}
