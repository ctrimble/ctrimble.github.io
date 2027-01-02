// Checks the built site: node scripts/test.mjs, after npm run build.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const read = (path) => readFileSync(join(dist, path), 'utf8');
const isFile = (path) => existsSync(join(dist, path)) && statSync(join(dist, path)).isFile();
const served = (path) => isFile(path) || isFile(join(path, 'index.html'));

// Every address that the first version of this site had, from 2014. Other sites link to these.
const categories = ['asm', 'bytecode', 'java-8', 'noise', 'signal'];
const old = [
  '/', '/atom.xml', '/sitemap.xml', '/robots.txt', '/favicon.png',
  '/blog/2014/02/27/welcome/', '/blog/2014/03/23/installing-asmifier/', '/blog/archives/',
  ...categories.flatMap((name) => [`/blog/categories/${name}/`, `/blog/categories/${name}/atom.xml`]),
  ...['HelloWorld.java', 'HelloWorldDump.java', 'install-asmifier.sh'].map((name) => `/downloads/code/asm/${name}`),
];
for (const path of old) assert(served(path), `${path} is gone`);

// The domain, and every project site under it, depends on this file or the same setting on GitHub.
assert.equal(read('CNAME').trim(), 'xiantrimble.com');

// A folder here would hide the site of a project with the same name.
const projects = ['combinatorics', 'xon', 'chlorine', 'schemason'];
for (const name of [...projects, 'discfs', 'neon']) assert(!existsSync(join(dist, name)), `/${name} belongs to a project`);

// The addresses that Schemason had before lead to the one it has now.
const moved = ['schema-bindery/index.html', 'patterson/index.html'];
for (const page of moved) assert.match(read(page), /http-equiv="refresh" content="0;\s*url=[^"]*\/schemason\/"/, `${page} doesn't forward`);

// Links inside the site lead somewhere, and the ones to its own domain use https.
const pages = readdirSync(dist, { recursive: true }).filter((name) => name.endsWith('.html'));
for (const page of pages) {
  const html = read(page);
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"#]*)/g)) {
    assert(served(link) || projects.some((name) => link === `/${name}/`), `${page} links to ${link}`);
  }
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert(html.includes(`id="${id}"`), `${page} links to #${id}`);
  assert(!html.includes('http://xiantrimble.com'), `${page} links to xiantrimble.com without https`);
}

// Every page has a link preview with a picture that is there, and the article has its own.
for (const page of pages.filter((name) => !moved.includes(name))) {
  const image = read(page).match(/property="og:image" content="https:\/\/xiantrimble\.com(\/[^"]+)"/)?.[1];
  assert(image && isFile(image), `${page} has no picture for link previews`);
}
assert(read('blog/2014/03/23/installing-asmifier/index.html').includes('/cards/installing-asmifier.png'));

// Feed readers know the old posts by these, http and all.
for (const id of ['2014/02/27/welcome', '2014/03/23/installing-asmifier']) {
  assert(read('atom.xml').includes(`<id>http://xiantrimble.com/blog/${id}</id>`), `the feed has a new id for ${id}`);
}

// The article shows the same code as its downloads.
const article = readFileSync(new URL('../src/content/posts/2014-03-23-installing-asmifier.md', import.meta.url), 'utf8');
for (const name of ['HelloWorld', 'HelloWorldDump']) assert(article.includes(read(`downloads/code/asm/${name}.java`).trimEnd()), name);

// The title from 2014 is a surprise: nothing gives it away before the click.
for (const file of readdirSync(dist, { recursive: true }).filter((name) => /\.(html|xml|css|svg)$/.test(name))) {
  assert(!/Lisbon/.test(read(file)), `${file} gives the old title away`);
}

// The places of the name and the old title, as Java Combinatorics itself gives them.
for (const number of ['975,695,076,195,840,000', '144,408,210,625,662,427', '549,178,827,286,083,983']) assert(read('index.html').includes(number), number);

console.log(`${old.length} old addresses and the links on ${pages.length} pages work`);
