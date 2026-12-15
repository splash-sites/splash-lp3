// JS do site da Splash: pequeno, sem biblioteca, sem cookie nem storage. Tudo degrada bem sem JS
// (o HTML ja traz o conteudo final) e respeita prefers-reduced-motion.
// Itens: carrossel de avaliacoes, entrada dos elementos ao rolar (so se o navegador nao tiver
// CSS scroll-driven), numeros que contam, inclinacao dos cards e rolagem das capturas do portfolio no celular.

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const touchOnly = matchMedia('(hover: none)').matches;
const $$ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));

/* ---------- carrossel de avaliacoes ---------- */
const AUTO_MS = 6000;
function carousel(root: HTMLElement) {
  const slides = $$('[data-slide]', root);
  const dots = $$('[data-dot]', root);
  const track = root.querySelector<HTMLElement>('[data-track]');
  if (slides.length < 2 || !track) return;
  let i = 0;
  let timer = 0;
  let hover = false;
  let focus = false;
  let onScreen = true;
  let stopped = false; // botao de pausa (WCAG 2.2.2): vale tambem no celular, onde nao ha hover

  const go = (n: number) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => {
      s.dataset.active = String(k === i);
      s.setAttribute('aria-hidden', k === i ? 'false' : 'true');
    });
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
  };
  const paused = () => reduce || stopped || hover || focus || !onScreen || document.hidden;
  const schedule = () => {
    clearTimeout(timer);
    // Leitor de tela: avisa a troca so quando ela nao e automatica.
    track.setAttribute('aria-live', paused() ? 'polite' : 'off');
    if (paused()) return;
    timer = window.setTimeout(() => { go(i + 1); schedule(); }, AUTO_MS);
  };
  const user = (n: number) => { go(n); schedule(); };

  root.querySelector('[data-prev]')?.addEventListener('click', () => user(i - 1));
  root.querySelector('[data-next]')?.addEventListener('click', () => user(i + 1));
  dots.forEach((d, k) => d.addEventListener('click', () => user(k)));
  const pause = root.querySelector<HTMLButtonElement>('[data-pause]');
  if (reduce) pause?.remove(); // sem troca automatica, nada a pausar
  pause?.addEventListener('click', () => {
    stopped = !stopped;
    pause.dataset.stopped = String(stopped);
    pause.setAttribute('aria-label', stopped ? 'Retomar a troca automática' : 'Pausar a troca automática');
    schedule();
  });
  root.addEventListener('mouseenter', () => { hover = true; schedule(); });
  root.addEventListener('mouseleave', () => { hover = false; schedule(); });
  root.addEventListener('focusin', (e) => { if ((e.target as HTMLElement).matches(':focus-visible')) { focus = true; schedule(); } });
  root.addEventListener('focusout', (e) => { if (!root.contains((e as FocusEvent).relatedTarget as Node | null)) { focus = false; schedule(); } });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); user(i - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); user(i + 1); }
  });
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; schedule(); }, { threshold: 0.3 }).observe(root);
  root.classList.add('is-ready');
  schedule();
}
$$('[data-carousel]').forEach(carousel);

/* ---------- entrada ao rolar: alternativa sem CSS scroll-driven ---------- */
// Mesma lista de seletores do bloco "entrada ao rolar" do global.css.
const REVEAL = 'main :is(.eyebrow, .h2, .lead, .card, .plan, .step, .commit li, .cfm, .software, .cta-band, .case, .carousel, .faq, .note-box)';
if (!reduce && !CSS.supports('animation-timeline: view()')) {
  const els = $$(REVEAL).filter((el) => !el.closest('.hero'));
  const vh = innerHeight;
  els.forEach((el) => { if (el.getBoundingClientRect().top < vh) el.classList.add('in'); });
  document.documentElement.classList.add('io-reveal');
  const io = new IntersectionObserver((list) => list.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.15 });
  els.filter((el) => !el.classList.contains('in')).forEach((el) => io.observe(el));
}

/* ---------- numeros que contam ao entrar na tela ---------- */
if (!reduce) {
  const nums = $$('[data-count]');
  const fmt = (n: number, grouped: boolean) => (grouped ? n.toLocaleString('pt-BR') : String(n));
  const run = (el: HTMLElement) => {
    const final = el.dataset.final ?? el.textContent ?? '';
    const to = Number(el.dataset.count);
    const grouped = final.includes('.');
    const t0 = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 3))), grouped);
      if (p < 1) requestAnimationFrame(tick); else el.textContent = final;
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((list) => list.forEach((en) => { if (en.isIntersecting) { io.unobserve(en.target); run(en.target as HTMLElement); } }), { threshold: 0.6 });
  nums.forEach((el) => {
    el.dataset.final = el.textContent ?? '';
    if (el.getBoundingClientRect().top > innerHeight) el.textContent = '0'; // abaixo da dobra: ninguem ve o salto
    io.observe(el);
  });
}

/* ---------- cards que inclinam e brilham seguindo o mouse (so ponteiro fino) ---------- */
if (finePointer && !reduce) {
  $$('.tilt').forEach((el) => {
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${((0.5 - y) * 7).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${((x - 0.5) * 7).toFixed(2)}deg`);
        el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        el.classList.add('is-tilting');
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

/* ---------- portfolio no celular: a captura rola quando o card entra na tela ---------- */
if (touchOnly && !reduce) {
  const io = new IntersectionObserver((list) => list.forEach((en) => {
    const el = en.target as HTMLElement;
    if (en.intersectionRatio >= 0.6) el.classList.add('is-playing');
    else if (en.intersectionRatio < 0.15) el.classList.remove('is-playing');
  }), { threshold: [0, 0.15, 0.6] });
  $$('.case:has(.viewer), .shot').forEach((el) => io.observe(el));
}
