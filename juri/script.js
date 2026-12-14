/* Juri's marketing page: the bar that settles when the page scrolls, and sections that arrive as they are reached.
   Without this file the page reads the same; nothing is hidden behind it. */
(() => {
  'use strict';
  const nav = document.getElementById('nav');
  const stick = () => nav.classList.toggle('stuck', window.scrollY > 24);
  stick();
  window.addEventListener('scroll', stick, { passive: true });

  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach((x) => x.classList.add('in')); return; }
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach((x) => seen.observe(x));
})();
