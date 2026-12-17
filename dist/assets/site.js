const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
if (toggle && nav) {
  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Menü öffnen');
    nav.classList.remove('is-open');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -5% 0px', threshold: .08 });
  document.querySelectorAll('[data-reveal]').forEach(el => {
    if (el.getBoundingClientRect().top > window.innerHeight * .9) {
      el.classList.add('reveal-ready');
      observer.observe(el);
    }
  });
  const plans = [...document.querySelectorAll('[data-plan-reveal]')];
  const hero = document.querySelector('.hero-home');
  if (plans.length || hero) {
    let scheduled = false;
    const clamp = value => Math.max(0, Math.min(1, value));
    const update = () => {
      scheduled = false;
      const vh = window.innerHeight;
      plans.forEach(section => {
        const rect = section.getBoundingClientRect();
        const progress = clamp((vh - rect.top) / (vh + rect.height * .8));
        section.style.setProperty('--plan-opacity', String(.035 + .115 * progress));
        section.style.setProperty('--plan-y', `${Math.round(30 - 60 * progress)}px`);
      });
      if (hero) {
        hero.style.setProperty('--hero-y', `${Math.round(Math.min(window.scrollY, hero.offsetHeight) * .14)}px`);
      }
    };
    const schedule = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', schedule, { passive:true });
    window.addEventListener('resize', schedule);
    schedule();
  }
}
