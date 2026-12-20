/**
 * Interaction layer: link router (page transitions), menu, cursor, magnetic
 * elements, hover previews, hero spotlight, rotating badge, Observer-driven tapes,
 * card tilt, Flip filters, clock.
 */
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { Observer } from 'gsap/Observer';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MQ, isEs, type Module } from './env';
import { flipTo, shutterTo } from './intro';

const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));
const listen = <K extends keyof WindowEventMap>(
  target: Window | Document | HTMLElement, type: K | string, fn: (e: any) => void, env: { onDestroy: (f: () => void) => void }, opts?: AddEventListenerOptions,
) => { target.addEventListener(type, fn, opts); env.onDestroy(() => target.removeEventListener(type, fn, opts)); };

/* ---------- menu ---------- */
let closeMenu: (() => Promise<void>) | null = null;

const menu: Module = (env) => {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const panel = document.querySelector<HTMLElement>('[data-menu]');
  const label = document.querySelector<HTMLElement>('[data-menu-label]');
  if (!toggle || !panel) return;
  const links = $$('.menu__link .display', panel);
  const nums = $$('.menu__link .mono, .menu__foot', panel);
  const outside = $$('main, footer');

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.inOut' } })
    .set(panel, { visibility: 'visible' })
    .fromTo(panel, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: env.reduce ? 0.01 : 0.9 })
    .from(links, { yPercent: 110, duration: 1, stagger: 0.05, ease: 'expo.out' }, '-=0.45')
    .from(nums, { autoAlpha: 0, duration: 0.6, stagger: 0.03 }, '<0.2');

  let open = false;
  const set = (v: boolean) => {
    open = v;
    toggle.setAttribute('aria-expanded', String(v));
    if (label) label.textContent = (v ? label.dataset.openLabel : label.dataset.closedLabel) ?? (v ? 'Close' : 'Menu');
    env.html.classList.toggle('menu-open', v);
    outside.forEach((n) => n.toggleAttribute('inert', v));
  };
  const show = () => {
    set(true);
    env.lenis?.stop();
    gsap.set(panel, { visibility: 'visible' }); // must be visible to receive focus
    tl.timeScale(1).play();
    (panel.querySelector('a') as HTMLElement)?.focus({ preventScroll: true });
  };
  closeMenu = () => new Promise((resolve) => {
    if (!open) return resolve();
    set(false);
    env.lenis?.start();
    tl.eventCallback('onReverseComplete', () => { gsap.set(panel, { visibility: 'hidden' }); resolve(); });
    tl.timeScale(1.6).reverse();
  });

  listen(toggle, 'click', () => (open ? closeMenu!().then(() => toggle.focus()) : show()), env);
  listen(document, 'keydown', (e: KeyboardEvent) => { if (e.key === 'Escape' && open) closeMenu!().then(() => toggle.focus()); }, env);
};

/* ---------- link router: hash scrolling + page transitions ---------- */
const router: Module = (env) => {
  listen(document, 'click', async (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download') || a.dataset.noTransition !== undefined) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;

    const samePage = url.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '');
    if (samePage && url.hash) {
      e.preventDefault();
      await closeMenu?.();
      const id = url.hash.slice(1);
      if (id === 'contact') env.scrollTo('bottom');
      else {
        const el = document.getElementById(id);
        if (el) env.scrollTo(el);
      }
      history.replaceState(null, '', url.hash);
      return;
    }
    if (samePage && !url.hash) { e.preventDefault(); await closeMenu?.(); env.scrollTo(0); return; }
    if (env.reduce) return; // native navigation, no theatrics

    e.preventDefault();
    await closeMenu?.();
    if (a.dataset.flipLink !== undefined && matchMedia(MQ.desktop).matches) flipTo(a, env);
    else shutterTo(url.href);
  }, env);

  const top = document.querySelector('[data-to-top]');
  if (top) listen(top as HTMLElement, 'click', () => env.scrollTo(0), env);
};

