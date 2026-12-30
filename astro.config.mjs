import { defineConfig } from 'astro/config';

// While the site is a preview it lives at https://emilepatry.github.io/chthc.org/.
// When the domain moves, set the PRODUCTION repository variable to "true" (see README).
const production = process.env.PRODUCTION === 'true';

export default defineConfig({
  site: production ? 'https://chthc.org' : 'https://emilepatry.github.io',
  base: production ? '/' : '/chthc.org/',
  // /mission is written as mission.html, so page addresses match the old site (no trailing slash).
  build: { format: 'file' },
  trailingSlash: 'never',
});
