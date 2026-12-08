/* Felipe Franzo · portfólio
   JavaScript puro + GSAP/ScrollTrigger (animações) + Lenis (scroll suave).
   Sem as bibliotecas, ou com "reduzir movimento" ligado, o site fica parado e completo. */

(() => {
  'use strict';

  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const motion = !reduce && hasGsap && root.classList.contains('motion');
  if (!motion) root.classList.remove('motion');

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- copiar e-mail ---------- */
  const copyBtn = $('[data-copy]');
  const copyStatus = $('[data-copy-status]');
  const copyLabel = copyBtn.textContent;
  copyBtn.addEventListener('click', async () => {
    const value = copyBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      copyBtn.textContent = 'E-mail copiado';
      copyStatus.textContent = 'E-mail copiado.';
    } catch {
      copyStatus.textContent = 'Não deu para copiar. O e-mail é ' + value;
    }
    setTimeout(() => { copyBtn.textContent = copyLabel; copyStatus.textContent = ''; }, 2200);
  });

  /* ---------- menu some ao descer e volta ao subir ---------- */
  const topBar = $('.top');
  let lastScroll = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    topBar.classList.toggle('is-hidden', y > lastScroll && y > 160);
    lastScroll = y;
  }, { passive: true });
  topBar.addEventListener('focusin', () => topBar.classList.remove('is-hidden'));

  /* ---------- azulejos giram quando o mouse passa (ou no toque) ---------- */
  $$('.az').forEach(tile => {
    let turns = 0;
    const spin = () => { turns += 1; tile.style.setProperty('--spin', `${turns * 90}deg`); };
    tile.addEventListener(finePointer ? 'pointerenter' : 'click', spin);
  });

  /* ---------- o rodapé fica por baixo da página: ao focá-lo pelo teclado, rola até o fim ---------- */
  let lenis = null;
  $('.contato').addEventListener('focusin', () => {
    const end = root.scrollHeight - window.innerHeight;
    if (window.scrollY >= end - 2) return;
    if (lenis) lenis.scrollTo(end, { immediate: true, force: true });
    else window.scrollTo(0, end);
  });

  /* ---------- oi, pessoa curiosa do DevTools ---------- */
  console.log('%cOi!%c\nSe abriu o console, a gente já tem assunto: felipemfranzo@gmail.com',
    'font: 800 18px system-ui; color: #1C3E9C;', 'font: 13px system-ui;');

  if (!motion) { root.classList.add('ready'); return; }

  /* ======================================================================
     Animações
     ====================================================================== */
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  /* scroll suave */
  if (typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const target = id === '#topo' ? 0 : id === '#contato' ? root.scrollHeight : $(id);
      if (target === null) return;
      e.preventDefault();
      lenis.scrollTo(target, { duration: 1.4 });
    }));
  }

  /* ---------- entrada: a foto abre, os azulejos viram e o nome sobe ---------- */
  const names = $$('.hero-name .line > span');
  const rise = $$('[data-rise]');
  const tiles = $$('.panel .az');
  const photo = $('[data-photo]');
  gsap.set(names, { y: 0, yPercent: 105 }); // y: 0 descarta o translate do CSS inicial
  gsap.set(rise, { opacity: 0, y: 24 });
  gsap.set(tiles, { opacity: 0, scale: 0.4, rotation: -90 });
  gsap.set(photo, { clipPath: 'inset(100% 0% 0% 0%)' });
  root.classList.add('ready');

  gsap.timeline({ delay: 0.15 })
    .to(photo, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut' }, 0)
    .fromTo($('img', photo), { scale: 1.2 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0)
    .to(tiles, { opacity: 1, scale: 1, rotation: 0, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.07 }, 0.3)
    .to(names, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1 }, 0.35)
    .to(rise, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, 0.7)
    .add(() => gsap.set(photo, { clearProps: 'clipPath' }));

  /* ---------- azulejos do hero giram 90° conforme o scroll ---------- */
  $$('.panel .az svg').forEach((svg, i) => {
    gsap.to(svg, {
      rotation: i % 2 ? 90 : -90, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 }
    });
  });

  /* ---------- faixa azul: desliza sozinha, acelera e inverte com o scroll ---------- */
  const track = $('.band-track');
  const set = $('.band-set', track);
  track.appendChild(set.cloneNode(true));
  const bandTiles = $$('.band-az', track);
  let setW = set.offsetWidth;
  window.addEventListener('resize', () => { setW = set.offsetWidth; });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { setW = set.offsetWidth; });
  let x = 0, dir = -1, boost = 0, lastY = window.scrollY;
  gsap.ticker.add(() => {
    const y = window.scrollY, dy = y - lastY;
    lastY = y;
    if (dy > 0.5) dir = -1; else if (dy < -0.5) dir = 1;
    boost = Math.max(boost * 0.9, Math.min(Math.abs(dy) * 0.45, 22));
    x += dir * (0.6 + boost);
    if (x <= -setW) x += setW;
    if (x > 0) x -= setW;
    track.style.transform = `translate3d(${x}px,0,0)`;
    const turn = `${(-x * 0.5) % 360}deg`;
    bandTiles.forEach(t => { t.style.rotate = turn; });
  });

  /* ---------- rodapé: a faixa de azulejos gira enquanto aparece ---------- */
  // gira o desenho dentro de cada peça (variável --turn, lida pelo CSS do <use>)
  const maxScroll = () => ScrollTrigger.maxScroll(window);
  $$('.contato-tiles svg').forEach((svg, i) => {
    gsap.fromTo(svg, { '--turn': i % 2 ? -90 : 90 }, {
      '--turn': 0, ease: 'none',
      scrollTrigger: { start: () => maxScroll() - window.innerHeight, end: () => maxScroll(), scrub: 0.6 }
    });
  });

  /* ---------- projetos: a prévia segue o mouse ---------- */
  if (finePointer) {
    const preview = $('.preview');
    const ptrack = $('.preview-track');
    const xTo = gsap.quickTo(preview, 'x', { duration: 0.55, ease: 'power3' });
    const yTo = gsap.quickTo(preview, 'y', { duration: 0.55, ease: 'power3' });
    const rTo = gsap.quickTo(preview, 'rotation', { duration: 0.6, ease: 'power3' });
    let active = -1, px = 0, py = 0;
    gsap.set(preview, { xPercent: -50, yPercent: -50, scale: 0 });

    const show = (index, e) => {
      if (active === -1) gsap.set(preview, { x: e.clientX, y: e.clientY });
      active = index;
      gsap.to(ptrack, { yPercent: -50 * index, duration: 0.6, ease: 'expo.out', overwrite: true });
      gsap.to(preview, { scale: 1, duration: 0.5, ease: 'expo.out', overwrite: 'auto' });
    };
    const hide = () => {
      if (active === -1) return;
      active = -1;
      gsap.to(preview, { scale: 0, rotation: 0, duration: 0.35, ease: 'power3.in', overwrite: 'auto' });
    };
    // confere qual linha está sob o cursor; se nenhuma, a prévia some
    const sync = (target, e) => {
      const row = target && target.closest ? target.closest('[data-preview]') : null;
      if (!row) { hide(); return; }
      const index = Number(row.dataset.preview);
      if (index !== active) show(index, e);
    };

    $$('[data-preview]').forEach(row => {
      row.addEventListener('dragstart', e => e.preventDefault());
    });
    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      xTo(e.clientX); yTo(e.clientY);
      rTo(gsap.utils.clamp(-10, 10, (e.clientX - px) * 0.6));
      px = e.clientX; py = e.clientY;
      sync(e.target, e);
    }, { passive: true });
    // rolar com a roda muda a linha sob o cursor sem mexer o mouse
    window.addEventListener('scroll', () => {
      if (!px && !py) return;
      sync(document.elementFromPoint(px, py), { clientX: px, clientY: py });
    }, { passive: true });
    // trocar de janela, soltar o clique fora ou o mouse sair da página: some
    window.addEventListener('blur', hide);
    document.addEventListener('visibilitychange', hide);
    document.addEventListener('pointerleave', hide);
    root.addEventListener('mouseleave', hide);
    window.addEventListener('pointerup', e => sync(e.target, e));
    window.addEventListener('dragend', hide);
  }

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
