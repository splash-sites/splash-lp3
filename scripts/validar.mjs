// Validador do site da Splash. Confere dist/: SEO on-page, JSON-LD, links, regras de conteudo e seguranca.
// Uso: npm run build && npm run validar
// Nao substitui o Rich Results Test, o validator.schema.org e o Lighthouse (rodar apos o deploy).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const SITE = 'https://splashsistemas.com.br';
// Oferta de 50% off: mesma regra de src/lib/oferta.ts ("oferta.fim" null = sem data de fim).
const planos = JSON.parse(readFileSync('src/data/plans.json', 'utf8'));
const ofertaViva = !planos.oferta.fim || Date.now() <= new Date(`${planos.oferta.fim}T23:59:59-03:00`).getTime();
const esperado = {
  landing: ofertaViva ? planos.landing.promo : planos.landing.tabela,
  institucional: ofertaViva ? planos.institucional.promo : planos.institucional.tabela,
};
const erros = [];
const avisos = [];
const err = (f, m) => erros.push(`${f}: ${m}`);
const tipos = (n) => [].concat(n['@type'] ?? []);

function htmlFiles(dir, base = '') {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.isDirectory()) return e.name === '_astro' ? [] : htmlFiles(join(dir, e.name), `${base}${e.name}/`);
    return e.name.endsWith('.html') ? [`${base}${e.name}`] : [];
  });
}
const files = htmlFiles('dist');
const existePath = (p) => {
  const clean = p.split('#')[0].split('?')[0].replace(/\/$/, '') || '/';
  if (clean === '/') return existsSync('dist/index.html');
  return [clean, `${clean}.html`].some((c) => existsSync(join('dist', c)) && statSync(join('dist', c)).isFile());
};
const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
const redirects = (vercel.redirects ?? []).map((r) => r.source);

