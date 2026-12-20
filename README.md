# Elachiri: portfolio

The personal portfolio of Mohamed Aymane El Achiri. It's a static Astro site with GSAP as the only animation engine and Lenis for smooth scrolling.

```
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
```

## Concept

**"Lit by hand."** The name ELACHIRI is drawn in lilac outline, and an orange spotlight follows the pointer (or sweeps on its own on touch screens) to light it up. A rotating orange badge, crossing marquee tapes that react to scroll speed, highlighter marks in the statement, and coloured plates behind every project card carry the same idea through the page. The footer turns the page lilac.

Palette: blue nuit `#141B3C` (background), lilas `#C9B8F5`, orange `#FF7A2F`. Each case study takes one of the two accents from `tone` in the data file.

Type: Archivo (variable width axis: expanded for display, condensed for prose), Instrument Serif italic for accents, and JetBrains Mono for metadata.

## Pages

| Route | What it does |
|---|---|
| `/` | Hero spotlight, tapes, statement, pinned process cards, horizontal selected work, doors to the other pages |
| `/work` | All case studies with filters (business software / websites) and a grid ↔ list switch animated with GSAP Flip, plus the archive with hover previews |
| `/work/[slug]` | Case studies (the intranet one has the long-form story) |
| `/about` | Story, approach, Ladrissi experience, languages, GitHub code footprint, stack filter |
| `/lab` | Type-and-light toy: type a word, change width and weight axes, light size, colours, shuffle and wave |
| `/contact` | Brief builder: pick what you need and it writes a ready-to-send email (mailto, nothing stored), plus copy buttons |
| `/es/`, `/es/proyectos`, `/es/proyectos/[slug]`, `/es/sobre-mi`, `/es/lab`, `/es/contacto` | Full Spanish version of every page above. The nav switch (EN / ES) goes to the same page in the other language, and each page has `hreflang` links to its twin |
| `/es/agencias` | Spanish page for web agencies: services, ways to collaborate (per project, per week, white label), way of working, real projects and contact. Spanish only |

Everywhere: **Ctrl/⌘ + K** opens a command palette (pages, case studies, sections, copy email, download CV, open GitHub), in the page language.

## Structure

```
src/data/projects.ts        all content (verified against GitHub, see header comment)
src/data/projects.es.ts     Spanish text for every project, merged over projects.ts by getProjects(lang)
src/i18n/routes.ts          English and Spanish paths, and the hreflang pairs for each page
src/layouts/Base.astro      head/SEO, nav, menu, cursor, preloader, shutter, footer
src/components/ProjectVisual.astro   real screenshot or a crafted typographic visual
src/views/*.astro           each page's markup, with a lang prop ('en' or 'es')
src/pages/                  thin wrappers: /… renders a view in English, /es/… in Spanish
src/scripts/motion/
  env.ts       shared types + media queries
  core.ts      boot: plugins, Lenis <-> ScrollTrigger sync, one gsap.context, destroy()
  intro.ts     preloader, shutter in/out, Flip card -> case transition, page entrance
  scroll.ts    data-attribute scroll modules (matchMedia-aware)
  interact.ts  menu, link router, cursor, magnetic, hover preview, beam, marquee, Flip filter
```

### Motion vocabulary (data-attributes)

| Attribute | Behaviour |
|---|---|
| `data-split` | SplitText line reveal (masked, auto re-split on resize) |
| `data-scrub-words` | word-by-word opacity scrubbed by scroll |
| `data-reveal` | batched fade/rise |
| `data-clip` | clip-path mask reveal with inner scale |
| `data-parallax-img` | parallax inside its frame (horizontal-aware) |
| `data-hscroll` / `-track` | pinned horizontal showcase (desktop only) |
| `data-count` | number counter |
| `data-magnetic` | magnetic hover (fine pointers only) |
| `data-cursor="view|open"` + `data-cursor-text` | contextual cursor state |
| `data-flip-link` | card image grows to full screen (GSAP Flip) before navigating |
| `data-preview` | archive row hover preview image |
| `data-hero-name|first|line|meta` | page-entrance choreography |

### Accessibility and performance

- `prefers-reduced-motion`: no Lenis, no preloader or transitions, and content is shown as-is.
- Content is real HTML. Hidden start states apply only under `html.js.motion`, and a 5-second failsafe reveals everything if the bundle fails.
- Touch and small screens: no custom cursor, no magnetic effects or hover previews, and the work section stacks vertically. Lenis leaves touch scrolling native.
- The menu sets `inert` on the page, closes with Escape and returns focus. Tabbing into the pinned cards scrolls them into view. Focusing the fixed footer scrolls to it.
- Animations use transforms, opacity and clip-path. ScrollTriggers and listeners are all reverted by `destroy()`.

## Content rules

Every project fact comes from the public repositories or the live deployments. Before adding a project, check the README, `package.json` and contributors. Don't add clients, metrics or roles that can't be verified.

Screenshots in `public/work/` were captured from the live sites. Re-capture them when a site changes. Uryce has no public repository: its case study uses only what uryce.com shows publicly, plus its stack (Laravel, PHP 8.3, Vite), confirmed by the author.

## Deploying

See [DEPLOY.md](DEPLOY.md): a GitHub Action builds the site and publishes it to the `hostinger` branch, which Hostinger pulls into `public_html`.

## Before deploying

- The domain is set to `https://elachiri.com` (`astro.config.mjs` and the JSON-LD in `index.astro`).
- Contact details, city and time zone live in `src/data/site.ts`. The Ladrissi experience and languages come from the previous elachiri.com (`Experience.astro`).
- The Projecteur LOGO intranet case study (`story` in `projects.ts`) is built from the `projecteurmngmnt` README. Fiscal and bank identifiers from that README are left out on purpose.
