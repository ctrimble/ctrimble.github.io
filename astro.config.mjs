// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://xiantrimble.com',
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      defaultColor: 'light-dark()',
    },
  },
});