/* ---------- custom cursor with contextual states ---------- */
const cursor: Module = (env) => {
  const el = document.querySelector<HTMLElement>('[data-cursor-el]');
  if (!el || !env.fine || env.reduce) return;
  env.html.classList.add('has-cursor');
  const dot = el.querySelector('.cursor__dot');
  const ring = el.querySelector('.cursor__ring');
  const labelEl = el.querySelector<HTMLElement>('[data-cursor-label]');
  const dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });

  listen(window, 'pointermove', (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
    el.classList.remove('is-hidden');
  }, env, { passive: true });
  listen(document, 'pointerleave', () => el.classList.add('is-hidden'), env);
  listen(document, 'pointerover', (e: PointerEvent) => {
    const t = e.target as HTMLElement;
    const ctx = t.closest<HTMLElement>('[data-cursor]');
    el.classList.remove('is-view', 'is-open', 'is-link');
    if (ctx) {
      el.classList.add(ctx.dataset.cursor === 'open' ? 'is-open' : 'is-view');
      if (labelEl) labelEl.textContent = ctx.dataset.cursorText ?? (ctx.dataset.cursor === 'open' ? (isEs() ? 'Abrir' : 'Open') : (isEs() ? 'Ver' : 'View'));
    } else if (t.closest('a, button')) el.classList.add('is-link');
  }, env);
  listen(window, 'mousedown', () => gsap.to(ring, { scale: 0.8, duration: 0.2 }), env);
  listen(window, 'mouseup', () => gsap.to(ring, { scale: 1, duration: 0.5, ease: 'elastic.out(1, .4)' }), env);
};

/* ---------- magnetic elements ---------- */
const magnetic: Module = (env) => {
  if (!env.fine || env.reduce) return;
  $$('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
    listen(el, 'pointermove', (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
    }, env);
    listen(el, 'pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, .35)', overwrite: true });
    }, env);
  });
};

/* ---------- archive hover previews ---------- */
const hoverPreview: Module = (env) => {
  const list = document.querySelector<HTMLElement>('[data-preview-list]');
  const box = document.querySelector<HTMLElement>('[data-preview-el]');
  const inner = box?.querySelector<HTMLElement>('[data-preview-inner]');
  if (!list || !box || !inner || !env.fine || env.reduce) return;

  const xTo = gsap.quickTo(box, 'x', { duration: 0.7, ease: 'power3' });
  const yTo = gsap.quickTo(box, 'y', { duration: 0.7, ease: 'power3' });
  const rot = gsap.quickTo(box, 'rotation', { duration: 0.9, ease: 'power3' });
  let lastX = 0;
  gsap.set(box, { xPercent: -50, yPercent: -50, scale: 0.85, autoAlpha: 0 });

  listen(list, 'pointermove', (e: PointerEvent) => {
    xTo(e.clientX); yTo(e.clientY);
    rot(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.4));
    lastX = e.clientX;
  }, env);

  $$<HTMLAnchorElement>('[data-preview]', list).forEach((row) => {
    listen(row, 'pointerenter', () => {
      const src = row.dataset.preview;
      if (!src) { gsap.to(box, { autoAlpha: 0, scale: 0.85, duration: 0.4 }); return; }
      const img = new Image();
      img.src = src; img.alt = ''; img.decoding = 'async';
      inner.appendChild(img);
      gsap.fromTo(img, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.25 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.8, ease: 'expo.out' });
      // keep the stack light
      while (inner.children.length > 3) inner.firstElementChild!.remove();
      gsap.to(box, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'expo.out' });
    }, env);
  });
  listen(list, 'pointerleave', () => gsap.to(box, { autoAlpha: 0, scale: 0.85, duration: 0.5, ease: 'expo.out' }), env);
};

/* ---------- hero spotlight: an orange light that reveals the name as it moves ---------- */
const spotlight: Module = (env) => {
  const stage = document.querySelector<HTMLElement>('[data-spot]');
  const lit = stage?.querySelector<HTMLElement>('[data-spot-lit]');
  if (!stage || !lit) return;
  const s = { x: 68, y: 55, r: 0 };
  const update = () => { lit.style.clipPath = `circle(${s.r}px at ${s.x}% ${s.y}%)`; };
  const radius = () => Math.min(innerWidth, innerHeight) * (matchMedia(MQ.desktop).matches ? 0.24 : 0.3);

  if (env.reduce) { s.r = radius(); update(); return; }

  // The light switches on after the entrance.
  gsap.to(s, { r: radius(), duration: 1.6, delay: 1.1, ease: 'expo.out', onUpdate: update });

  if (env.fine) {
    const tx = gsap.quickTo(s, 'x', { duration: 0.9, ease: 'power3', onUpdate: update });
    const ty = gsap.quickTo(s, 'y', { duration: 0.9, ease: 'power3', onUpdate: update });
    let active = true;
    ScrollTrigger.create({ trigger: stage, start: 'top bottom', end: 'bottom top', onToggle: (t) => { active = t.isActive; } });
    const hero = stage.closest<HTMLElement>('[data-hero]') ?? stage;
    listen(hero, 'pointermove', (e: PointerEvent) => {
      if (!active) return;
      const r = lit.getBoundingClientRect();
      tx(((e.clientX - r.left) / r.width) * 100);
      ty(((e.clientY - r.top) / r.height) * 100);
    }, env, { passive: true });
  } else {
    // Touch: the light sweeps across the name on its own.
    gsap.fromTo(s, { x: 10 }, { x: 90, duration: 5.5, ease: 'sine.inOut', yoyo: true, repeat: -1, onUpdate: update });
    gsap.fromTo(s, { y: 25 }, { y: 75, duration: 3.7, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }
};

/* ---------- rotating badge (spins faster with scroll velocity) ---------- */
const badge: Module = (env) => {
  const ring = document.querySelector('[data-badge-ring]');
  if (!ring || env.reduce) return;
  const spin = gsap.to(ring, { rotation: 360, duration: 16, ease: 'none', repeat: -1, transformOrigin: '50% 50%' });
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      const v = gsap.utils.clamp(0, 8, Math.abs(self.getVelocity()) / 300);
      gsap.to(spin, { timeScale: 1 + v, duration: 0.2, overwrite: true });
      gsap.to(spin, { timeScale: 1, duration: 1.4, delay: 0.25, ease: 'power2.out' });
    },
  });
};

