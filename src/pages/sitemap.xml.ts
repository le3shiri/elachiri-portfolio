import type { APIRoute } from 'astro';
import { projects } from '../data/projects';

// Static sitemap, generated at build time from the page list and case studies.
export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://elachiri.com/').replace(/\/$/, '');
  const paths = ['/', '/work/', '/about/', '/lab/', '/contact/', '/es/', ...projects.map((p) => `/work/${p.slug}/`)];
  const today = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${base}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
