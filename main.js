/* ============================================================
   Venezuela Food Mendoza II — main.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- NAV SCROLL ---- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- MOBILE MENU ---- */
  const burger      = document.getElementById('burger');
  const mobileMenu  = document.getElementById('mobileMenu');
  let menuOpen = false;

  const toggleMenu = (force) => {
    menuOpen = typeof force === 'boolean' ? force : !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    burger.setAttribute('aria-expanded', String(menuOpen));
  };

  burger.addEventListener('click', () => toggleMenu());

  document.querySelectorAll('.mm-link').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  /* ---- MENU TABS ---- */
  const tabs   = document.querySelectorAll('.menu__tab');
  const panels = document.querySelectorAll('.menu__panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('menu__tab--active'));
      panels.forEach(p => p.classList.remove('menu__panel--active'));

      tab.classList.add('menu__tab--active');
      const activePanel = document.getElementById('tab-' + target);
      if (activePanel) {
        activePanel.classList.add('menu__panel--active');
        /* Animate dishes in */
        const dishes = activePanel.querySelectorAll('.dish');
        dishes.forEach((d, i) => {
          d.style.opacity = '0';
          d.style.transform = 'translateX(-10px)';
          setTimeout(() => {
            d.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            d.style.opacity = '1';
            d.style.transform = 'none';
          }, i * 60);
        });
      }
    });
  });

  /* ---- SCROLL REVEAL ---- */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));

  /* ---- ADD REVEAL CLASSES DYNAMICALLY ---- */
  const addReveal = (selector, delay = 0) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      if (delay) el.classList.add(`reveal-delay-${Math.min(i % 4, 3) + 1}`);
    });
  };

  addReveal('.concepto__title');
  addReveal('.concepto__body');
  addReveal('.concepto__stats');
  addReveal('.concepto__visual');
  addReveal('.stat', true);
  addReveal('.dish', true);
  addReveal('.review', true);
  addReveal('.experiencia__title');
  addReveal('.experiencia__body');
  addReveal('.experiencia__list');
  addReveal('.exp-mosaic');
  addReveal('.horarios-card');
  addReveal('.info-block');
  addReveal('.kw', true);

  /* Re-observe after adding classes */
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ---- SMOOTH ANCHOR SCROLL (offset for fixed nav) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = nav.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});