const permitidos = [
  'https://wa.me/', 'https://instagram.com/splash.sistemas', 'https://share.google/', 'https://static.cloudflareinsights.com/',
  'https://demo-vanessa-kleinert.vercel.app', 'https://demo-caetano-lenzi.vercel.app',
];
const proibidosVisiveis = /\[CONFIRMAR|SELSO:|VERA:|\[VERA|\[SELSO|tagnote/;
const termosVetados = /\bcases?\b|criamos para|clientes que atendemos|sites que já criamos|trabalhos entregues|dentro do CFM|conforme o CFM|100% CFM|aprovado pelo CFM|garantid[oa]s?\b|o melhor/i;
const titulos = new Set();
const descricoes = new Set();

for (const f of files) {
  const html = readFileSync(join('dist', f), 'utf8');
  const is404 = f === '404.html';
  const isBlog = f.startsWith('blog/');
  const home = f === 'index.html';
  const visivel = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '');

  // JSON-LD
  const blocos = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (blocos.length !== 1) err(f, `esperado 1 bloco JSON-LD, achei ${blocos.length}`);
  let g = [];
  if (blocos.length === 1) {
    try {
      const j = JSON.parse(blocos[0][1]);
      if (j['@context'] !== 'https://schema.org') err(f, '@context incorreto');
      g = j['@graph'] ?? [];
      const flat = JSON.stringify(j);
      for (const p of ['aggregateRating', 'Review', 'review']) if (flat.includes(`"${p}"`) || flat.includes(`"@type":"${p}"`)) err(f, `uso proibido no schema: ${p}`);
      const ids = g.map((n) => n['@id']).filter(Boolean);
      if (new Set(ids).size !== ids.length) err(f, '@id duplicado');
      const por = (t) => g.filter((n) => tipos(n).includes(t));
      for (const t of ['Organization', 'ProfessionalService', 'WebSite']) if (por(t).length !== 1) err(f, `deve ter 1 ${t}`);
      // FAQ: o schema so existe se a FAQ aparece na pagina, com o mesmo numero de perguntas.
      const nFaq = (html.match(/<details class="faq-item"/g) ?? []).length;
      const qs = por('FAQPage').flatMap((n) => n.mainEntity ?? []);
      if (por('FAQPage').length && !nFaq) err(f, 'FAQPage sem FAQ visivel');
      if (!por('FAQPage').length && nFaq) err(f, 'FAQ visivel sem FAQPage');
      if (por('FAQPage').length && qs.length !== nFaq) err(f, `FAQPage tem ${qs.length} perguntas, a pagina mostra ${nFaq}`);
      // Breadcrumb em toda pagina menos Home (e 404)
      if (!home && !is404 && !por('BreadcrumbList').length) err(f, 'sem BreadcrumbList');
      for (const b of por('BreadcrumbList')) (b.itemListElement ?? []).forEach((it, i) => { if (it.position !== i + 1 || !it.name || !it.item) err(f, 'BreadcrumbList item invalido'); });
      if (isBlog && f !== 'blog/index.html' && !por('BlogPosting').length) err(f, 'artigo sem BlogPosting');
      if (/^(criacao-de-sites|landing-pages|sites-institucionais|sistemas-sob-medida|criacao-de-sites-torres-rs)\.html$/.test(f) && !por('Service').length) err(f, 'pagina de servico sem Service');
      for (const s of por('Service')) {
        const preco = s.offers?.priceSpecification?.minPrice;
        if (f === 'landing-pages.html' && preco !== esperado.landing) err(f, `Service sem minPrice ${esperado.landing}`);
        if (f === 'sites-institucionais.html' && preco !== esperado.institucional) err(f, `Service sem minPrice ${esperado.institucional}`);
        if (s.offers?.priceValidUntil) err(f, 'a data da oferta nao aparece no site');
        if (s.offers && !ofertaViva && s.offers.price) err(f, 'oferta expirada ainda no JSON-LD');
        if (f === 'sistemas-sob-medida.html' && s.offers) err(f, 'Service de sistemas nao pode ter offers');
      }
    } catch (e) { err(f, 'JSON-LD invalido: ' + e.message); }
  }

  if (/31\/12|31 de dezembro/i.test(html)) err(f, 'a data da oferta nao aparece no site');

  // Cabecalho
  if (!/<html lang="pt-BR"/.test(html)) err(f, 'sem lang pt-BR');
  if ((html.match(/<h1[ >]/g) ?? []).length !== 1) err(f, 'deve ter exatamente 1 h1');
  const t = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const d = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!t) err(f, 'sem title'); else {
    if (t.length > 60) err(f, `title com ${t.length} caracteres (max 60)`);
    if (titulos.has(t)) err(f, 'title repetido'); titulos.add(t);
  }
  if (!d) err(f, 'sem meta description'); else {
    if (d.length > 155) err(f, `description com ${d.length} caracteres (max 155)`);
    if (descricoes.has(d)) err(f, 'description repetida'); descricoes.add(d);
  }
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '';
  if (is404 ? !/noindex/.test(robots) : /noindex/.test(robots)) err(f, `robots incorreto: "${robots}"`);
  if (!is404) {
    const canon = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (!canon) err(f, 'sem canonical');
    else if (!canon.startsWith(SITE) || canon.endsWith('.html') || (canon !== SITE + '/' && canon.endsWith('/'))) err(f, `canonical fora do padrao: ${canon}`);
  }
  for (const p of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type', 'og:locale']) if (!html.includes(`<meta property="${p}"`)) err(f, `sem ${p}`);
  if (!/<meta name="twitter:card" content="summary_large_image"/.test(html)) err(f, 'twitter:card deve ser summary_large_image');
  for (const p of ['og:image:width', 'og:image:height', 'og:image:alt']) if (!html.includes(`<meta property="${p}"`)) err(f, `sem ${p}`);
  if (f === 'blog/o-que-e-sistema-sob-medida.html' && /site%20do%20meu%20consult/.test((html.match(/<article class="article">[\s\S]*?<\/article>/)?.[0] ?? ''))) err(f, 'corpo do artigo de sistemas com mensagem de WhatsApp de site');
  const og = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (og) {
    const arq = 'dist' + new URL(og).pathname;
    if (!existsSync(arq)) err(f, `og:image aponta para arquivo inexistente (${arq})`);
    else { const m = await sharp(readFileSync(arq)).metadata(); if (m.width !== 1200 || m.height !== 630) err(f, `og:image deve ter 1200x630 (tem ${m.width}x${m.height})`); }
  }

  // Regras de conteudo
  if (/ style="/.test(html)) err(f, 'style inline (a CSP bloqueia)');
  if (!html.includes('data-wa-click')) err(f, 'sem data-wa-click');
  if (/paga depois de aprov[ao]r?(-la)?\./i.test(visivel.replace(/<[^>]+>/g, ' '))) err(f, 'pagamento ambiguo: dizer que o pagamento e antes da producao');
  if (/\bvagas?\b/i.test(visivel.replace(/<(\/?)[^>]+>/g, ' '))) err(f, 'palavra "vagas" no site (decisao do Selso, 15/12)');
  if (!ofertaViva && /<s>|50% off/.test(visivel)) err(f, 'oferta expirada (riscado ou 50% off) ainda aparece');
  if (!ofertaViva) for (const pid of ['landing', 'institucional']) {
    const n = planos[pid].promo;
    if (new RegExp(`R\\$\\s*${n.toLocaleString('pt-BR')}\\b|data-count="${n}"|"minPrice":${n}\\b`).test(html)) err(f, `preco da oferta (${n}) ainda no HTML depois do fim`);
  }
  if (/2\.990|2990/.test(html)) err(f, 'preco antigo do Institucional (2.990) no HTML');
  if (/juros/i.test(visivel.replace(/<(\/?)[^>]+>/g, ' '))) err(f, 'mencao a juros do parcelamento (decisao do Selso, 11/12)');
  if (/projetos? conceito|fict[ií]ci[oa]/i.test(visivel.replace(/<(\/?)[^>]+>/g, ' '))) err(f, '"projeto conceito"/"fictício" saiu do site (decisao do Selso, 15/12); so a frase neutra do portfolio');
  if (/derma[ -]viva/i.test(visivel.replace(/<(\/?)[^>]+>/g, ' '))) err(f, 'Derma Viva saiu do portfolio (decisao do Selso, 11/12)');
  if (proibidosVisiveis.test(visivel)) err(f, 'etiqueta interna (SELSO/VERA/CONFIRMAR) no HTML');
  if (!isBlog && termosVetados.test(visivel.replace(/<(\/?)[^>]+>/g, ' '))) err(f, 'termo vetado: ' + visivel.replace(/<(\/?)[^>]+>/g, ' ').match(termosVetados)[0]);
  if (/(\d+)\s+avalia[cç][õo]es/i.test(visivel)) err(f, 'total de avaliacoes no HTML (SELSO-5: so nota e link)');
  if (/localStorage|document\.cookie|sessionStorage/.test(html)) err(f, 'uso de storage/cookie no HTML');
  const scripts = [...html.matchAll(/<script\b([^>]*)>/g)].map((m) => m[1]).filter((a) => !a.includes('application/ld+json') && !a.includes('static.cloudflareinsights.com') && !/type="module" src="\/_astro\/[^"]+\.js"/.test(a));
  if (scripts.length) err(f, 'script inesperado (so o JS proprio em /_astro/ e o beacon do Cloudflare)');
  for (const img of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/ alt="/.test(img[0])) err(f, 'img sem alt: ' + img[0].slice(0, 80));
    if (!/ width="/.test(img[0]) || !/ height="/.test(img[0])) err(f, 'img sem width/height: ' + img[0].slice(0, 80));
  }
  if (!is404 && !home && !html.includes('class="crumbs"')) err(f, 'sem breadcrumb visivel');
  if (!html.includes('class="skip"')) err(f, 'sem skip-link');

  // Links
  const externos = [...html.matchAll(/(?:src|href)="(https?:\/\/[^"]+)"/g)].map((m) => m[1])
    .filter((u) => !u.startsWith(SITE) && !permitidos.some((p) => u.startsWith(p)) && !/^https?:\/\/schema\.org/.test(u));
  if (externos.length) err(f, 'requisicao/link para terceiros fora da lista: ' + [...new Set(externos)].join(', '));
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const url = m[1];
    if (url.startsWith('//')) continue;
    const path = url.split('#')[0].split('?')[0];
    if (!path) continue;
    if (redirects.includes(path)) continue;
    if (!existePath(path)) err(f, `link interno quebrado: ${url}`);
  }
  for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!html.includes(`id="${m[1]}"`)) err(f, `ancora inexistente: #${m[1]}`);
}

// Sitemap, robots, headers, redirects
const sm = readFileSync('dist/sitemap-0.xml', 'utf8');
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const f of files) {
  if (f === '404.html') continue;
  const u = f === 'index.html' ? `${SITE}/` : `${SITE}/${f.replace(/\.html$/, '')}`;
  if (!urls.includes(u)) err('sitemap', `falta ${u}`);
}
if (urls.some((u) => u.includes('404'))) err('sitemap', 'nao pode listar a 404');
const robotsTxt = readFileSync('dist/robots.txt', 'utf8');
if (/^\s*Disallow:\s*\/\s*$/m.test(robotsTxt)) err('robots.txt', 'nao pode bloquear tudo (o site da Splash e indexavel)');
if (!/Sitemap:\s*https:\/\/splashsistemas\.com\.br\/sitemap-index\.xml/.test(robotsTxt)) err('robots.txt', 'sem Sitemap');
const headers = JSON.stringify(vercel.headers ?? []);
const csp = (vercel.headers ?? []).find((h) => h.source === '/(.*)')?.headers.find((x) => x.key === 'Content-Security-Policy')?.value ?? '';
if (!csp) err('vercel.json', 'sem CSP em /(.*)');
if (!/script-src[^;]*https:\/\/static\.cloudflareinsights\.com/.test(csp) || !/connect-src[^;]*https:\/\/cloudflareinsights\.com/.test(csp)) err('vercel.json', 'CSP precisa liberar o beacon do Cloudflare Web Analytics');
if (/unsafe-inline|unsafe-eval/.test(csp)) err('vercel.json', "CSP de /(.*) nao pode ter 'unsafe-inline' nem 'unsafe-eval'");
if (/noindex/i.test(headers)) err('vercel.json', 'X-Robots-Tag noindex nao pode existir (o site e indexavel)');
for (const [de, status] of [['/contato/obrigado', '301'], ['/portfolio/bastos-e-ferreira', '302'], ['/portfolio/vila-horizonte', '302'], ['/portfolio/eclat-estetica', '302']]) {
  if (!(vercel.redirects ?? []).some((r) => r.source === de && r.statusCode === Number(status))) err('vercel.json', `falta redirect ${de} (${status})`);
}

console.log(`${files.length} paginas conferidas.`);
if (avisos.length) console.log('\nAVISOS:\n' + avisos.join('\n'));
if (erros.length) { console.error('\nERROS:\n' + erros.join('\n')); process.exit(1); }
console.log('\nValidador OK (SEO, JSON-LD, links, regras de conteudo e seguranca).');
