const toggle = document.getElementById('menu-toggle');
const menu = document.getElementById('mobile-menu');
const backdrop = document.getElementById('menu-backdrop');
const closeButton = document.getElementById('menu-close');

if (toggle && menu && backdrop && closeButton) {
  let closeTimer;
  let openFrame;

  const setMenu = (open) => {
    clearTimeout(closeTimer);
    cancelAnimationFrame(openFrame);

    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('overflow-hidden', open && window.innerWidth < 1100);

    if (open) {
      menu.hidden = false;
      menu.setAttribute('aria-hidden', 'false');
      openFrame = requestAnimationFrame(() => menu.classList.add('is-open'));
      closeButton.focus();
      return;
    }

    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    if (!menu.hidden) {
      toggle.focus();
    }
    closeTimer = setTimeout(() => {
      menu.hidden = true;
    }, 300);
  };

  toggle.addEventListener('click', () => setMenu(menu.hidden || !menu.classList.contains('is-open')));
  closeButton.addEventListener('click', () => setMenu(false));
  backdrop.addEventListener('click', () => setMenu(false));

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1100 && !menu.hidden) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) setMenu(false);
  });
}



const heroSlider = document.getElementById('hero-slider');

if (heroSlider) {
  const slides = Array.from(heroSlider.querySelectorAll('.hero-slide'));
  const dots = Array.from(heroSlider.querySelectorAll('.hero-dot'));
  let current = 0;
  let timer;

  const showSlide = (next) => {
    if (next === current) return;
    const prev = slides[current];
    slides[next].classList.remove('is-leaving');
    slides[next].classList.add('is-active');
    prev.classList.remove('is-active');
    prev.classList.add('is-leaving');
    window.setTimeout(() => prev.classList.remove('is-leaving'), 850);
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === next));
    current = next;
  };

  const autoPlay = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => showSlide((current + 1) % slides.length), 3200);
  };

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      showSlide(i);
      autoPlay();
    });
  });

  if (slides.length > 1) autoPlay();
}
