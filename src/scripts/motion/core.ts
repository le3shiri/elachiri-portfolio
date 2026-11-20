/**
 * Motion core.
 *
 * One entry point (`boot`) wires every behaviour on the page. Modules are plain
 * functions that receive the shared environment and register their tweens,
 * ScrollTriggers and listeners inside a single gsap.context, so everything is
 * reverted in one call (`destroy`). Behaviour is opt-in through data-attributes
 * in the markup, so a new section gets motion without new script.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { Observer } from 'gsap/Observer';
import Lenis from 'lenis';

import { MQ, type Env, type Module } from './env';
import { runIntro } from './intro';
import { scrollModules } from './scroll';
import { interactionModules } from './interact';
import { pageModules } from './pages';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, Observer);

export type { Env, Module };

const cleanups: Array<() => void> = [];
let ctx: gsap.Context | null = null;
let lenis: Lenis | null = null;

function setupLenis(): Lenis {
  const l = new Lenis({ lerp: 0.095, smoothWheel: true, syncTouch: false, autoRaf: false });
  l.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => l.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  cleanups.push(() => { gsap.ticker.remove(tick); l.destroy(); });
  return l;
}

function fontsReady(timeout = 1800): Promise<void> {
  const ready = (document as Document & { fonts?: FontFaceSet }).fonts?.ready ?? Promise.resolve();
  return Promise.race([ready.then(() => undefined), new Promise<void>((r) => setTimeout(r, timeout))]);
}

export async function boot() {
  const html = document.documentElement;
  html.classList.add('motion-ready');

  const reduce = matchMedia(MQ.reduce).matches;
  const fine = matchMedia(MQ.fine).matches;
  const desktop = matchMedia(MQ.desktop).matches;

  ScrollTrigger.config({ ignoreMobileResize: true });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) window.scrollTo(0, 0);

  lenis = reduce ? null : setupLenis();

  const env: Env = {
    html,
    page: html.dataset.page ?? 'home',
    lenis,
    reduce,
    fine,
    desktop,
    onDestroy: (fn) => cleanups.push(fn),
    scrollTo(target, opts = {}) {
      const max = () => document.documentElement.scrollHeight - innerHeight;
      if (target === 'bottom') target = max();
      if (lenis) lenis.scrollTo(target as number | string | HTMLElement, { immediate: !!opts.immediate, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
      else {
        const top = typeof target === 'number' ? target
          : (typeof target === 'string' ? document.querySelector(target) : target)?.getBoundingClientRect().top! + scrollY;
        window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
      }
    },
  };

  await fontsReady();

  ctx = gsap.context(() => {
    // Interaction layer is live immediately (menu, cursor, links, magnetic...).
    interactionModules.forEach((m) => m(env));
    pageModules.forEach((m) => m(env));
  });

  // Intro (preloader / shutter / flip landing) then scroll choreography.
  await runIntro(env, ctx);
  ctx.add(() => scrollModules.forEach((m) => m(env)));

  if (location.hash) {
    const el = document.querySelector(location.hash);
    if (el) requestAnimationFrame(() => env.scrollTo(el as HTMLElement, { immediate: true }));
  }
  // Triggers created before the pin need re-ordering so pin spacing is accounted for.
  ScrollTrigger.sort();
  ScrollTrigger.refresh();

  window.addEventListener('pagehide', (e) => { if (!e.persisted) destroy(); }, { once: true });
  // Back/forward cache: the page is restored as we left it, mid-transition.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    html.classList.remove('is-entering', 'is-flip', 'menu-open');
    gsap.set('[data-shutter] i', { scaleY: 0 });
    gsap.set('[data-shutter] b', { width: 0 });
    document.querySelectorAll('.flip-ghost').forEach((n) => n.remove());
    lenis?.start();
    ScrollTrigger.refresh();
  });
}

export function destroy() {
  ctx?.revert();
  ctx = null;
  while (cleanups.length) cleanups.pop()!();
  ScrollTrigger.getAll().forEach((t) => t.kill());
}
