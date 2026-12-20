/** Personal details used across every page. Change them here only. */
export const site = {
  name: 'Mohamed Aymane El Achiri',
  role: 'Full-stack developer',
  city: 'Barcelona',
  region: 'Catalonia',
  country: 'ES',
  timeZone: 'Europe/Madrid',
  email: 'mohamedaymaneelachiri@gmail.com',
  phone: { display: '+34 641 649 251', href: 'tel:+34641649251' },
  github: 'https://github.com/le3shiri',
  cv: '/cv-mohamed-aymane-el-achiri.pdf',
  url: 'https://elachiri.com',
};

export const jsonLdPerson = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  telephone: '+34641649251',
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: site.country },
  knowsLanguage: ['ar', 'fr', 'en', 'es'],
  sameAs: [site.github],
  knowsAbout: ['Laravel', 'PHP', 'Next.js', 'TypeScript', 'React', 'MySQL'],
};
