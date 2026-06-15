/* ═══════════════════════════════════════════════════════════
   PerfectFlow Citas — interacciones
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ─── Header con sombra ─── */
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ─── Menú móvil ─── */
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  const closeNav = () => { nav.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeNav));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNav(); });

  /* ─── Reveal on scroll ─── */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (entry.target.dataset.delay || '0') + 'ms';
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => {
      const sibs = Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal'));
      el.dataset.delay = String(Math.min(sibs.indexOf(el), 5) * 70);
      io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ─── Mini calendario (Junio 2026) ─── */
  const mc = document.getElementById('minical');
  if (mc) {
    const dows = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
    dows.forEach((d) => {
      const el = document.createElement('span');
      el.className = 'minical__d dow';
      el.textContent = d;
      mc.appendChild(el);
    });
    const today = 15;
    const withAppts = [15, 16, 18, 22, 25];
    for (let d = 1; d <= 30; d++) {
      const el = document.createElement('span');
      el.className = 'minical__d';
      if (d === today) el.classList.add('today');
      else if (withAppts.indexOf(d) > -1) el.classList.add('has');
      el.textContent = d;
      mc.appendChild(el);
    }
  }

  /* ─── Toggle de precios mensual/anual ─── */
  const switchEl = document.getElementById('priceSwitch');
  const opts = document.querySelectorAll('.price-toggle__opt');
  const amounts = document.querySelectorAll('.plan__amount');

  function animateNumber(el, from, to, suffix, prefix) {
    const dur = 600, start = performance.now();
    const sfx = suffix || '', pre = prefix || '';
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(from + (to - from) * eased) + sfx;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function setCycle(cycle) {
    const year = cycle === 'year';
    switchEl.classList.toggle('year', year);
    opts.forEach((o) => o.classList.toggle('is-active', o.dataset.cycle === cycle));
    amounts.forEach((a) => {
      const target = year ? a.dataset.year : a.dataset.month;
      if (target != null) animateNumber(a, parseInt(a.textContent, 10) || 0, parseInt(target, 10));
    });
  }
  if (switchEl) {
    switchEl.addEventListener('click', () => setCycle(switchEl.classList.contains('year') ? 'month' : 'year'));
    opts.forEach((o) => o.addEventListener('click', () => setCycle(o.dataset.cycle)));
  }

  /* ─── Contadores de stats (prefijo + sufijo) ─── */
  const stats = document.querySelectorAll('.stat__num');
  if ('IntersectionObserver' in window && stats.length) {
    const so = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          animateNumber(el, 0, parseInt(el.dataset.count, 10), el.dataset.suffix || '', el.dataset.prefix || '');
          so.unobserve(el);
        }
      });
    }, { threshold: 0.6 });
    stats.forEach((s) => so.observe(s));
  }
})();
