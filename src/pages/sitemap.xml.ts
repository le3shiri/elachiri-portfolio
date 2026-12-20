import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { routes, agenciesPath } from '../i18n/routes';

// Static sitemap, generated at build time from the page list and case studies, in both languages.
export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://elachiri.com/').replace(/\/$/, '');
  const slash = (p: string) => (p.endsWith('/') ? p : `${p}/`);
  const paths = (['en', 'es'] as const).flatMap((lang) => {
    const r = routes[lang];
    return [r.home, r.work, r.about, r.lab, r.contact, ...projects.map((p) => r.caseStudy(p.slug))];
  });
  paths.push(agenciesPath);
  const today = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${base}${slash(p)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
