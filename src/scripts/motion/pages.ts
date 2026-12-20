/**
 * Page-specific interactions: Work filters and layout switch (Flip), the
 * Contact brief builder, copy buttons, the Lab type toy and inner-page hero orbs.
 * Each module returns early when its markup is not on the page.
 */
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { isEs, type Module } from './env';

const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));
const on = (t: EventTarget, type: string, fn: (e: any) => void, env: { onDestroy: (f: () => void) => void }, o?: AddEventListenerOptions) => {
  t.addEventListener(type, fn, o); env.onDestroy(() => t.removeEventListener(type, fn, o));
};

/* ---------- Work: filter + grid/list with Flip ---------- */
const workGrid: Module = (env) => {
  const grid = document.querySelector<HTMLElement>('[data-wk-grid]');
  if (!grid) return;
  const items = $$('[data-wk-item]', grid);
  const filters = $$<HTMLButtonElement>('[data-wk-filter]');
  const views = $$<HTMLButtonElement>('[data-wk-view]');

  const flip = (change: () => void) => {
    const state = Flip.getState(items, { props: 'boxShadow' });
    change();
    if (env.reduce) return;
    Flip.from(state, {
      duration: 0.9, ease: 'expo.inOut', stagger: 0.04, absolute: true, nested: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.3 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.9, duration: 0.4 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  };

  filters.forEach((b) => on(b, 'click', () => {
    const f = b.dataset.wkFilter;
    filters.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    flip(() => items.forEach((it) => { it.hidden = f !== 'all' && it.dataset.kind !== f; }));
  }, env));

  views.forEach((b) => on(b, 'click', () => {
    const v = b.dataset.wkView;
    views.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    flip(() => { grid.classList.toggle('is-grid', v === 'grid'); grid.classList.toggle('is-list', v === 'list'); });
  }, env));

  if (!env.reduce) {
    ScrollTrigger.batch(items, {
      start: 'top 90%', once: true,
      onEnter: (b) => gsap.from(b, { y: 60, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out' }),
    });
  }
};

/* ---------- Contact: brief builder ---------- */
const brief: Module = (env) => {
  const form = document.querySelector<HTMLFormElement>('[data-brief]');
  if (!form) return;
  const subjectEl = document.querySelector<HTMLElement>('[data-brief-subject]')!;
  const bodyEl = document.querySelector<HTMLElement>('[data-brief-body]')!;
  const pctEl = document.querySelector<HTMLElement>('[data-brief-pct]');
  const bar = document.querySelector<HTMLElement>('[data-brief-bar]');
  const send = document.querySelector<HTMLAnchorElement>('[data-brief-send]')!;
  const copy = document.querySelector<HTMLButtonElement>('[data-brief-copy]');
  const note = document.querySelector<HTMLElement>('[data-brief-note]');
  const count = document.querySelector<HTMLElement>('[data-brief-count]');
  const ticket = document.querySelector<HTMLElement>('[data-ticket]');
  const qs = $$('[data-q]', form);
  const email = send.getAttribute('href')!.replace('mailto:', '');
  let lastPct = -1;

  const read = () => {
    const fd = new FormData(form);
    return {
      kinds: fd.getAll('kind') as string[],
      langs: fd.getAll('lang') as string[],
      when: (fd.get('when') as string) || '',
      name: ((fd.get('name') as string) || '').trim(),
      msg: ((fd.get('msg') as string) || '').trim(),
    };
  };

  const render = () => {
    const d = read();
    const done = [d.kinds.length > 0, d.langs.length > 0, !!d.when, !!(d.name || d.msg)];
    qs.forEach((q, i) => q.classList.toggle('is-done', done[i]));
    const pct = Math.round((done.filter(Boolean).length / done.length) * 100);

    const t = isEs()
      ? { project: 'Proyecto', fresh: 'Nuevo proyecto', hi: 'Hola, Mohamed:', about: 'Me gustaría hablar de', langs: 'Idiomas', when: 'Plazo', thanks: 'Gracias,', thanksAlone: '¡Gracias!' }
      : { project: 'Project', fresh: 'New project', hi: 'Hi Mohamed,', about: 'I’d like to talk about', langs: 'Languages', when: 'Timeline', thanks: 'Thanks,', thanksAlone: 'Thanks!' };
    const subject = d.kinds.length ? `${d.kinds.join(' + ')}${d.name ? ` · ${d.name}` : ''}` : (d.name ? `${t.project} · ${d.name}` : t.fresh);
    const lines = [
      t.hi,
      '',
      d.kinds.length ? `${t.about}: ${d.kinds.join(', ')}.` : '',
      d.langs.length ? `${t.langs}: ${d.langs.join(', ')}.` : '',
      d.when ? `${t.when}: ${d.when}.` : '',
      d.msg ? `\n${d.msg}` : '',
      '',
      d.name ? `${t.thanks}\n${d.name}` : t.thanksAlone,
    ].filter((l, i, arr) => !(l === '' && arr[i - 1] === ''));
    const body = lines.join('\n');

    subjectEl.textContent = subject;
    bodyEl.textContent = pct === 0 ? (isEs() ? 'Empieza a elegir a la izquierda y el brief se escribe solo aquí.' : 'Start picking on the left and the brief writes itself here.') : body;
    send.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (count) count.textContent = `${d.msg.length} / 1200`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (bar) gsap.to(bar, { scaleX: pct / 100, duration: env.reduce ? 0 : 0.8, ease: 'expo.out' });
    if (ticket && pct !== lastPct && !env.reduce && lastPct !== -1) {
      gsap.fromTo(ticket, { rotation: pct > lastPct ? -1.2 : 1.2 }, { rotation: 0, duration: 0.9, ease: 'elastic.out(1, .4)' });
    }
    lastPct = pct;
    return { subject, body };
  };

  on(form, 'input', render, env);
  on(form, 'change', render, env);
  on(form, 'submit', (e: Event) => e.preventDefault(), env);
  copy && on(copy, 'click', () => {
    const { subject, body } = render();
    navigator.clipboard?.writeText(`To: ${email}\nSubject: ${subject}\n\n${body}`).then(
      () => { if (note) note.textContent = isEs() ? 'Brief copiado. Pégalo en cualquier app.' : 'Brief copied. Paste it in any app.'; },
      () => { if (note) note.textContent = isEs() ? 'No se pudo copiar. Selecciona el texto de la vista previa.' : 'Copy failed. Select the text in the preview instead.'; },
    );
  }, env);
  render();
};

/* ---------- copy-to-clipboard buttons ---------- */
const copyButtons: Module = (env) => {
  $$<HTMLButtonElement>('[data-copy]').forEach((b) => on(b, 'click', () => {
    const label = b.textContent;
    navigator.clipboard?.writeText(b.dataset.copy!).then(() => {
      b.textContent = isEs() ? 'Copiado ✓' : 'Copied ✓';
      setTimeout(() => { b.textContent = label; }, 1600);
    });
  }, env));
};

/* ---------- Lab: type + light toy ---------- */
const lab: Module = (env) => {
  const stage = document.querySelector<HTMLElement>('[data-lab-stage]');
  if (!stage) return;
  const line = stage.querySelector<HTMLElement>('[data-lab-line]')!;
  const lit = stage.querySelector<HTMLElement>('[data-lab-lit]')!;
  const text = document.querySelector<HTMLInputElement>('[data-lab-text]')!;
  const light = { x: 50, y: 50, r: 0 };
  let lightPct = 32;
  let splits: SplitText[] = [];

  const applyLight = () => {
    stage.style.setProperty('--sx', `${light.x}%`);
    stage.style.setProperty('--sy', `${light.y}%`);
    stage.style.setProperty('--sr', `${light.r}px`);
  };
  const radius = () => (stage.clientHeight * lightPct) / 100;

  // Fit the word to the stage width whatever its length or width axis.
  const fit = () => {
    stage.style.setProperty('--size', '100px');
    const w = line.scrollWidth || 1;
    const target = stage.clientWidth * 0.86;
    const size = Math.min(100 * (target / w), stage.clientHeight * 0.8);
    stage.style.setProperty('--size', `${size}px`);
  };
  const setWord = (w: string) => {
    const word = w.trim() || 'Elachiri';
    // Revert the previous split first: reverting restores the old text.
    splits.forEach((s) => s.revert());
    line.textContent = word; lit.textContent = word;
    fit();
    splits = [SplitText.create(line, { type: 'chars' }), SplitText.create(lit, { type: 'chars' })];
    if (!env.reduce) gsap.from(splits.map((s) => s.chars).flat(), { yPercent: 60, opacity: 0, duration: 0.7, stagger: 0.025, ease: 'expo.out' });
  };

  setWord(text.value);
  light.r = radius(); applyLight();
  if (!env.reduce) gsap.from(light, { r: 0, duration: 1.4, delay: 0.6, ease: 'expo.out', onUpdate: applyLight });

  const tx = gsap.quickTo(light, 'x', { duration: 0.7, ease: 'power3', onUpdate: applyLight });
  const ty = gsap.quickTo(light, 'y', { duration: 0.7, ease: 'power3', onUpdate: applyLight });
  on(stage, 'pointermove', (e: PointerEvent) => {
    const r = lit.getBoundingClientRect();
    tx(((e.clientX - r.left) / r.width) * 100);
    ty(((e.clientY - r.top) / r.height) * 100);
  }, env, { passive: true });
  if (!env.fine && !env.reduce) {
    gsap.fromTo(light, { x: 8 }, { x: 92, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1, onUpdate: applyLight });
  }

  on(text, 'input', () => setWord(text.value), env);
  $$<HTMLInputElement>('[data-lab-range]').forEach((r) => on(r, 'input', () => {
    const k = r.dataset.labRange!;
    const out = document.querySelector(`[data-lab-out="${k}"]`);
    if (out) out.textContent = r.value;
    if (k === 'light') { lightPct = Number(r.value); gsap.to(light, { r: radius(), duration: 0.4, onUpdate: applyLight }); return; }
    stage.style.setProperty(`--${k}`, r.value);
    if (k === 'wdth') fit();
  }, env));
  const swatches = $$<HTMLButtonElement>('[data-lab-swatch]');
  swatches.forEach((b) => on(b, 'click', () => {
    swatches.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    stage.style.setProperty('--fill', b.dataset.fill!);
    stage.style.setProperty('--bg', b.dataset.bg!);
  }, env));

  const shuffle = document.querySelector('[data-lab-shuffle]');
  shuffle && on(shuffle, 'click', () => {
    if (env.reduce) return;
    splits.forEach((s) => gsap.fromTo(s.chars, { y: () => gsap.utils.random(-120, 120), rotation: () => gsap.utils.random(-40, 40), opacity: 0.3 },
      { y: 0, rotation: 0, opacity: 1, duration: 1.1, ease: 'elastic.out(1, .5)', stagger: { each: 0.03, from: 'random' } }));
  }, env);
  const wave = document.querySelector('[data-lab-wave]');
  wave && on(wave, 'click', () => {
    if (env.reduce) return;
    splits.forEach((s) => gsap.to(s.chars, { yPercent: -35, duration: 0.35, ease: 'sine.out', stagger: { each: 0.05, yoyo: true, repeat: 1 } }));
  }, env);

  const ro = new ResizeObserver(() => { fit(); light.r = radius(); applyLight(); });
  ro.observe(stage);
  env.onDestroy(() => ro.disconnect());
};

/* ---------- inner-page hero orb: drifts with the pointer, sinks on scroll ---------- */
const heroOrb: Module = (env) => {
  const orb = document.querySelector<HTMLElement>('[data-ph-orb]');
  if (!orb || env.reduce) return;
  gsap.from(orb, { scale: 0, duration: 1.6, ease: 'expo.out', delay: 0.2 });
  gsap.to(orb, { yPercent: 40, scale: 0.7, ease: 'none', scrollTrigger: { trigger: orb.parentElement, start: 'top top', end: 'bottom top', scrub: true } });
  if (env.fine) {
    const xTo = gsap.quickTo(orb, 'x', { duration: 1.8, ease: 'power3' });
    const yTo = gsap.quickTo(orb, 'y', { duration: 1.8, ease: 'power3' });
    on(orb.parentElement!, 'pointermove', (e: PointerEvent) => {
      xTo((e.clientX / innerWidth - 0.5) * 80);
      yTo((e.clientY / innerHeight - 0.5) * 60);
    }, env, { passive: true });
  }
};

export const pageModules: Module[] = [workGrid, brief, copyButtons, lab, heroOrb];
