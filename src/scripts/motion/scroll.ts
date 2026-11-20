/**
 * Scroll choreography. Every module is driven by a data-attribute, and
 * desktop/mobile/reduced-motion behaviour is decided with gsap.matchMedia so
 * triggers are rebuilt (and reverted) automatically when the breakpoint changes.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { MQ, type Env, type Module } from './env';

const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));

/** Horizontal track tween for the current breakpoint, so nested triggers can follow it. */
const inTrack = (el: Element) => !!el.closest('[data-hscroll-track]');

/* ---------- horizontal pinned showcase ---------- */
const horizontal: Module = (env) => {
  const section = document.querySelector<HTMLElement>('[data-hscroll]');
  const track = section?.querySelector<HTMLElement>('[data-hscroll-track]');
  if (!section || !track) return;

  const mm = gsap.matchMedia();
  mm.add(`${MQ.desktop} and (prefers-reduced-motion: no-preference)`, () => {
    const distance = () => Math.max(0, track.scrollWidth - innerWidth);
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });
    env.hTween = tween;

    // Keyboard users: tabbing into a card scrolls the page to the matching position.
    const onFocus = (e: FocusEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('[data-card]');
      const st = tween.scrollTrigger;
      if (!card || !st) return;
      const d = distance();
      const x = Math.min(d, Math.max(0, card.offsetLeft - (innerWidth - card.offsetWidth) / 2));
      section.scrollLeft = 0; // focus can scroll the overflow container; undo it
      env.scrollTo(st.start + (d ? (x / d) * (st.end - st.start) : 0), { immediate: true });
    };
    track.addEventListener('focusin', onFocus);
    return () => { track.removeEventListener('focusin', onFocus); env.hTween = null; };
  });
  env.onDestroy(() => mm.revert());
};

/* ---------- split-text line reveals ---------- */
const splitReveal: Module = (env) => {
  $$('[data-split]').forEach((el) => {
    if (env.reduce) { el.style.visibility = 'visible'; return; }
    SplitText.create(el, {
      type: 'lines,words',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, {
          yPercent: 108,
          duration: 1.2,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: triggerFor(el, env, 'top 86%'),
        });
      },
    });
  });
};

/* ---------- scrubbed word-by-word statement ---------- */
const scrubWords: Module = (env) => {
  $$('[data-scrub-words]').forEach((el) => {
    if (env.reduce) return;
    const split = SplitText.create(el, { type: 'words' });
    gsap.fromTo(split.words, { opacity: 0.14 }, {
      opacity: 1,
      ease: 'none',
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: true },
    });
  });
};

/* ---------- highlighter marks that paint in as you read ---------- */
const marks: Module = (env) => {
  if (env.reduce) return;
  $$('[data-mark]').forEach((m) => {
    gsap.to(m, {
      backgroundSize: '100% 100%',
      ease: 'none',
      scrollTrigger: { trigger: m, start: 'top 75%', end: 'top 48%', scrub: true },
    });
  });
};

/* ---------- generic fade/rise reveals (batched for performance) ---------- */
const reveal: Module = (env) => {
  const els = $$('[data-reveal]');
  if (env.reduce) { gsap.set(els, { opacity: 1 }); return; }
  gsap.set(els, { y: 40 });
  ScrollTrigger.batch(els, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out', overwrite: true }),
  });
};

/* ---------- image clip/mask reveals ---------- */
const clip: Module = (env) => {
  $$('[data-clip]').forEach((el) => {
    if (env.reduce) { el.style.clipPath = 'none'; return; }
    const inner = el.querySelector('[data-pv]') ?? el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: triggerFor(el, env, 'top 88%', 'left 92%') });
    tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' });
    if (inner) tl.from(inner, { scale: 1.35, duration: 1.8, ease: 'expo.out' }, 0.1);
  });
};

