// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import { hasProof } from './src/config/credentials.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://teamgventurez.com',
  // The credentials page stays out of the sitemap until it has something real to show (see src/config/credentials.mjs).
  integrations: [sitemap({ filter: (page) => hasProof || !/\/credentials\/?$/.test(page) })],
});