import { getCollection } from 'astro:content';

export const site = {
  title: 'Christian Trimble',
  subtitle: 'A series of not so random ones and zeros.',
  fullName: 'Christian Thomas Trimble',
  url: 'https://xiantrimble.com',
  github: 'https://github.com/ctrimble',
};

/** Posts, newest first. The address comes from the file name, 2014-03-23-installing-asmifier.md. */
export async function getPosts() {
  const posts = await getCollection('posts', (post) => post.data.published);
  return posts
    .map((post) => {
      const match = post.id.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
      if (!match) throw new Error(`Name the post YYYY-MM-DD-title.md: ${post.id}`);
      const [, year, month, day, slug] = match;
      return { post, year, month, day, slug, path: `/blog/${year}/${month}/${day}/${slug}/`, ...post.data };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

export const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/** Each category's address, name and posts, by name. */
export async function getCategories() {
  const found = new Map<string, { slug: string; name: string; posts: Awaited<ReturnType<typeof getPosts>> }>();
  for (const post of await getPosts()) {
    for (const name of post.categories) {
      const slug = slugify(name);
      if (!found.has(slug)) found.set(slug, { slug, name, posts: [] });
      found.get(slug)!.posts.push(post);
    }
  }
  return [...found.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export const longDate = (date: Date) =>
  date.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'America/Phoenix' });