/* ---------- parallax inside image frames ---------- */
const parallax: Module = (env) => {
  if (env.reduce) return;
  const mm = gsap.matchMedia();
  // Lighter amplitude on small screens; no horizontal-container variant there.
  mm.add({ desk: MQ.desktop, small: '(max-width: 1023px)' }, (c) => {
    const { desk } = c.conditions as { desk: boolean };
    $$('[data-parallax-img]').forEach((img) => {
      const frame = img.parentElement!;
      if (desk && inTrack(img) && env.hTween) {
        gsap.fromTo(img, { xPercent: -5 }, {
          xPercent: 5, ease: 'none',
          scrollTrigger: { trigger: frame, containerAnimation: env.hTween, start: 'left right', end: 'right left', scrub: true },
        });
      } else if (!frame.closest('[data-case-hero]')) {
        const amp = desk ? 7 : 4;
        gsap.fromTo(img, { yPercent: -amp }, {
          yPercent: amp, ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }
    });
  });
  env.onDestroy(() => mm.revert());
};

/* ---------- case hero: image recedes into an inset frame as you scroll ---------- */
const caseHero: Module = (env) => {
  const hero = document.querySelector<HTMLElement>('[data-case-hero]');
  if (!hero || env.reduce) return;
  const media = hero.querySelector('[data-case-media]');
  const title = hero.querySelector('.case__title');
  gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
    .to(media, { clipPath: 'inset(6% 4% 18% 4%)', ease: 'none' }, 0)
    .to(media!.querySelector('[data-pv]'), { yPercent: 12, ease: 'none' }, 0)
    .to(title, { yPercent: -40, opacity: 0, ease: 'none' }, 0);
};

/* ---------- process: pinned stacking cards ---------- */
const stackCards: Module = (env) => {
  const section = document.querySelector<HTMLElement>('[data-stack]');
  const stage = section?.querySelector<HTMLElement>('[data-stack-stage]');
  if (!section || !stage || env.reduce) return;
  const cards = $$('[data-stack-card]', stage);
  if (cards.length < 2) return;

  stage.classList.add('is-stacked');
  env.onDestroy(() => stage.classList.remove('is-stacked'));

  // Every card after the first waits below the fold, then slides up over the previous one,
  // which recedes (scale + dim) so the stack reads as depth.
  gsap.set(cards.slice(1), { yPercent: 115 });
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: stage,
      start: 'top top',
      end: () => `+=${innerHeight * (cards.length - 1) * 0.9}`,
      pin: true,
      scrub: 0.8,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });
  cards.slice(1).forEach((card, i) => {
    tl.to(card, { yPercent: 0, duration: 1 }, i)
      .fromTo(cards[i], { scale: 1, filter: 'brightness(1)' }, { scale: 0.92, filter: 'brightness(0.72)', duration: 1, immediateRender: false }, i);
  });
  // Titles inside each card get a small parallax lift as they arrive.
  cards.forEach((card, i) => {
    const title = card.querySelector('.step__title');
    if (i > 0 && title) tl.from(title, { yPercent: 40, duration: 1 }, i - 1);
  });
};

/* ---------- data bars (code footprint) ---------- */
const bars: Module = (env) => {
  const segs = $$('[data-bar-seg]');
  const lines = $$('[data-bar-line]');
  const cols = $$('[data-bar-col]');
  if (env.reduce || (!segs.length && !cols.length)) return;
  if (segs.length) {
    gsap.from(segs, {
      scaleX: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08,
      scrollTrigger: { trigger: segs[0].parentElement, start: 'top 85%', once: true },
    });
  }
  if (lines.length) {
    gsap.from(lines, {
      scaleX: 0, duration: 1.4, ease: 'expo.out', stagger: 0.06,
      scrollTrigger: { trigger: lines[0].closest('ul'), start: 'top 85%', once: true },
    });
  }
  if (cols.length) {
    gsap.from(cols, {
      scaleY: 0, duration: 1.4, ease: 'expo.out', stagger: 0.12,
      scrollTrigger: { trigger: cols[0].closest('.fp__cols'), start: 'top 85%', once: true },
    });
  }
};

