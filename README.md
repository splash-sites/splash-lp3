# Site da Splash Sistemas (splashsistemas.com.br)

Site novo da Splash, feito do zero em Astro (sem tema, sem Tailwind; JavaScript só em um arquivo próprio, `src/scripts/interacao.ts`, sem biblioteca). Posiciona a Splash como empresa de TI que faz sites e software para clínicas e consultórios médicos particulares. Todo caminho termina no WhatsApp. Escopo: `../04-escopo-tecnico.md`. Telas e textos: `../05-design.md` e `../design/`. Revisão CFM/LGPD: `../06-revisao-cfm.md`. Relatório da construção: `../07-construcao.md`.

Nada daqui foi publicado. Quem publica é o Davi, depois da aprovação do Selso.

## Como rodar
- Node 22 LTS (`.nvmrc`; o Astro 7.4 exige Node >= 22.23.4).
- `npm ci` · `npm run dev` · `npm run build` · `npm run preview`
- `npm run check`: `astro check` (0 erros, 0 avisos).
- `npm run validar`: roda depois do build e confere `dist/` (SEO, JSON-LD, links internos, sitemap, robots, CSP, regras de conteúdo). Sai com erro se algo falhar.
- Variável de ambiente: `PUBLIC_CF_BEACON_TOKEN` (token do Cloudflare Web Analytics, ver `.env.example`). Vazio = sem analytics. O token não é segredo, mas fica fora do código.

## Como publicar
Preenchido pelo Davi. Vercel Hobby (exceção da casa, decisão do Selso em 15/12/2026), build `npm run build`, saída `dist`, Node 22, variável `PUBLIC_CF_BEACON_TOKEN`. Cabeçalhos e redirecionamentos ficam em `vercel.json`. Guia: `guias/publicar-sites-vercel.md`.

## Onde editar
| O quê | Onde |
|---|---|
| WhatsApp, e-mail, Instagram, horário, cidade, áreas atendidas, **URLs das demos**, mensagens prontas do WhatsApp, data da Privacidade | `src/consts.ts` |
| Planos, preços "a partir de", cotas de alterações | `src/data/plans.json` |
| Compromissos, etapas do processo, aviso CFM e FAQ do CFM (textos únicos da Vera) | `src/data/commitments.json`, `steps.json`, `cfm.json` |
| Caixa "Informação ao consumidor" | `src/data/consumer-note.json` |
| FAQ por página | `src/data/faq.json` (`{"ref":"cfm"}` insere o FAQ do CFM) |
| Avaliações do Google (só Karoline, David e Giulia) | `src/data/reviews.json` |
| Projetos do portfólio (textos dos cards e das páginas) | `src/data/portfolio.json` e as capturas de página inteira `src/assets/portfolio/*-pagina.webp` (1280 px de largura; refazer quando a demo mudar) |
| Interações (carrossel, entrada ao rolar, números, inclinação dos cards, rolagem das capturas) | `src/scripts/interacao.ts` e o fim de `src/styles/global.css` |
| Artigos do blog | `src/content/blog/*.md` (mesmos slugs do site antigo) |
| Textos de cada página | `src/pages/*.astro` |
| JSON-LD | `src/lib/schema.ts` (nada de JSON-LD escrito à mão nas páginas) |
| Cores, tipos, espaços | `src/styles/tokens.css`; resto em `src/styles/global.css` |
| Redirecionamentos e cabeçalhos | `vercel.json` |

**Não mudar texto aprovado pela Vera sem passar por ela de novo.**

## Mapa de rotas (21 páginas)
`/`, `/criacao-de-sites`, `/landing-pages`, `/sites-institucionais`, `/sistemas-sob-medida`, `/criacao-de-sites-torres-rs`, `/portfolio`, `/portfolio/consultorio-kleinert`, `/portfolio/dr-caetano-lenzi`, `/blog`, `/blog/<5 slugs atuais>`, `/sobre`, `/contato`, `/privacidade`, `/informacoes-ao-consumidor`, `/404` (noindex).
Redirecionamentos (`vercel.json`): `/contato/obrigado` 301 para `/contato`; `/portfolio/bastos-e-ferreira`, `/portfolio/vila-horizonte` e `/portfolio/eclat-estetica` 302 para `/portfolio`.
`build.format: 'file'` gera `/pagina.html`; o Cloudflare Pages serve como `/pagina` (os canonicals e o sitemap já usam a forma sem `.html` e sem barra final).

## Regras aplicadas
- Sem cookies, sem GA4, sem Meta Pixel, sem formulário, sem mapa e sem `<script>` além do JSON-LD (e do beacon da Cloudflare, só com token).
- CSP sem `unsafe-inline`: nenhum `style=""` inline (o validador falha se aparecer); CSS em arquivo (`inlineStylesheets: 'never'`).
- Todo link de WhatsApp: `wa.me/5551982135882` com mensagem pronta e `data-wa-click`. O Cloudflare Web Analytics só mede visitas; o clique não é medido por enquanto (decisão do Selso, 11/12/2026).
- Sem `AggregateRating` e sem `Review` no JSON-LD. Avaliações: só nota 5,0 e link, sem total.
- Portfólio: três "projetos conceito" (nunca "case", "cliente" ou "criamos para"). Capturas de tela reais das demos em `src/assets/portfolio/` (ver `../07-construcao.md` sobre como foram geradas).
- Imagens por `astro:assets` (WebP, `width`/`height`, lazy abaixo da dobra, a primeira imagem da página com `fetchpriority="high"`). Fonte Plus Jakarta Sans por `@fontsource-variable` (auto-hospedada, `font-display: swap`, preload do subconjunto latino).
- `prefers-reduced-motion` desliga a animação de entrada, o hover que sobe e a rolagem suave.

## Estado e pendências
Ver `../07-construcao.md`.
