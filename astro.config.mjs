import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://elachiri.com',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
});