/* ---------- order flow: steps light up one after another ---------- */
const flow: Module = (env) => {
  const steps = $$('[data-flow-step]');
  if (!steps.length || env.reduce) return;
  gsap.from(steps, {
    autoAlpha: 0, x: -30, scale: 0.9, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.12,
    scrollTrigger: { trigger: steps[0].parentElement, start: 'top 85%', once: true },
  });
};

/* ---------- counters ---------- */
const counters: Module = (env) => {
  if (env.reduce) return;
  $$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const pad = el.textContent!.trim().length;
    const o = { v: 0 };
    gsap.to(o, {
      v: end, duration: 2, ease: 'expo.out',
      onUpdate: () => { el.textContent = String(Math.round(o.v)).padStart(pad, '0'); },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
};

/* ---------- scroll progress indicator ---------- */
const progress: Module = () => {
  const bar = document.querySelector<HTMLElement>('[data-progress]');
  const num = document.querySelector<HTMLElement>('[data-progress-num]');
  if (!bar) return;
  const setBar = gsap.quickSetter(bar, 'scaleY');
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      setBar(self.progress);
      if (num) num.textContent = String(Math.round(self.progress * 100)).padStart(2, '0');
    },
  });
};

/* ---------- footer revealed from beneath the page ---------- */
const footer: Module = (env) => {
  const foot = document.querySelector<HTMLElement>('[data-footer]');
  const main = document.querySelector<HTMLElement>('main');
  if (!foot || !main) return;

  const sync = () => document.documentElement.style.setProperty('--footer-h', `${foot.offsetHeight}px`);
  sync();
  const ro = new ResizeObserver(() => { sync(); ScrollTrigger.refresh(); });
  ro.observe(foot);
  env.onDestroy(() => ro.disconnect());

  // Nav and progress switch to dark ink once the lilac footer sits beneath them.
  ScrollTrigger.create({
    trigger: main,
    start: () => `bottom ${parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72}px`,
    onEnter: () => env.html.classList.add('nav-dark'),
    onLeaveBack: () => env.html.classList.remove('nav-dark'),
  });

  // A fixed footer never scrolls into view by itself: bring it in for keyboard users.
  const onFocus = () => env.scrollTo('bottom');
  foot.addEventListener('focusin', onFocus);
  env.onDestroy(() => foot.removeEventListener('focusin', onFocus));

  if (env.reduce) return;
  gsap.timeline({
    scrollTrigger: { trigger: main, start: 'bottom bottom', end: () => `+=${foot.offsetHeight}`, scrub: true, invalidateOnRefresh: true },
  })
    .fromTo(foot.querySelector('[data-footer-inner]'), { yPercent: 35 }, { yPercent: 0, ease: 'none' }, 0)
    .fromTo($$('[data-footer-line]', foot), { yPercent: 60, opacity: 0.2 }, { yPercent: 0, opacity: 1, ease: 'none', stagger: 0.1 }, 0);
};

/* ---------- next-project bar on case studies ---------- */
const nextBar: Module = (env) => {
  const bar = document.querySelector('[data-next-bar]');
  if (!bar || env.reduce) return;
  gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: bar, start: 'top bottom', end: 'top 40%', scrub: true } });
};

/** Picks a vertical trigger, or a containerAnimation trigger for elements inside the horizontal track. */
function triggerFor(el: Element, env: Env, start = 'top 85%', hStart = 'left 90%'): ScrollTrigger.Vars {
  if (inTrack(el) && env.hTween && matchMedia(MQ.desktop).matches) {
    return { trigger: el, containerAnimation: env.hTween, start: hStart, toggleActions: 'play none none none' };
  }
  return { trigger: el, start, toggleActions: 'play none none none' };
}

// Order matters: the horizontal tween must exist before nested triggers reference it.
// Pins are created in page order (process, then work) so spacing is measured correctly.
export const scrollModules: Module[] = [stackCards, horizontal, splitReveal, scrubWords, marks, reveal, clip, parallax, caseHero, bars, flow, counters, progress, footer, nextBar];