/* ---------- crossing tapes (Observer: direction + velocity) ---------- */
const tapes: Module = (env) => {
  const rows = $$<HTMLElement>('[data-tape]');
  if (!rows.length || env.reduce) return;
  const loops = rows.map((row) => {
    const dir = Number(row.dataset.tape) || 1;
    return gsap.fromTo(row, { xPercent: dir > 0 ? -50 : 0 }, { xPercent: dir > 0 ? 0 : -50, ease: 'none', duration: 26, repeat: -1 });
  });
  const section = rows[0].closest<HTMLElement>('[data-tapes]')!;
  ScrollTrigger.create({ trigger: section, start: 'top bottom', end: 'bottom top', onToggle: (t) => loops.forEach((l) => (t.isActive ? l.play() : l.pause())) });
  // The bands swing slightly as the page passes them.
  const st = { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true };
  gsap.fromTo(section.querySelector('.tape--orange'), { rotation: -7 }, { rotation: -2, ease: 'none', scrollTrigger: st });
  gsap.fromTo(section.querySelector('.tape--lilac'), { rotation: 6 }, { rotation: 1.5, ease: 'none', scrollTrigger: { ...st } });

  const speed = { v: 1 };
  const set = () => loops.forEach((l) => l.timeScale(speed.v));
  Observer.create({
    target: window,
    type: 'wheel,touch,scroll',
    onChangeY(self) {
      const dir = self.deltaY >= 0 ? 1 : -1;
      const boost = gsap.utils.clamp(1, 5, Math.abs(self.velocityY) / 450);
      gsap.to(speed, {
        v: dir * boost, duration: 0.2, overwrite: true, onUpdate: set,
        onComplete: () => { gsap.to(speed, { v: dir, duration: 1.2, ease: 'power2.out', onUpdate: set }); },
      });
    },
  });
};

/* ---------- subtle 3D tilt on project frames (fine pointers only) ---------- */
const tilt: Module = (env) => {
  if (!env.fine || env.reduce) return;
  $$('[data-tilt]').forEach((el) => {
    gsap.set(el, { transformPerspective: 1200 });
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.8, ease: 'power3' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.8, ease: 'power3' });
    listen(el, 'pointermove', (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 8);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
    }, env);
    listen(el, 'pointerleave', () => { rx(0); ry(0); }, env);
  });
};

/* ---------- stack filter with GSAP Flip ---------- */
const flipFilter: Module = (env) => {
  const grid = document.querySelector<HTMLElement>('[data-flip-grid]');
  if (!grid) return;
  const buttons = $$<HTMLButtonElement>('[data-filter]');
  const tags = $$('[data-group]', grid);
  const original = [...tags];

  buttons.forEach((btn) => listen(btn, 'click', () => {
    const f = btn.dataset.filter!;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    const state = Flip.getState(tags, { props: 'opacity' });
    const match = (t: HTMLElement) => f === 'all' || t.dataset.group === f;
    // Matching technologies move to the front; the rest stay visible but recede.
    const ordered = f === 'all' ? original : [...original.filter(match), ...original.filter((t) => !match(t))];
    ordered.forEach((t) => {
      t.classList.toggle('is-dim', !match(t));
      t.classList.toggle('is-match', f !== 'all' && match(t));
      grid.appendChild(t);
    });
    Flip.from(state, { duration: env.reduce ? 0 : 0.9, ease: 'expo.inOut', stagger: 0.012, nested: true });
  }, env));
};

