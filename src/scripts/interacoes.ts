// Interações leves do site, carregadas uma vez pelo BaseLayout.
// - .reveal: o bloco surge ao entrar na tela.
// - header[data-header]: ganha sombra depois que a página rola.
// Com prefers-reduced-motion, o CSS mostra tudo direto.

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-on');
      io.unobserve(en.target);
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Hero da home: o conteúdo some aos poucos ao rolar e o brilho segue o mouse.
const hero = document.querySelector<HTMLElement>('[data-hero]');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (hero && !reduce) {
  const content = hero.querySelector<HTMLElement>('[data-hero-content]');
  const cue = hero.querySelector<HTMLElement>('[data-hero-cue]');
  let ticking = false;
  const update = () => {
    ticking = false;
    const p = Math.min(window.scrollY / (hero.offsetHeight * 0.8), 1);
    if (content) {
      content.style.opacity = String(1 - p * 0.9);
      content.style.transform = `translateY(${p * -40}px) scale(${1 - p * 0.04})`;
    }
    if (cue) cue.style.opacity = String(Math.max(0, 1 - p * 4));
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();

  if (window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--gx', `${e.clientX - r.left}px`);
      hero.style.setProperty('--gy', `${e.clientY - r.top}px`);
    });
  }
}
