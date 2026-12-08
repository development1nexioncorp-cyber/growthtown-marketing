/* ==========================================================================
   GrowthTown Marketing — Homepage interactions & motion
   Vanilla JS + GSAP (ScrollTrigger, SplitText, DrawSVG, MotionPath) + Lenis
   - Single IIFE, no globals except window.GTM (small API for Elementor)
   - Every animation is created inside gsap.matchMedia() so breakpoint changes
     and prefers-reduced-motion revert cleanly.
   - Works without GSAP/Lenis: content stays visible and all UI still functions.
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------
     CONFIG — fill these in to go live. Empty values are never shown as
     fake data: phone/email links fall back to the Growth Plan form.
     ------------------------------------------------------------------ */
  const GTM_CONFIG = {
    phoneDisplay: '',        // e.g. '(555) 555-0100'
    phoneE164: '',           // e.g. '+15555550100'
    email: '',               // e.g. 'hello@growthtownmarketing.com'
    formEndpoint: '',        // POST endpoint (JSON). Empty = preview mode.
    quoteAutoplayMs: 8000,
  };

  const root = document.getElementById('gtm-root');
  if (!root || root.dataset.gtmReady) return;
  root.dataset.gtmReady = '1';
  root.classList.add('gtm-js');

  /* ------------------------------------------------------------------ ENV */
  const $ = (s, c = root) => c.querySelector(s);
  const $$ = (s, c = root) => Array.from(c.querySelectorAll(s));
  const mq = (q) => window.matchMedia(q);
  const storedRM = (() => { try { return localStorage.getItem('gtm-reduce-motion') === '1'; } catch (e) { return false; } })();
  const env = {
    reduced: mq('(prefers-reduced-motion: reduce)').matches || storedRM,
    fine: mq('(hover: hover) and (pointer: fine)').matches,
    editor: !!(window.elementorFrontend && window.elementorFrontend.isEditMode && window.elementorFrontend.isEditMode()),
  };
  if (storedRM) root.classList.add('gtm-rm');

  const G = window.gsap;
  const hasGSAP = !!(G && window.ScrollTrigger);
  const plugins = { split: !!window.SplitText, draw: !!window.DrawSVGPlugin, path: !!window.MotionPathPlugin };
  if (hasGSAP) {
    G.registerPlugin(window.ScrollTrigger);
    if (plugins.split) G.registerPlugin(window.SplitText);
    if (plugins.draw) G.registerPlugin(window.DrawSVGPlugin);
    if (plugins.path) G.registerPlugin(window.MotionPathPlugin);
    G.defaults({ ease: 'power2.out', duration: 0.6 });
  }
  const motionOK = hasGSAP && !env.reduced;
  const ST = window.ScrollTrigger;
  const RM_QUERY = env.reduced ? 'all' : '(prefers-reduced-motion: reduce)';

  // draw helper: uses DrawSVG when present, otherwise fades
  const drawFrom = (targets, vars = {}) =>
    plugins.draw ? G.from(targets, { drawSVG: '0%', ...vars }) : G.from(targets, { opacity: 0, ...vars });
  const drawFromTo = (tl, targets, vars = {}, pos) =>
    plugins.draw ? tl.fromTo(targets, { drawSVG: '0%' }, { drawSVG: '100%', ...vars }, pos) : tl.fromTo(targets, { opacity: 0 }, { opacity: 1, ...vars }, pos);

  /* ---------------------------------------------------- CONFIG BINDING */
  function bindConfig() {
    const tel = GTM_CONFIG.phoneE164 ? `tel:${GTM_CONFIG.phoneE164}` : null;
    $$('[data-gtm-bind="phone"]').forEach((el) => { if (GTM_CONFIG.phoneDisplay) el.textContent = GTM_CONFIG.phoneDisplay; else el.classList.add('gtm-ph'); });
    $$('[data-gtm-bind="phone-link"]').forEach((a) => { if (tel) a.setAttribute('href', tel); });
    $$('[data-gtm-bind="email"]').forEach((el) => { if (GTM_CONFIG.email) el.textContent = GTM_CONFIG.email; else el.classList.add('gtm-ph'); });
    $$('[data-gtm-bind="email-link"]').forEach((a) => { if (GTM_CONFIG.email) a.setAttribute('href', `mailto:${GTM_CONFIG.email}`); });
    const y = $('[data-gtm-year]'); if (y) y.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------ SHARED STATE */
  const TRADES = ['plumbing', 'hvac', 'roofing', 'electrical', 'gc', 'remodel', 'landscaping', 'pest'];
  const state = { trade: 'plumbing', subs: [] };
  try { const t = sessionStorage.getItem('gtm-trade'); if (t && TRADES.includes(t)) state.trade = t; } catch (e) { /* storage blocked */ }
  function setTrade(id, source) {
    if (!TRADES.includes(id)) return;
    if (id === state.trade && source !== 'init') return;
    state.trade = id;
    root.dataset.gtmTrade = id;
    try { sessionStorage.setItem('gtm-trade', id); } catch (e) { /* ignore */ }
    state.subs.forEach((fn) => fn(id, source));
  }
  const onTrade = (fn) => state.subs.push(fn);

  /* --------------------------------------------------- SMOOTH SCROLL */
  let lenis = null;
  function initLenis() {
    if (!motionOK || !env.fine || env.editor || !window.Lenis || !mq('(min-width: 1024px)').matches) return;
    lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
    lenis.on('scroll', ST.update);
    G.ticker.add((t) => lenis.raf(t * 1000));
    G.ticker.lagSmoothing(0);
  }
  const headerOffset = () => ($('[data-gtm-header]')?.offsetHeight || 64) + 8;
  function scrollToEl(el, after) {
    if (!el) return;
    let fired = false;
    const done = () => { if (fired) return; fired = true; if (after) after(); };
    if (lenis) {
      // onComplete can be skipped if another scroll interrupts; the timer guarantees the follow-up runs once
      lenis.scrollTo(el, { offset: -headerOffset(), duration: 1.2, onComplete: done });
      setTimeout(done, 1400);
    } else {
      const y = el.getBoundingClientRect().top + window.scrollY - headerOffset();
      window.scrollTo({ top: y, behavior: env.reduced ? 'auto' : 'smooth' });
      setTimeout(done, env.reduced ? 0 : 700);
    }
  }
  function initAnchors() {
    root.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || !root.contains(a)) return;
      const id = a.getAttribute('href').slice(1);
      if (!id) return;
      const target = id === 'gtm-top' ? root : document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      // remember a trade picked from tiles / links
      const pick = a.dataset.gtmPickTrade || a.dataset.gtmTradeLink;
      if (pick) setTrade(pick, 'link');
      closeMenus();
      const isForm = id === 'growth-plan';
      // if a service row is targeted, open it
      const svc = target.closest && target.closest('[data-gtm-svc]');
      scrollToEl(target, () => {
        if (isForm) focusForm();
        if (svc && svc.classList.contains('gtm-svc')) openService(svc, true);
        else if (svc) { svc.classList.add('is-hot'); svc.focus({ preventScroll: true }); setTimeout(() => svc.classList.remove('is-hot'), 1600); }
      });
      if (history.replaceState && id !== 'gtm-top') history.replaceState(null, '', `#${id}`);
    });
  }

  /* ------------------------------------------------------------ HEADER */
  const header = $('[data-gtm-header]');
  let megaOpen = null;
  let menuOpen = false;
  function closeMenus() { if (megaOpen) toggleMega(megaOpen, false); if (menuOpen) toggleMenu(false); }

  function toggleMega(btn, open) {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    if (open && megaOpen && megaOpen !== btn) toggleMega(megaOpen, false);
    btn.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    megaOpen = open ? btn : (megaOpen === btn ? null : megaOpen);
    if (open && motionOK) G.fromTo(panel, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.35 });
    header.classList.toggle('is-mega', !!megaOpen);
  }

  const menu = $('[data-gtm-menu]');
  const burger = $('[data-gtm-burger]');
  function toggleMenu(open) {
    menuOpen = open;
    burger.setAttribute('aria-expanded', String(open));
    burger.querySelector('.gtm-sr-only').textContent = open ? 'Close menu' : 'Open menu';
    menu.hidden = !open;
    root.classList.toggle('gtm-menu-open', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (lenis) open ? lenis.stop() : lenis.start();
    if (open) {
      if (motionOK) {
        G.fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.55, ease: 'expo.out' });
        G.from($$('.gtm-menu__list a', menu), { yPercent: 60, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'expo.out', delay: 0.1 });
      }
      $('a', menu)?.focus();
    } else {
      burger.focus({ preventScroll: true });
    }
  }

  function initHeader() {
    if (!header) return;
    const navySections = $$('.gtm-theme-navy').filter((el) => !el.matches('.gtm-menu, .gtm-layer--called'));
    const progress = $('.gtm-progress');
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const h = header.offsetHeight;
      header.classList.toggle('is-condensed', y > 80);
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      if (!megaOpen && !menuOpen) {
        if (goingDown && y > 400) header.classList.add('is-hidden');
        else if (goingUp || y < 400) header.classList.remove('is-hidden');
        root.classList.toggle('gtm-header-hidden', header.classList.contains('is-hidden')); // sticky bars follow the header
      }
      lastY = y;
      // dark when a navy section sits under the header
      const probe = h / 2;
      const dark = navySections.some((s) => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom >= probe; });
      header.classList.toggle('is-dark', dark);
      if (progress) {
        const mid = window.innerHeight / 2;
        progress.classList.toggle('is-dark', navySections.some((s) => { const r = s.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid; }));
      }
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();

    // mega panels: click + hover intent + Esc + outside click
    let hoverTimer;
    $$('[data-gtm-mega]').forEach((btn) => {
      btn.addEventListener('click', () => toggleMega(btn, btn.getAttribute('aria-expanded') !== 'true'));
      if (env.fine) {
        btn.addEventListener('mouseenter', () => { clearTimeout(hoverTimer); hoverTimer = setTimeout(() => toggleMega(btn, true), 90); });
      }
    });
    if (env.fine) {
      header.addEventListener('mouseleave', () => { clearTimeout(hoverTimer); hoverTimer = setTimeout(() => megaOpen && toggleMega(megaOpen, false), 220); });
      header.addEventListener('mouseenter', () => clearTimeout(hoverTimer));
      $$('.gtm-nav__list a').forEach((a) => a.addEventListener('mouseenter', () => { clearTimeout(hoverTimer); if (megaOpen) toggleMega(megaOpen, false); }));
    }
    document.addEventListener('click', (e) => { if (megaOpen && !header.contains(e.target)) toggleMega(megaOpen, false); });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (megaOpen) { const b = megaOpen; toggleMega(b, false); b.focus(); }
      if (menuOpen) toggleMenu(false);
    });

    // burger
    burger?.addEventListener('click', () => toggleMenu(!menuOpen));
    menu?.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const f = $$('a, button', menu).concat([burger]);
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    });
    mq('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches && menuOpen) toggleMenu(false); });

    // scroll spy
    const spyLinks = $$('[data-gtm-spy]');
    if ('IntersectionObserver' in window && spyLinks.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          spyLinks.forEach((l) => l.classList.toggle('is-current', l.dataset.gtmSpy === en.target.id));
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      spyLinks.forEach((l) => { const s = document.getElementById(l.dataset.gtmSpy); if (s) io.observe(s); });
    }
  }

  /* ----------------------------------------------------------- MARQUEE */
  function initMarquees() {
    $$('.gtm-marquee').forEach((m) => {
      const track = $('[data-gtm-marquee]', m);
      const list = track && $('.gtm-marquee__list', track);
      if (!list) return;
      const clone = list.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
      m.classList.add('is-ready');
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([en]) => m.classList.toggle('is-paused', !en.isIntersecting)).observe(m);
      }
    });
  }

  /* -------------------------------------------------------------- HERO */
  const HERO_LABELS = {
    plumbing: [['Burst pipe', 'Call'], ['Water heater', 'Booked'], ['Drain cleaning', 'Quote sent'], ['Repipe', 'Booked'], ['Leak repair', 'Call']],
    hvac: [['AC not cooling', 'Call'], ['Furnace tune-up', 'Booked'], ['New system', 'Quote sent'], ['Heat pump', 'Booked'], ['No heat', 'Call']],
    roofing: [['Storm damage', 'Call'], ['Roof replacement', 'Booked'], ['Leak repair', 'Inspection'], ['Gutters', 'Quote sent'], ['Shingle repair', 'Booked']],
    electrical: [['Panel upgrade', 'Quote sent'], ['EV charger', 'Booked'], ['Power outage', 'Call'], ['Generator', 'Quote sent'], ['Rewiring', 'Booked']],
    gc: [['Home addition', 'Quote sent'], ['New build', 'Booked'], ['Garage build', 'Call'], ['Deck', 'Booked'], ['Renovation', 'Quote sent']],
    remodel: [['Kitchen remodel', 'Quote sent'], ['Bathroom', 'Booked'], ['Basement', 'Call'], ['Flooring', 'Booked'], ['Cabinets', 'Quote sent']],
    landscaping: [['Spring cleanup', 'Booked'], ['Patio', 'Quote sent'], ['Lawn care plan', 'Booked'], ['Retaining wall', 'Call'], ['Irrigation', 'Quote sent']],
    pest: [['Termites', 'Inspection'], ['Quarterly plan', 'Booked'], ['Rodents', 'Call'], ['Mosquito control', 'Booked'], ['Ants', 'Call']],
  };
  const STATUS_CYCLE = { Call: 'Booked', 'Quote sent': 'Booked', Inspection: 'Quote sent', Booked: 'Booked' };

  function initHero() {
    const hero = $('[data-gtm-module="hero"]');
    if (!hero) return;
    const chips = $$('[data-gtm-trade-chips] .gtm-chip', hero);
    const labelEls = $$('[data-gtm-labels] li', hero);
    // tween the inner chips: the <li> carries the CSS placement transform, which GSAP x/y would overwrite
    const chipEls = labelEls.map((li) => $('.gtm-jobchip', li) || li);

    const renderLabels = (trade, animate) => {
      const set = HERO_LABELS[trade] || HERO_LABELS.plumbing;
      const apply = () => labelEls.forEach((li, i) => {
        const b = $('b', li); const s = $('i', li);
        if (b) b.textContent = set[i][0];
        if (s) s.textContent = set[i][1];
      });
      if (animate && motionOK) {
        G.timeline()
          .to(chipEls, { y: 6, opacity: 0, duration: 0.2, stagger: 0.03, ease: 'power1.in' })
          .add(apply)
          .to(chipEls, { y: 0, opacity: 1, duration: 0.35, stagger: 0.05, ease: 'power2.out' });
      } else apply();
    };
    chips.forEach((c) => c.addEventListener('click', () => setTrade(c.dataset.trade, 'hero')));
    onTrade((t, src) => {
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.trade === t)));
      renderLabels(t, src === 'hero');
    });

    if (!motionOK) { root.classList.remove('gtm-js-pending'); return; }

    const mm = G.matchMedia();
    mm.add({ desk: '(min-width: 1024px)', mob: '(max-width: 1023px)' }, (ctx) => {
      const { desk } = ctx.conditions;
      const lines = $$('.gtm-hero__title .gtm-line__in', hero);
      const mark = $$('.gtm-hero__title .gtm-mark__path, .gtm-hero__title .gtm-mark__spray', hero);
      const sheet = $('[data-gtm-sheet]', hero);
      const streets = $$('.gtm-map__street', sheet);
      const water = $$('.gtm-map__river', sheet);
      const parcels = $$('.gtm-map__parcel, .gtm-map__tree', sheet);
      const bldgs = $$('.gtm-map__bldg, .gtm-map__shop', sheet);
      const loop = $$('.gtm-map__loop', sheet);
      const stakes = $$('.gtm-map__stake', sheet);
      const dots = $$('.gtm-map__dots circle', sheet);
      const items = $$('[data-gtm-hero-item]', hero);
      const picker = $('.gtm-trades-pick', hero);

      const tl = G.timeline({ defaults: { ease: 'power2.out' } });
      // y:0 clears the CSS pending offset (translateY(105%)) that GSAP would otherwise parse as px
      tl.fromTo(lines, { y: 0, yPercent: 105 }, { y: 0, yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.09 }, 0)
        .fromTo(items[0], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, 0.1)
        .fromTo(sheet, { opacity: 0, x: desk ? 28 : 0, y: desk ? 0 : 20, rotate: desk ? -6 : 0 }, { opacity: 1, x: 0, y: 0, rotate: desk ? -3 : 0, duration: 1, ease: 'power3.out' }, 0.15);
      drawFromTo(tl, streets, { duration: 1.1, stagger: 0.04, ease: 'power2.inOut' }, 0.3);
      drawFromTo(tl, water, { duration: 1.2, ease: 'power2.inOut' }, 0.35);
      tl.fromTo(parcels, { opacity: 0 }, { opacity: 1, duration: 0.8, stagger: { amount: 0.6, from: 'random' } }, 0.45)
        .fromTo(bldgs, { opacity: 0, scale: 0.6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.5, stagger: { amount: 0.5, from: 'center' } }, 0.7);
      drawFromTo(tl, mark, { duration: 0.75, ease: 'power2.out' }, 0.7);
      tl.set($('.gtm-hero__title .gtm-mark__svg', hero), { visibility: 'visible' }, 0.7)
        .fromTo(items.slice(1), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.07 }, 0.85)
        .fromTo(picker, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 }, 1.1);
      drawFromTo(tl, loop, { duration: 0.9, ease: 'power2.inOut' }, 1.15);
      tl.fromTo(stakes, { opacity: 0, y: -14, scale: 0.5, transformOrigin: '50% 50%' }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(2.2)', stagger: 0.1 }, 1.4)
        .fromTo(dots, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.35, stagger: 0.06, ease: 'back.out(2)' }, 1.6)
        .fromTo(labelEls, { opacity: 0, clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, clipPath: 'inset(0 0% 0 0)', duration: 0.4, stagger: 0.1, ease: 'power2.out' }, 1.55);
      root.classList.remove('gtm-js-pending');

      // ambient status cycle: max 4 cycles, only while visible
      let cycles = 0; let timer = null; let visible = true;
      const tick = () => {
        if (!visible || cycles >= 4 || document.hidden) return;
        cycles += 1;
        const li = labelEls[Math.floor(Math.random() * labelEls.length)];
        const s = $('i', li);
        if (!s) return;
        const next = STATUS_CYCLE[s.textContent] || 'Booked';
        if (next === s.textContent) return;
        G.timeline().to(s, { opacity: 0, duration: 0.18 }).add(() => { s.textContent = next; }).to(s, { opacity: 1, duration: 0.3 });
        G.fromTo($('.gtm-jobchip', li) || li, { scale: 1 }, { scale: 1.06, duration: 0.18, yoyo: true, repeat: 1, transformOrigin: '0% 50%' });
      };
      tl.add(() => { timer = setInterval(tick, 5000); });
      const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
      io.observe(hero);

      // pointer parallax (desktop, fine pointer)
      let onMove = null;
      if (desk && env.fine) {
        const xTo = G.quickTo(sheet, 'x', { duration: 0.8, ease: 'power3' });
        const yTo = G.quickTo(sheet, 'y', { duration: 0.8, ease: 'power3' });
        const marks = $('.gtm-map__marks', sheet);
        const mxTo = marks ? G.quickTo(marks, 'x', { duration: 0.9, ease: 'power3' }) : null;
        const myTo = marks ? G.quickTo(marks, 'y', { duration: 0.9, ease: 'power3' }) : null;
        onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          xTo(nx * -14); yTo(ny * -10);
          if (mxTo) { mxTo(nx * -8); myTo(ny * -6); }
        };
        tl.add(() => hero.addEventListener('pointermove', onMove, { passive: true }));
      }
      return () => { clearInterval(timer); io.disconnect(); if (onMove) hero.removeEventListener('pointermove', onMove); };
    });
  }

  /* ----------------------------------------------- GENERIC REVEALS */
  function initReveals() {
    if (!motionOK) return;
    const mm = G.matchMedia();
    mm.add('all', () => {
      // split headlines (masked lines)
      $$('[data-gtm-split]').forEach((el) => {
        if (plugins.split) {
          window.SplitText.create(el, {
            type: 'lines', mask: 'lines', autoSplit: true, linesClass: 'gtm-split-line',
            onSplit: (self) => G.from(self.lines, {
              yPercent: 105, duration: 0.9, ease: 'expo.out', stagger: 0.07,
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            }),
          });
        } else {
          G.from(el, { opacity: 0, y: 24, duration: 0.8, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
        }
      });
      // body / cards
      const rev = $$('[data-gtm-reveal]');
      G.set(rev, { opacity: 0, y: 24 });
      ST.batch(rev, { start: 'top 88%', once: true, onEnter: (b) => G.to(b, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, overwrite: true }) });
      // images: unroll like a plan sheet
      const imgs = $$('[data-gtm-img]');
      imgs.forEach((fig) => {
        const img = $('img', fig);
        G.timeline({ scrollTrigger: { trigger: fig, start: 'top 90%', once: true } })
          .fromTo(fig, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'expo.out' })
          .fromTo(img, { scale: 1.1 }, { scale: 1, duration: 1.4, ease: 'expo.out', clearProps: 'transform' }, 0);
      });
      // eyebrows
      ST.batch($$('.gtm-section .gtm-eyebrow, .gtm-process .gtm-eyebrow'), { start: 'top 90%', once: true, onEnter: (b) => G.from(b, { opacity: 0, x: -12, duration: 0.6, stagger: 0.05 }) });
    });
  }

  /* -------------------------------------------------- OPPORTUNITY */
  function initOpportunity() {
    const sec = $('[data-gtm-module="opportunity"]');
    if (!sec) return;
    const moments = $$('[data-gtm-moment]', sec);
    if (!motionOK) { moments.forEach((m) => m.classList.add('is-on')); return; }
    const mm = G.matchMedia();
    mm.add('all', () => {
      const list = $('[data-gtm-moments]', sec);
      const line = $('.gtm-moments__line', sec);
      if (plugins.draw) G.set(line, { drawSVG: '0%' });
      G.set(moments, { opacity: 0.25 });
      const tl = G.timeline({ scrollTrigger: { trigger: list, start: 'top 72%', end: 'bottom 55%', scrub: 0.5 } });
      if (plugins.draw) tl.to(line, { drawSVG: '100%', ease: 'none', duration: 3 }, 0);
      moments.forEach((m, i) => {
        tl.to(m, { opacity: 1, duration: 0.4, onStart: () => m.classList.add('is-on'), onReverseComplete: () => m.classList.remove('is-on') }, i * 1 + 0.15);
      });
      const under = $('.gtm-opportunity__close .gtm-mark__path', sec);
      if (under) drawFrom(under, { duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: under, start: 'top 85%', once: true }, delay: 0.3 });
    });
  }

  /* ----------------------------------------------------- SERVICES */
  const microBuilders = {
    local: (s) => G.timeline().from($$('.gtm-micro__ring', s), { scale: 0, opacity: 0, transformOrigin: '120px 75px', duration: 0.55, stagger: 0.22, ease: 'back.out(1.6)' }),
    gbp: (s) => { const tl = G.timeline(); drawFromTo(tl, $$('.gtm-micro__awning, .gtm-micro__line', s), { duration: 0.8, stagger: 0.1 }); return tl.from($$('.gtm-micro__chips g', s), { y: 10, opacity: 0, stagger: 0.12, duration: 0.4 }, '-=0.3'); },
    content: (s) => G.timeline().from($$('.gtm-micro__pages rect', s), { x: -10, opacity: 0, stagger: 0.1, duration: 0.4 }).from($$('[data-type]', s), { opacity: 0, x: -6, stagger: 0.18, duration: 0.3 }, '-=0.1'),
    ai: (s) => { const tl = G.timeline(); drawFromTo(tl, $('.gtm-micro__q', s), { duration: 0.6 }); tl.from($('.gtm-micro__ans', s), { opacity: 0, duration: 0.4 }); drawFromTo(tl, $('.gtm-micro__lime', s), { duration: 0.6 }); return tl; },
    web: (s) => { const w = $$('.gtm-micro__windows rect', s); w.forEach((r) => r.classList.remove('is-lit')); return G.timeline().add(() => {}).to(w, { duration: 0.01, stagger: { each: 0.12, onStart() { this.targets()[0].classList.add('is-lit'); } } }); },
    rep: (s) => G.timeline().from($$('.gtm-micro__stars > g', s), { y: -36, opacity: 0, duration: 0.5, stagger: 0.12, ease: 'bounce.out' }),
    ads: (s) => {
      const a1 = $('[data-ad="1"]', s); const a2 = $('[data-ad="2"]', s); const st = $('.gtm-micro__stamp', s);
      return G.timeline().set(a2, { opacity: 0 }).set(a1, { opacity: 1 })
        .from(st, { scale: 2.2, opacity: 0, duration: 0.35, ease: 'back.out(2)', transformOrigin: '50% 50%' })
        .to(a1, { opacity: 0, duration: 0.3 }, '+=1').to(a2, { opacity: 1, duration: 0.3 })
        .to(a2, { opacity: 0, duration: 0.3 }, '+=1.4').to(a1, { opacity: 1, duration: 0.3 });
    },
    cro: (s) => {
      const drops = $$('.gtm-micro__drops circle', s);
      const tl = G.timeline();
      drops.forEach((d, i) => {
        const p = $(`#gtm-cro-${i + 1}`, s);
        if (plugins.path && p) tl.fromTo(d, { opacity: 1 }, { motionPath: { path: p, align: p, alignOrigin: [0.5, 0.5] }, duration: 1, ease: 'power1.in', onComplete: () => G.set(d, { opacity: 0 }) }, i * 0.18);
      });
      return tl.fromTo($('.gtm-micro__outlet', s), { scale: 1 }, { scale: 1.12, yoyo: true, repeat: 1, duration: 0.2, transformOrigin: '50% 50%' }, '-=0.2');
    },
  };
  const microCache = new WeakMap();
  function playMicro(svg) {
    if (!svg || !motionOK) return;
    const key = svg.dataset.gtmMicro;
    let tl = microCache.get(svg);
    if (!tl && microBuilders[key]) { tl = microBuilders[key](svg); microCache.set(svg, tl); }
    else if (tl) tl.restart();
  }

  let openService = () => {};
  function initServices() {
    const sec = $('[data-gtm-module="services"]');
    if (!sec) return;
    const diagram = $('[data-gtm-diagram]', sec);
    // diagram highlight = union of three sources: the open row, the hovered/focused card, the card in view
    const src = { open: null, hover: null, scroll: null };
    let lit = new Set();
    const render = () => {
      if (!diagram) return;
      const next = new Set(Object.values(src).filter(Boolean));
      $$('[data-node]', diagram).forEach((el) => el.classList.toggle('is-hot', next.has(el.dataset.node)));
      next.forEach((n) => {
        if (lit.has(n)) return;
        const line = $(`.gtm-dl[data-node="${n}"]`, diagram);
        if (line && motionOK && plugins.draw) G.fromTo(line, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.5, ease: 'power2.out' });
      });
      lit = next;
    };
    const hot = (n, on, key = 'hover') => {
      if (on) src[key] = n; else if (src[key] === n) src[key] = null;
      render();
    };

    // accordion
    const rows = $$('.gtm-svc', sec);
    openService = (row, scrollOpen) => {
      const btn = $('.gtm-svc__toggle', row);
      const willOpen = scrollOpen ? true : btn.getAttribute('aria-expanded') !== 'true';
      rows.forEach((r) => {
        if (r !== row && r.classList.contains('is-open')) {
          r.classList.remove('is-open'); $('.gtm-svc__toggle', r).setAttribute('aria-expanded', 'false'); hot(r.dataset.gtmSvc, false, 'open');
        }
      });
      row.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
      hot(row.dataset.gtmSvc, willOpen, 'open');
      if (willOpen) setTimeout(() => playMicro($('.gtm-micro', row)), 180);
      if (scrollOpen) btn.focus({ preventScroll: true });
      if (ST) setTimeout(() => ST.refresh(), 480);
    };
    rows.forEach((row) => {
      $('.gtm-svc__toggle', row).addEventListener('click', () => openService(row));
      row.addEventListener('mouseenter', () => hot(row.dataset.gtmSvc, true));
      row.addEventListener('mouseleave', () => hot(row.dataset.gtmSvc, false));
    });
    // open first row by default so the section never looks empty
    if (rows[0]) { rows[0].classList.add('is-open'); $('.gtm-svc__toggle', rows[0]).setAttribute('aria-expanded', 'true'); hot(rows[0].dataset.gtmSvc, true, 'open'); }

    // the card crossing the middle of the viewport lights its diagram node
    if ('IntersectionObserver' in window) {
      const cardIO = new IntersectionObserver((entries) => {
        entries.forEach((en) => hot(en.target.dataset.gtmSvc, en.isIntersecting, 'scroll'));
      }, { rootMargin: '-45% 0px -45% 0px' });
      $$('.gtm-chosen__card, .gtm-called__item', sec).forEach((c) => cardIO.observe(c));
    }

    // chosen / called: hover highlights + micro on enter / hover
    $$('.gtm-chosen__card, .gtm-called__item', sec).forEach((card) => {
      const n = card.dataset.gtmSvc;
      const svg = $('.gtm-micro', card);
      card.addEventListener('mouseenter', () => { hot(n, true); playMicro(svg); });
      card.addEventListener('mouseleave', () => hot(n, false));
      card.addEventListener('focusin', () => hot(n, true));
      card.addEventListener('focusout', () => hot(n, false));
      if (motionOK) ST.create({ trigger: card, start: 'top 75%', once: true, onEnter: () => playMicro(svg) });
    });

    // layer tabs: active state follows scroll
    const tabs = $$('[data-gtm-layer-nav] [data-layer]', sec);
    const blocks = $$('[data-layer-block]', sec);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) tabs.forEach((t) => t.classList.toggle('is-active', t.dataset.layer === en.target.dataset.layerBlock)); });
      }, { rootMargin: '-40% 0px -55% 0px' });
      blocks.forEach((b) => io.observe(b));
    }
    tabs[0]?.classList.add('is-active');

    // diagram entrance
    if (motionOK && diagram) {
      const mm = G.matchMedia();
      mm.add('(min-width: 1280px)', () => {
        const tl = G.timeline({ scrollTrigger: { trigger: diagram, start: 'top 75%', once: true } });
        tl.from($('.gtm-diagram__shop', diagram), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' });
        drawFromTo(tl, $$('.gtm-diagram__lines .gtm-dl', diagram), { duration: 0.9, stagger: 0.07, ease: 'power2.inOut' }, 0.2);
        tl.from($$('.gtm-diagram__nodes g', diagram), { scale: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.06, ease: 'back.out(2)' }, 0.6);
      });
    }
  }

  /* ---------------------------------------------------- INDUSTRIES */
  function initIndustries() {
    const sec = $('[data-gtm-module="industries"]');
    if (!sec) return;
    const tiles = $$('.gtm-tile', sec);
    const order = tiles.map((t) => t.dataset.trade);
    const applyLead = (lead) => {
      // the chosen trade takes slot 1 (the tall tile); the former slot-1 trade takes its place
      const slots = {};
      order.forEach((id, i) => { slots[id] = i + 1; });
      const leadSlot = slots[lead];
      if (leadSlot && leadSlot !== 1) { slots[order[0]] = leadSlot; slots[lead] = 1; }
      tiles.forEach((t) => {
        t.dataset.slot = String(slots[t.dataset.trade]);
        t.style.order = String(slots[t.dataset.trade]);
        t.classList.toggle('is-lead', t.dataset.trade === lead);
      });
      // scroll-snap would otherwise re-snap to the previously snapped tile after the reorder
      const rail = $('[data-gtm-mosaic]', sec);
      if (rail && rail.scrollWidth > rail.clientWidth) requestAnimationFrame(() => { rail.scrollLeft = 0; });
    };
    applyLead(state.trade);
    onTrade((t) => applyLead(t));

    // mobile jump chips → scroll the rail
    const rail = $('[data-gtm-mosaic]', sec);
    $$('[data-gtm-jump]', sec).forEach((chip) => chip.addEventListener('click', () => {
      const tile = $(`.gtm-tile[data-trade="${chip.dataset.gtmJump}"]`, sec);
      if (tile && rail) rail.scrollTo({ left: tile.offsetLeft - rail.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft), behavior: env.reduced ? 'auto' : 'smooth' });
    }));
  }

  /* ------------------------------------------------------ RESULTS */
  function initResults() {
    const cases = $$('[data-gtm-case]');
    const fmt = new Intl.NumberFormat('en-US');
    cases.forEach((c) => {
      const stats = $('.gtm-case__stats', c);
      const before = stats.dataset.gtmBefore;
      const after = stats.dataset.gtmAfter;
      const hasData = before !== '' && after !== '' && !isNaN(+before) && !isNaN(+after);
      const bEl = $('[data-gtm-val="before"]', c);
      const aEl = $('[data-gtm-val="after"]', c);
      const prefix = stats.dataset.gtmFormat === 'currency' ? '$' : '';
      if (!hasData) c.classList.add('is-pending');
      else {
        bEl.textContent = prefix + fmt.format(+before);
        aEl.textContent = prefix + fmt.format(+after);
        if (motionOK) {
          const o = { v: +before };
          const circle = $('.gtm-case__circle path', c);
          G.timeline({ scrollTrigger: { trigger: c, start: 'top 75%', once: true } })
            .to(o, { v: +after, duration: 1.4, ease: 'power2.out', onUpdate: () => { aEl.textContent = prefix + fmt.format(Math.round(o.v)); } });
          if (circle) drawFrom(circle, { duration: 0.6, delay: 1.4, scrollTrigger: { trigger: c, start: 'top 75%', once: true } });
        }
      }
      $$('[data-gtm-seg]', c).forEach((b) => b.addEventListener('click', () => {
        const mode = b.dataset.gtmSeg;
        $$('[data-gtm-seg]', c).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        c.classList.toggle('is-before', mode === 'before');
        if (motionOK) G.fromTo(mode === 'before' ? bEl : aEl, { y: 8, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.45 });
      }));
    });
    if (motionOK && cases.length) {
      G.matchMedia().add('all', () => {
        ST.batch(cases, { start: 'top 85%', once: true, onEnter: (b) => G.from(b, { opacity: 0, y: 30, duration: 0.8, stagger: 0.12 }) });
      });
    }
  }

  /* ---------------------------------------------------------- WHY */
  function initWhy() {
    const sec = $('[data-gtm-module="why"]');
    if (!sec || !motionOK) return;
    G.matchMedia().add({ desk: '(min-width: 768px)', mob: '(max-width: 767px)' }, (ctx) => {
      const inset = ctx.conditions.desk ? 'inset(0% 4% 0% 4%)' : 'inset(0% 2% 0% 2%)';
      G.fromTo(sec, { clipPath: inset }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 35%', scrub: 0.4 } });
      const items = $$('[data-gtm-commit]', sec);
      const tl = G.timeline({ scrollTrigger: { trigger: $('.gtm-commit', sec), start: 'top 80%', once: true } });
      tl.from(items, { opacity: 0, y: 26, duration: 0.7, stagger: 0.12 });
      const stakes = $$('.gtm-commit__stake path', sec);
      drawFromTo(tl, stakes, { duration: 0.45, stagger: 0.12 }, 0.3);
      tl.from($$('.gtm-commit__n', sec), { opacity: 0, filter: ctx.conditions.desk ? 'blur(6px)' : 'none', duration: 0.5, stagger: 0.12 }, 0.2);
    });
  }

  /* ------------------------------------------------------ PROCESS */
  function initProcess() {
    const sec = $('[data-gtm-module="process"]');
    if (!sec) return;
    const pmap = $('[data-gtm-pmap]', sec);
    const steps = $$('.gtm-step', sec);
    const btns = $$('[data-gtm-step-btn]', sec);
    const sheetState = $('[data-gtm-sheet-state]', sec);
    const counter = $('[data-gtm-counter]', sec);
    const NAMES = ['Survey', 'Stake', 'Build', 'Open for business'];
    const CALLS_MAX = 24; // illustrative counter (labelled as such in the UI)
    let active = -1;
    const setActive = (i) => {
      if (i === active) return;
      active = i;
      steps.forEach((s, k) => { s.classList.toggle('is-active', k === i); s.classList.toggle('is-done', k < i); });
      btns.forEach((b, k) => { if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      if (sheetState) sheetState.textContent = NAMES[i] || NAMES[0];
    };
    setActive(0);
    if (!motionOK || !pmap) {
      // static: final state; all chapters readable
      if (counter) counter.closest('[data-gtm-counter-wrap]').hidden = true;
      btns.forEach((b, i) => b.addEventListener('click', () => setActive(i)));
      return;
    }

    const layers = (el) => ({
      streets: $$('.gtm-map__street, .gtm-map__river', el),
      parcels: $$('.gtm-map__parcel, .gtm-map__tree', el),
      bldgs: $$('.gtm-map__bldg', el),
      shop: $$('.gtm-map__shop, .gtm-pmap__shoplabel', el),
      survey: $('.gtm-pmap__survey', el),
      comp: $$('.gtm-pmap__competitors circle', el),
      dims: $$('.gtm-pmap__dims path', el),
      stakes: $$('.gtm-pmap__stakes .gtm-map__stake', el),
      labels: $$('.gtm-pmap__labels g', el),
      extrude: $$('.gtm-pmap__extrude path', el),
      roofs: $$('.gtm-pmap__roof', el),
      util: $$('.gtm-pmap__utility path', el),
      svc: $$('.gtm-pmap__svc .gtm-pmap__tag', el),
      calls: $$('.gtm-pmap__calls circle', el),
      routes: $$('.gtm-pmap__routes path', el),
      final: $('.gtm-pmap__final', el),
    });

    // build segments into a timeline (shared by pinned + per-chapter minis)
    const seg = {
      base: (tl, L, at = 0) => {
        drawFromTo(tl, L.streets, { duration: 0.5, stagger: 0.02, ease: 'power1.inOut' }, at);
        tl.fromTo(L.parcels, { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: { amount: 0.25, from: 'random' } }, at + 0.1)
          .fromTo(L.bldgs, { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: { amount: 0.2, from: 'random' } }, at + 0.25)
          .fromTo(L.shop, { opacity: 0 }, { opacity: 1, duration: 0.2 }, at + 0.35);
      },
      0: (tl, L, at = 0) => {
        if (L.survey) drawFromTo(tl, L.survey, { duration: 0.5, ease: 'power2.inOut' }, at + 0.1);
        tl.fromTo(L.comp, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.2, stagger: 0.04, ease: 'back.out(2)' }, at + 0.45);
      },
      1: (tl, L, at = 1) => {
        tl.fromTo(L.stakes, { opacity: 0, scale: 0.3, y: -20, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, y: 0, duration: 0.25, stagger: 0.06, ease: 'back.out(2.4)' }, at);
        drawFromTo(tl, L.dims, { duration: 0.35, stagger: 0.04 }, at + 0.25);
        tl.fromTo(L.labels, { opacity: 0, clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, clipPath: 'inset(0 0% 0 0)', duration: 0.25, stagger: 0.06 }, at + 0.4);
      },
      2: (tl, L, at = 2) => {
        tl.to(L.labels, { opacity: 0.25, duration: 0.2 }, at)
          .fromTo(L.extrude, { opacity: 0, scale: 0.4, transformOrigin: '0% 100%' }, { opacity: 1, scale: 1, duration: 0.3, stagger: { amount: 0.25 } }, at)
          .fromTo(L.roofs, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, stagger: { amount: 0.25 } }, at + 0.05);
        drawFromTo(tl, L.util, { duration: 0.4, stagger: 0.06, ease: 'power1.inOut' }, at + 0.35);
        tl.fromTo(L.svc, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.2, stagger: 0.06, ease: 'back.out(2)' }, at + 0.6);
      },
      3: (tl, L, at = 3, onCount) => {
        L.calls.forEach((c, i) => {
          const r = L.routes[i];
          if (!r) return;
          if (plugins.path) tl.fromTo(c, { opacity: 1 }, { motionPath: { path: r, align: r, alignOrigin: [0.5, 0.5], start: 0, end: 1 }, duration: 0.55, ease: 'power1.inOut', immediateRender: false }, at + i * 0.06);
          tl.to(c, { opacity: 0, duration: 0.05 }, at + i * 0.06 + 0.55);
        });
        if (L.final) drawFromTo(tl, L.final, { duration: 0.35 }, at + 0.55);
        if (onCount) { const o = { n: 0 }; tl.to(o, { n: CALLS_MAX, duration: 0.8, ease: 'none', onUpdate: () => onCount(Math.round(o.n)) }, at + 0.1); }
      },
    };

    const mm = G.matchMedia();

    // desktop pinned scrub
    mm.add(`(min-width: 1024px) and (hover: hover) and (pointer: fine)`, () => {
      if (env.editor) return undefined;
      sec.classList.add('is-pinned');
      const L = layers(pmap);
      G.set([L.calls], { opacity: 0 });
      const intro = G.timeline({ paused: true, defaults: { ease: 'power2.out' } });
      seg.base(intro, L, 0);
      const introST = ST.create({ trigger: sec, start: 'top 70%', once: true, onEnter: () => intro.timeScale(1.4).play() });
      const tl = G.timeline({ defaults: { ease: 'power2.out' } });
      tl.addLabel('s0', 0); seg[0](tl, L, 0);
      tl.addLabel('s1', 1); seg[1](tl, L, 1);
      tl.addLabel('s2', 2); seg[2](tl, L, 2);
      tl.addLabel('s3', 3); seg[3](tl, L, 3, (n) => { if (counter) counter.textContent = String(n); });
      tl.to({}, { duration: 0.6 }, 3.9); // hold
      const total = tl.duration();
      const st = ST.create({
        trigger: sec,
        pin: $('[data-gtm-process-pin]', sec),
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * 3.4)}`,
        scrub: 0.6,
        animation: tl,
        anticipatePin: 1,
        snap: { snapTo: [0, 1 / total, 2 / total, 3 / total, 4.5 / total].map((v) => Math.min(v + 0.995 / total, 1)), duration: { min: 0.2, max: 0.6 }, ease: 'power1.inOut', delay: 0.12, directional: false, inertia: false },
        onUpdate: (self) => setActive(Math.min(3, Math.floor(self.progress * total))),
      });
      const onBtn = (e) => {
        const i = +e.currentTarget.dataset.gtmStepBtn;
        const y = st.start + (st.end - st.start) * Math.min((i + 0.995) / total, 1);
        if (lenis) lenis.scrollTo(y, { duration: 1.1 }); else window.scrollTo({ top: y, behavior: 'smooth' });
      };
      btns.forEach((b) => b.addEventListener('click', onBtn));
      return () => { sec.classList.remove('is-pinned'); introST.kill(); intro.progress(1).kill(); btns.forEach((b) => b.removeEventListener('click', onBtn)); };
    });

    // mobile / tablet / touch: "street walk" — a mini plan per chapter
    mm.add(`(max-width: 1023px), (hover: none), (pointer: coarse)`, () => {
      sec.classList.add('is-walk');
      const minis = [];
      steps.forEach((step, i) => {
        const wrap = document.createElement('div');
        wrap.className = 'gtm-step__mini';
        wrap.setAttribute('aria-hidden', 'true');
        const clone = pmap.cloneNode(true);
        clone.removeAttribute('role'); clone.removeAttribute('aria-labelledby');
        $$('[id]', clone).forEach((n) => n.removeAttribute('id'));
        $$('title, desc', clone).forEach((n) => n.remove());
        // hide layers that belong to later chapters
        ['survey', 'stake', 'build', 'open'].forEach((name, k) => { const g = $(`[data-layer="${name}"]`, clone); if (g && k > i) g.style.display = 'none'; });
        wrap.appendChild(clone);
        const body = $('.gtm-step__body', step);
        body.insertBefore(wrap, body.firstChild);
        minis.push(wrap);
        const L = layers(clone);
        G.set(L.calls, { opacity: 0 });
        const tl = G.timeline({ paused: true, defaults: { ease: 'power2.out' } });
        if (i === 0) { seg.base(tl, L, 0); seg[0](tl, L, 0.45); } else seg[i](tl, L, 0);
        ST.create({ trigger: wrap, start: 'top 78%', once: true, onEnter: () => { tl.timeScale(1.6).play(); setActive(i); } });
        ST.create({ trigger: step, start: 'top 55%', end: 'bottom 45%', onToggle: (self) => { if (self.isActive) setActive(i); } });
      });
      btns.forEach((b, i) => b.addEventListener('click', () => setActive(i)));
      return () => { sec.classList.remove('is-walk'); minis.forEach((m) => m.remove()); };
    });
  }

  /* ------------------------------------------------- TESTIMONIALS */
  function initTestimonials() {
    const wrap = $('[data-gtm-quotes]');
    if (!wrap) return;
    const tabs = $$('[data-gtm-qtab]', wrap);
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
    let idx = 0; let timer = null; let paused = false; let inView = false;
    const show = (i, focusTab) => {
      i = (i + tabs.length) % tabs.length;
      if (i === idx) return;
      const out = panels[idx]; const inn = panels[i];
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
      if (focusTab) tabs[i].focus();
      idx = i;
      if (motionOK) {
        G.timeline()
          .to(out, { opacity: 0, y: -10, duration: 0.25, ease: 'power1.in' })
          .add(() => { out.hidden = true; out.classList.remove('is-active'); inn.hidden = false; inn.classList.add('is-active'); })
          .fromTo(inn, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, ease: 'expo.out' });
      } else { out.hidden = true; inn.hidden = false; }
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { show(i); restart(); });
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1, true); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1, true); }
      });
    });
    $('[data-gtm-qprev]', wrap)?.addEventListener('click', () => { show(idx - 1); restart(); });
    $('[data-gtm-qnext]', wrap)?.addEventListener('click', () => { show(idx + 1); restart(); });
    const restart = () => {
      clearInterval(timer);
      if (env.reduced || !GTM_CONFIG.quoteAutoplayMs) return;
      timer = setInterval(() => { if (!paused && inView && !document.hidden) show(idx + 1); }, GTM_CONFIG.quoteAutoplayMs);
    };
    wrap.addEventListener('mouseenter', () => { paused = true; });
    wrap.addEventListener('mouseleave', () => { paused = false; });
    wrap.addEventListener('focusin', () => { paused = true; });
    wrap.addEventListener('focusout', () => { paused = false; });
    if ('IntersectionObserver' in window) new IntersectionObserver(([en]) => { inView = en.isIntersecting; }).observe(wrap);
    restart();
  }

  /* --------------------------------------------------------- FORM */
  let focusForm = () => {};
  function initForm() {
    const form = $('[data-gtm-form]');
    if (!form) return;
    const steps = $$('[data-gtm-fstep]', form);
    const stakes = $$('.gtm-form__stakes li', form);
    const countEl = $('[data-gtm-stepcount]', form);
    const live = $('[data-gtm-form-live]', form);
    const next = $('[data-gtm-next]', form);
    const back = $('[data-gtm-back]', form);
    const submit = $('[data-gtm-submit]', form);
    const success = $('[data-gtm-success]', form);
    const nav = $('[data-gtm-fnav]', form);
    const other = $('[data-gtm-other]', form);
    const QUESTIONS = ['What’s your trade?', 'Where do you work?', 'What do you want more of?', 'Where should we send your plan?'];
    let cur = 0;
    const shownAt = Date.now();
    const STORE = 'gtm-form';

    // restore
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) || '{}');
      Object.entries(saved).forEach(([k, v]) => {
        $$(`[name="${k}"]`, form).forEach((el) => {
          if (el.type === 'radio' || el.type === 'checkbox') el.checked = Array.isArray(v) ? v.includes(el.value) : el.value === v;
          else el.value = v;
        });
      });
    } catch (e) { /* ignore */ }
    const save = () => {
      const data = {};
      new FormData(form).forEach((v, k) => { if (k === 'company_2') return; if (data[k]) data[k] = [].concat(data[k], v); else data[k] = k === 'goals' ? [v] : v; });
      try { sessionStorage.setItem(STORE, JSON.stringify(data)); } catch (e) { /* ignore */ }
    };
    form.addEventListener('change', (e) => {
      save();
      if (e.target.name === 'trade') {
        other.hidden = e.target.value !== 'other';
        if (TRADES.includes(e.target.value)) setTrade(e.target.value, 'form');
      }
    });
    form.addEventListener('input', save);

    // trade sync from the rest of the page
    const syncTrade = (t) => { const r = $(`input[name="trade"][value="${t}"]`, form); if (r && !$('input[name="trade"]:checked', form)) r.checked = true; else if (r && cur === 0) r.checked = true; };
    onTrade((t, src) => { if (src !== 'form') syncTrade(t); });
    syncTrade(state.trade);
    other.hidden = $('input[name="trade"]:checked', form)?.value !== 'other';

    const setErr = (msg) => { const e = $('[data-gtm-err]', steps[cur]); if (e) e.textContent = msg || ''; };
    const validate = () => {
      setErr('');
      const s = steps[cur];
      if (cur === 0) {
        const r = $('input[name="trade"]:checked', form);
        if (!r) { setErr('Please choose your trade.'); return false; }
        if (r.value === 'other' && !$('#gtm-f-other', form).value.trim()) { setErr('Please tell us your trade.'); $('#gtm-f-other', form).focus(); return false; }
      }
      if (cur === 1) {
        const a = $('#gtm-f-area', form);
        const ok = a.value.trim().length >= 2;
        a.setAttribute('aria-invalid', String(!ok));
        if (!ok) { setErr('Please enter your city or ZIP code.'); a.focus(); return false; }
      }
      if (cur === 2 && !$('input[name="goals"]:checked', form)) { setErr('Choose at least one option.'); return false; }
      if (cur === 3) {
        const fields = $$('.gtm-input[required]', s);
        const bad = [];
        fields.forEach((f) => {
          const v = f.value.trim();
          let ok = f.checkValidity() && v.length > 0;
          if (f.type === 'tel') ok = v.replace(/\D/g, '').length >= 10;
          f.setAttribute('aria-invalid', String(!ok));
          if (!ok) bad.push(f);
        });
        const site = $('#gtm-f-site', form);
        if (site.value.trim() && !/^https?:\/\//i.test(site.value.trim())) site.value = `https://${site.value.trim()}`;
        if (bad.length) {
          const names = bad.map((f) => $(`label[for="${f.id}"]`, form)?.textContent.replace('*', '').trim()).filter(Boolean);
          const hasPhone = bad.some((f) => f.type === 'tel');
          setErr(`Please check: ${names.join(', ')}.${hasPhone ? ' Phone needs a full 10-digit number.' : ''}`);
          bad[0].focus(); return false;
        }
      }
      return true;
    };

    const go = (to) => {
      const from = cur;
      if (to === from) return;
      const dir = to > from ? 1 : -1;
      const a = steps[from]; const b = steps[to];
      cur = to;
      stakes.forEach((s, i) => s.classList.toggle('is-on', i <= to));
      countEl.textContent = `Step ${to + 1} of ${steps.length}`;
      live.textContent = `Step ${to + 1} of ${steps.length}: ${QUESTIONS[to]}`;
      back.hidden = to === 0;
      next.hidden = to === steps.length - 1;
      submit.hidden = to !== steps.length - 1;
      const finish = () => { a.hidden = true; a.classList.remove('is-active'); b.hidden = false; b.classList.add('is-active'); const f = $('input:not([type=hidden]):not([tabindex="-1"])', b); if (f && to > 0) f.focus({ preventScroll: true }); };
      if (motionOK) {
        G.timeline()
          .to(a, { opacity: 0, x: -24 * dir, duration: 0.2, ease: 'power1.in' })
          .add(finish)
          .fromTo(b, { opacity: 0, x: 24 * dir }, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' });
      } else finish();
    };
    next.addEventListener('click', () => { if (validate()) go(cur + 1); });
    back.addEventListener('click', () => go(cur - 1));
    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT' && cur < steps.length - 1) { e.preventDefault(); if (validate()) go(cur + 1); }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validate()) return;
      if ($('#gtm-f-company2', form).value) return; // honeypot
      if (Date.now() - shownAt < 3000) { setErr('Please take a moment to review your details.'); return; }
      const data = {};
      new FormData(form).forEach((v, k) => { if (k === 'company_2') return; data[k] = data[k] ? [].concat(data[k], v) : v; });
      const params = new URLSearchParams(window.location.search);
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'].forEach((k) => { if (params.get(k)) data[k] = params.get(k); });
      data.page = window.location.href.split('#')[0];
      data.submitted_at = new Date().toISOString();

      const endpoint = form.dataset.gtmEndpoint || GTM_CONFIG.formEndpoint;
      const label = $('.gtm-btn__label', submit);
      submit.disabled = true; submit.classList.add('is-loading'); label.textContent = 'Sending…';
      try {
        if (endpoint) {
          const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
        } else {
          // preview mode: nothing is sent anywhere
          await new Promise((r) => setTimeout(r, 600));
          $('[data-gtm-demo]', form).hidden = false;
          console.info('[GrowthTown] Form preview mode — payload that would be sent:', data);
        }
        try { sessionStorage.removeItem(STORE); } catch (err) { /* ignore */ }
        showSuccess(data.area);
      } catch (err) {
        setErr('Something went wrong sending your details. Please try again or call us.');
        console.error('[GrowthTown] Form submit failed', err);
      } finally {
        submit.disabled = false; submit.classList.remove('is-loading'); label.textContent = 'Send My Growth Plan';
      }
    });

    const showSuccess = (area) => {
      steps.forEach((s) => { s.hidden = true; });
      nav.hidden = true;
      $('.gtm-form__progress', form).hidden = true;
      success.hidden = false;
      success.focus();
      const pin = $('[data-gtm-cta-pin]');
      if (pin && area) pin.textContent = String(area).slice(0, 28);
      if (motionOK) {
        const p = $$('.gtm-form__successmark path', success);
        const tl = G.timeline();
        drawFromTo(tl, p, { duration: 0.6, stagger: 0.25 });
        tl.from($$('h3, p', success), { opacity: 0, y: 10, stagger: 0.08, duration: 0.4 }, 0.3);
        const target = $('[data-gtm-cta-target]');
        if (target) drawFromTo(tl, target, { duration: 0.9 }, 0.2);
        if (pin) tl.fromTo(pin, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)' }, 0.8);
      }
    };

    focusForm = () => {
      const first = $('input:checked', steps[cur]) || $('input', steps[cur]);
      if (first && success.hidden) first.focus({ preventScroll: true });
    };

    // section entrance
    if (motionOK) {
      G.matchMedia().add('all', () => {
        const sec = $('[data-gtm-module="form"]');
        const tl = G.timeline({ scrollTrigger: { trigger: sec, start: 'top 70%', once: true } });
        tl.from($$('.gtm-cta__title .gtm-line__in', sec), { yPercent: 105, duration: 0.9, ease: 'expo.out', stagger: 0.1 })
          .from($('[data-gtm-formcard]', sec), { y: 40, opacity: 0, duration: 0.8, ease: 'expo.out' }, 0.15)
          .from($$('.gtm-cta__gets li', sec), { opacity: 0, x: -10, stagger: 0.08, duration: 0.4 }, 0.4);
        const marks = $$('.gtm-cta__map .gtm-map__loop:not(.gtm-map__loop--target), .gtm-cta__map .gtm-pmap__utility path', sec);
        drawFromTo(tl, marks, { duration: 1.1, stagger: 0.05, ease: 'power2.inOut' }, 0.4);
        tl.from($$('.gtm-cta__map .gtm-map__stake', sec), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.06, ease: 'back.out(2)' }, 0.9);
        const target = $('[data-gtm-cta-target]');
        if (target && plugins.draw) G.set(target, { drawSVG: '0%' });
      });
    }
  }

  /* --------------------------------------------- FOOTER & EXTRAS */
  function initFooter() {
    // footer accordions: closed on small screens, open (and locked) from 768px
    const cols = $$('[data-gtm-fcol]');
    const sync = () => { const wide = mq('(min-width: 768px)').matches; cols.forEach((d) => { d.open = wide; }); };
    sync(); mq('(min-width: 768px)').addEventListener('change', sync);
    cols.forEach((d) => d.querySelector('summary').addEventListener('click', (e) => { if (mq('(min-width: 768px)').matches) e.preventDefault(); }));

    // reduce-motion toggle (persists)
    const t = $('[data-gtm-motion-toggle]');
    if (t) {
      t.setAttribute('aria-pressed', String(storedRM));
      t.textContent = storedRM ? 'Motion reduced (undo)' : 'Reduce motion';
      t.addEventListener('click', () => {
        try { localStorage.setItem('gtm-reduce-motion', storedRM ? '0' : '1'); } catch (e) { /* ignore */ }
        window.location.reload();
      });
    }

    if (!motionOK) return;
    G.matchMedia().add('(min-width: 768px)', () => {
      const w = $('[data-gtm-wordmark]');
      if (w) G.fromTo(w, { yPercent: 40 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: w, start: 'top bottom', end: 'bottom bottom', scrub: 0.5 } });
    });
  }

  function initActionBar() {
    const bar = $('[data-gtm-actionbar]');
    const heroCta = $('.gtm-hero__ctas');
    const formSec = $('#growth-plan');
    if (!bar || !('IntersectionObserver' in window)) return;
    let pastHero = false; let atForm = false;
    const sync = () => bar.classList.toggle('is-visible', pastHero && !atForm && !menuOpen);
    new IntersectionObserver(([en]) => { pastHero = !en.isIntersecting && en.boundingClientRect.top < 0; sync(); }).observe(heroCta);
    new IntersectionObserver(([en]) => { atForm = en.isIntersecting; sync(); }, { rootMargin: '0px 0px -30% 0px' }).observe(formSec);
  }

  function initProgress() {
    const fill = $('[data-gtm-progress]');
    if (!fill || !hasGSAP) return;
    ST.create({ start: 0, end: 'max', onUpdate: (s) => { fill.style.transform = `scaleY(${s.progress.toFixed(4)})`; } });
  }

  function initMagnetic() {
    if (!motionOK || !env.fine) return;
    $$('.gtm-btn--magnetic').forEach((btn) => {
      const xTo = G.quickTo(btn, 'x', { duration: 0.5, ease: 'power3' });
      const yTo = G.quickTo(btn, 'y', { duration: 0.5, ease: 'power3' });
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        xTo(((e.clientX - r.left) / r.width - 0.5) * 12);
        yTo(((e.clientY - r.top) / r.height - 0.5) * 10);
      });
      btn.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  function reportPlaceholders() {
    const n = $$('.gtm-ph').length;
    if (n) console.info(`[GrowthTown] ${n} placeholder(s) still awaiting real content (search the page for .gtm-ph).`);
  }

  /* ------------------------------------------------------------- BOOT */
  function safe(fn, onFail) {
    try { fn(); } catch (err) {
      console.warn('[GrowthTown] module failed:', fn.name || 'anonymous', err);
      if (onFail) { try { onFail(); } catch (e) { /* ignore */ } }
    }
  }
  // if reveals fail part-way, never leave content hidden
  const unhideReveals = () => {
    if (hasGSAP) G.set($$('[data-gtm-reveal], .gtm-split-line, [data-gtm-split]'), { clearProps: 'opacity,transform,visibility' });
  };

  function boot() {
    // each module boots in isolation: one failure (e.g. a section removed in Elementor) never stops the rest
    [bindConfig, initAnchors, initHeader, initMarquees, initLenis, initHero, initServices, initIndustries,
      initResults, initTestimonials, initForm, initFooter, initActionBar, initMagnetic].forEach((fn) => safe(fn));
    safe(() => setTrade(state.trade, 'init'));

    const later = () => {
      safe(initReveals, unhideReveals);
      [initOpportunity, initWhy, initProcess, initProgress].forEach((fn) => safe(fn));
      if (hasGSAP) ST.refresh();
    };
    // wait for fonts so SplitText measures real line breaks
    if (document.fonts && document.fonts.ready) {
      Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(later);
    } else later();

    if (!hasGSAP) root.classList.remove('gtm-js-pending');
    // open a deep-linked service on load
    if (location.hash && location.hash.startsWith('#svc-')) {
      const row = document.querySelector(location.hash);
      if (row && row.classList.contains('gtm-svc')) openService(row, true);
    }
    window.addEventListener('load', () => { if (hasGSAP) ST.refresh(); }, { once: true });
    if (hasGSAP && 'ResizeObserver' in window) {
      let lastH = 0; let t = null;
      new ResizeObserver(() => {
        const h = root.offsetHeight;
        if (Math.abs(h - lastH) < 2) return;
        lastH = h; clearTimeout(t); t = setTimeout(() => ST.refresh(), 250);
      }).observe(root);
    }
    reportPlaceholders();
  }

  window.GTM = {
    version: '1.0.0',
    config: GTM_CONFIG,
    setTrade: (t) => setTrade(t, 'api'),
    refresh: () => { if (hasGSAP) ST.refresh(); },
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