/* ---------- live clock (Barcelona) ---------- */
const clock: Module = (env) => {
  const el = document.querySelector<HTMLElement>('[data-clock]');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' });
  const tick = () => { el.textContent = fmt.format(new Date()); };
  tick();
  const id = window.setInterval(tick, 20_000);
  env.onDestroy(() => clearInterval(id));
};

/* ---------- command palette (Ctrl/Cmd + K) ---------- */
const commandPalette: Module = (env) => {
  const root = document.querySelector<HTMLElement>('[data-cmdk]');
  const input = root?.querySelector<HTMLInputElement>('[data-cmdk-input]');
  const panel = root?.querySelector<HTMLElement>('[data-cmdk-panel]');
  if (!root || !input || !panel) return;
  const items = $$<HTMLElement>('[data-cmdk-item]', root);
  const empty = root.querySelector<HTMLElement>('[data-cmdk-empty]');
  const toast = root.querySelector<HTMLElement>('[data-cmdk-toast]');
  const scrim = root.querySelector('.cmdk__scrim');
  let active = 0;
  let lastFocus: HTMLElement | null = null;

  const visible = () => items.filter((i) => !i.hidden);
  const select = (idx: number) => {
    const v = visible();
    if (!v.length) return;
    active = (idx + v.length) % v.length;
    v.forEach((el, i) => el.setAttribute('aria-selected', String(i === active)));
    input.setAttribute('aria-activedescendant', v[active].id);
    v[active].scrollIntoView({ block: 'nearest' });
  };
  const filter = () => {
    const q = input.value.trim().toLowerCase();
    let prevGroup = '';
    items.forEach((el) => {
      const hay = (el.textContent + ' ' + el.dataset.group).toLowerCase();
      el.hidden = !!q && !q.split(/\s+/).every((w) => hay.includes(w));
    });
    visible().forEach((el) => {
      el.classList.toggle('is-group-start', el.dataset.group !== prevGroup);
      prevGroup = el.dataset.group ?? '';
    });
    if (empty) empty.hidden = visible().length > 0;
    select(0);
  };

  const open = () => {
    if (!root.hidden) return;
    lastFocus = document.activeElement as HTMLElement;
    root.hidden = false;
    env.lenis?.stop();
    input.value = '';
    if (toast) toast.textContent = '';
    filter();
    input.focus();
    if (!env.reduce) {
      gsap.fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(panel, { y: 30, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.6, ease: 'expo.out' });
    }
  };
  const close = () => {
    if (root.hidden) return;
    const done = () => { root.hidden = true; env.lenis?.start(); lastFocus?.focus?.(); };
    if (env.reduce) { done(); return; }
    gsap.to(panel, { y: 20, scale: 0.97, opacity: 0, duration: 0.25, ease: 'power2.in' });
    gsap.to(scrim, { opacity: 0, duration: 0.25, onComplete: done });
  };
  const run = (el?: HTMLElement) => {
    if (!el) return;
    if (el.dataset.action === 'copy-email') {
      const email = el.querySelector('.cmdk__hint')?.textContent ?? '';
      navigator.clipboard?.writeText(email).then(
        () => { if (toast) toast.textContent = isEs() ? 'Correo copiado' : 'Email copied'; },
        () => { if (toast) toast.textContent = email; },
      );
      return;
    }
    const href = el.dataset.href;
    if (!href) return;
    close();
    if (el.dataset.external) { window.open(href, '_blank', 'noopener'); return; }
    // Route through the normal link handler so page transitions still run.
    const a = document.createElement('a');
    a.href = href;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  listen(document, 'keydown', (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (root.hidden) open(); else close(); return; }
    if (root.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); select(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); select(active - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); run(visible()[active]); }
    else if (e.key === 'Tab') { e.preventDefault(); input.focus(); }
  }, env);
  listen(input, 'input', filter, env);
  $$('[data-cmdk-open]').forEach((b) => listen(b, 'click', open, env));
  $$('[data-cmdk-close]', root).forEach((b) => listen(b, 'click', close, env));
  items.forEach((el) => {
    listen(el, 'click', () => run(el), env);
    listen(el, 'pointermove', () => { const i = visible().indexOf(el); if (i !== active) select(i); }, env);
  });
};

export const interactionModules: Module[] = [menu, router, cursor, magnetic, hoverPreview, spotlight, badge, tapes, tilt, flipFilter, clock, commandPalette];
