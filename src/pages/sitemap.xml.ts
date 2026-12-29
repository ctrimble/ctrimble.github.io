import { getCategories, getPosts, site } from '../lib/site';

export const GET = async () => {
  const paths = [
    '/',
    '/long-tail/',
    '/blog/archives/',
    ...(await getPosts()).map((post) => post.path),
    ...(await getCategories()).map(({ slug }) => `/blog/categories/${slug}/`),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join('\n')}
</urlset>
`);
};
