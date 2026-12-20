import type { gsap } from 'gsap';
import type Lenis from 'lenis';

export const MQ = {
  desktop: '(min-width: 1024px)',
  touchOrSmall: '(max-width: 1023px), (hover: none)',
  fine: '(hover: hover) and (pointer: fine)',
  reduce: '(prefers-reduced-motion: reduce)',
} as const;

/** True when the current page is in Spanish (<html lang="es">). */
export const isEs = () => document.documentElement.lang === 'es';

export interface Env {
  html: HTMLElement;
  page: string;
  lenis: Lenis | null;
  reduce: boolean;
  fine: boolean;
  desktop: boolean;
  /** Cleanups registered by modules for non-GSAP resources (listeners, observers). */
  onDestroy: (fn: () => void) => void;
  /** Horizontal scroll tween, shared so nested triggers can use containerAnimation. */
  hTween?: gsap.core.Tween | null;
  scrollTo: (target: number | string | HTMLElement, opts?: { immediate?: boolean }) => void;
}

export type Module = (env: Env) => void;
