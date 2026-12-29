import type { APIRoute } from 'astro';
import { getCategories } from '../../../../lib/site';
import { feed } from '../../../../lib/feed';

export const getStaticPaths = async () =>
  (await getCategories()).map(({ slug, posts }) => ({ params: { category: slug }, props: { posts } }));

export const GET: APIRoute = ({ params, props }) =>
  feed(`/blog/categories/${params.category}/atom.xml`, props.posts);
