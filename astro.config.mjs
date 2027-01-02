// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://xiantrimble.com',
  trailingSlash: 'always',
  // Names that Schemason had before.
  redirects: {
    '/schema-bindery/': '/schemason/',
    '/patterson/': '/schemason/',
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      defaultColor: 'light-dark()',
    },
  },
});
