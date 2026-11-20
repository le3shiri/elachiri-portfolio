/**
 * Intro choreography: preloader (first visit), shutter (internal navigation),
 * flip landing (arriving from a project card) and the page entrance itself.
 * Also exports the outgoing transitions used by the link router.
 */
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import type { Env } from './env';

const store = {
  get: (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch { /* private mode */ } },
  del: (k: string) => { try { sessionStorage.removeItem(k); } catch { /* private mode */ } },
};

const pageLoaded = (max = 6000) =>
  new Promise<void>((resolve) => {
    if (document.readyState === 'complete') return resolve();
    window.addEventListener('load', () => resolve(), { once: true });
    setTimeout(resolve, max);
  });

/* ---------------- preloader ---------------- */
function preloader(): Promise<void> {
  const el = document.querySelector<HTMLElement>('[data-preloader]');
  if (!el) return Promise.resolve();
  const digits = el.querySelectorAll<HTMLElement>('[data-preloader-count] span');
  const fill = el.querySelector<HTMLElement>('[data-preloader-fill]');
  const state = { v: 0 };
  const render = () => {
    const s = String(Math.round(state.v)).padStart(3, '0');
    digits.forEach((d, i) => { d.textContent = s[i]; });
  };

  return new Promise((resolve) => {
    const tl = gsap.timeline({ onComplete: resolve });
    tl.from(el.querySelectorAll('.preloader__top span, .preloader__bottom .mono'), { yPercent: 100, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: 'expo.out' })
      // Counter runs to 86 on its own, then waits for the real load event to finish.
      .to(state, { v: 86, duration: 1.8, ease: 'power2.inOut', onUpdate: render }, 0.1)
      .to(fill, { scaleX: 0.86, duration: 1.8, ease: 'power2.inOut' }, 0.1)
      .add(() => {
        tl.pause();
        pageLoaded().then(() => tl.resume());
      })
      .to(state, { v: 100, duration: 0.5, ease: 'power3.out', onUpdate: render })
      .to(fill, { scaleX: 1, duration: 0.5, ease: 'power3.out' }, '<')
      .to(digits, { yPercent: -110, duration: 0.7, stagger: 0.05, ease: 'expo.in' }, '+=0.15')
      .to(el.querySelectorAll('.preloader__top span, .preloader__bottom .mono'), { autoAlpha: 0, duration: 0.4 }, '<')
      // The "lamp" frame opens up to become the page.
      .to(el.querySelector('.preloader__lens'), { scale: 8, duration: 1.1, ease: 'expo.in' }, '-=0.3')
      .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut' }, '-=0.35')
      .add(() => {
        document.documentElement.classList.remove('is-loading');
        store.set('seen', '1');
      });
  });
}

/* ---------------- shutter (in/out) ---------------- */
function shutterOpen(): Promise<void> {
  const sh = document.querySelector<HTMLElement>('[data-shutter]')!;
  const panels = sh.querySelectorAll('i');
  const line = sh.querySelector('b');
  gsap.set(panels, { scaleY: 1 });
  gsap.set(line, { width: '36vw', opacity: 1 });
  document.documentElement.classList.remove('is-entering');
  return new Promise((resolve) => {
    gsap.timeline({ onComplete: resolve })
      .to(line, { width: 0, duration: 0.5, ease: 'expo.in' })
      .to(panels, { scaleY: 0, duration: 0.9, ease: 'expo.inOut', stagger: 0.04 }, '-=0.2');
  });
}

export function shutterTo(href: string) {
  const sh = document.querySelector<HTMLElement>('[data-shutter]')!;
  const panels = sh.querySelectorAll('i');
  const line = sh.querySelector('b');
  gsap.timeline({
    onComplete: () => { store.set('pt', 'shutter'); location.href = href; },
  })
    .set(sh, { pointerEvents: 'auto' })
    .fromTo(panels, { scaleY: 0 }, { scaleY: 1, duration: 0.75, ease: 'expo.inOut', stagger: 0.04 })
    .fromTo(line, { width: 0, opacity: 1 }, { width: '36vw', duration: 0.45, ease: 'expo.out' }, '-=0.15');
}

