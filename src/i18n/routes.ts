/** Site languages and the address of every page in each of them. */
export type Lang = 'en' | 'es';

export interface Routes {
  home: string;
  work: string;
  about: string;
  lab: string;
  contact: string;
  caseStudy: (slug: string) => string;
}

export const routes: Record<Lang, Routes> = {
  en: {
    home: '/',
    work: '/work',
    about: '/about',
    lab: '/lab',
    contact: '/contact',
    caseStudy: (slug) => `/work/${slug}`,
  },
  es: {
    home: '/es/',
    work: '/es/proyectos',
    about: '/es/sobre-mi',
    lab: '/es/lab',
    contact: '/es/contacto',
    caseStudy: (slug) => `/es/proyectos/${slug}`,
  },
};

/** Spanish page for web agencies. It has no English twin. */
export const agenciesPath = '/es/agencias';

type PageKey = Exclude<keyof Routes, 'caseStudy'>;

/** The same page in both languages, for hreflang links and the language switch. */
export const alternatesFor = (key: PageKey | { slug: string }) =>
  typeof key === 'string'
    ? { en: routes.en[key], es: routes.es[key] }
    : { en: routes.en.caseStudy(key.slug), es: routes.es.caseStudy(key.slug) };

/** Pick the string for the current language. */
export const pick = <T>(lang: Lang, value: { en: T; es: T }): T => value[lang];
