import { site, type getPosts } from './site';

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The ids stay as the first version of this site wrote them, with http and no closing slash,
// so that feed readers don't take the old posts for new ones.
const id = (path: string) => `http://xiantrimble.com${path}`;

export function feed(path: string, posts: Awaited<ReturnType<typeof getPosts>>) {
  const entries = posts.map((post) => {
    const html = (post.post.rendered?.html ?? '').replace(/(href|src)="\//g, `$1="${site.url}/`);
    return `  <entry>
    <title>${escape(post.title)}</title>
    <link href="${site.url}${post.path}"/>
    <id>${id(post.path.slice(0, -1))}</id>
    <updated>${post.date.toISOString()}</updated>
    <content type="html">${escape(html)}</content>
  </entry>`;
  });
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escape(site.title)}</title>
  <subtitle>${escape(site.subtitle)}</subtitle>
  <link href="${site.url}${path}" rel="self"/>
  <link href="${site.url}/"/>
  <updated>${(posts[0]?.date ?? new Date(0)).toISOString()}</updated>
  <id>${id('/')}</id>
  <author><name>${escape(site.title)}</name></author>
${entries.join('\n')}
</feed>
`;
  return new Response(xml, { headers: { 'content-type': 'application/atom+xml; charset=utf-8' } });
}