/** Card → case study: the card image grows to fill the viewport (GSAP Flip), then we navigate. */
export function flipTo(link: HTMLAnchorElement, env: Env) {
  const media = link.querySelector<HTMLElement>('[data-flip-media]');
  if (!media) return shutterTo(link.href);
  env.lenis?.stop();

  const ghost = document.createElement('div');
  ghost.className = 'flip-ghost';
  const r = media.getBoundingClientRect();
  Object.assign(ghost.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  ghost.appendChild(media.firstElementChild!.cloneNode(true));
  document.body.appendChild(ghost);

  const target = document.createElement('div');
  Object.assign(target.style, { position: 'fixed', inset: '0', pointerEvents: 'none', visibility: 'hidden' });
  document.body.appendChild(target);

  gsap.to('main, [data-nav]', { autoAlpha: 0, duration: 0.5, ease: 'power2.out' });
  Flip.fit(ghost, target, {
    duration: 1,
    ease: 'expo.inOut',
    absolute: true,
    onComplete: () => { store.set('pt', 'flip'); location.href = link.href; },
  });
}

/* ---------------- page entrance ---------------- */
function enter(env: Env, flipLanding: boolean) {
  const q = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  const name = q('[data-hero-name]');
  const first = q('[data-hero-first]');
  const lines = q('[data-hero-line]');
  const meta = q('[data-hero-meta]');

  gsap.set([...name, ...first, ...lines, ...meta], { visibility: 'visible' });

  // Splits are reverted once the entrance is over: masks would otherwise clip
  // outlined strokes and leave extra wrappers in the DOM.
  const splits: SplitText[] = [];
  tl.eventCallback('onComplete', () => splits.forEach((sp) => sp.revert()));

  name.forEach((el) => {
    const split = SplitText.create(el, { type: 'words,chars', mask: 'chars' });
    splits.push(split);
    tl.from(split.chars, { yPercent: 110, duration: 1.4, stagger: 0.045 }, 0);
  });
  first.forEach((el) => {
    const split = SplitText.create(el, { type: 'words,chars', mask: 'chars' });
    splits.push(split);
    tl.from(split.chars, { yPercent: 110, duration: 1.1, stagger: 0.02 }, 0.25);
  });
  lines.forEach((el) => {
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'ln' });
    splits.push(split);
    tl.from(split.lines, { yPercent: 105, duration: 1.2, stagger: 0.09 }, 0.45);
  });
  if (meta.length) tl.from(meta, { y: 18, autoAlpha: 0, duration: 1, stagger: 0.06 }, 0.55);

  const badgeEl = document.querySelector('[data-badge]');
  if (badgeEl) tl.from(badgeEl, { scale: 0, rotation: -120, duration: 1.4, ease: 'back.out(1.6)' }, 0.7);

  const media = document.querySelector('[data-case-media] [data-pv]');
  if (media) tl.from(media, { scale: flipLanding ? 1.04 : 1.18, duration: flipLanding ? 1.2 : 1.8 }, 0);

  return tl;
}

/** Runs the right intro for how the visitor arrived, and resolves when content is interactive. */
export async function runIntro(env: Env, ctx: gsap.Context) {
  const html = env.html;
  const mode = store.get('pt');
  store.del('pt');

  if (env.reduce) {
    html.classList.remove('is-loading', 'is-entering', 'is-flip');
    return;
  }

  if (html.classList.contains('is-loading')) {
    env.lenis?.stop();
    await new Promise<void>((resolve) => {
      ctx.add(() => {
        preloader().then(resolve);
      });
    });
    env.lenis?.start();
    ctx.add(() => enter(env, false));
    return;
  }

  if (mode === 'flip') {
    html.classList.remove('is-flip', 'is-entering');
    ctx.add(() => enter(env, true));
    return;
  }

  if (html.classList.contains('is-entering')) {
    ctx.add(() => { gsap.delayedCall(0.35, () => enter(env, false)); });
    await shutterOpen();
    return;
  }

  ctx.add(() => enter(env, false));
}
