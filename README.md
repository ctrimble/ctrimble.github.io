# xiantrimble.com

An overview of Christian Trimble's open source projects, and a few articles. Built with
[Astro](https://astro.build). The only script is behind the name on the home page.

```sh
npm install
npm run dev      # http://localhost:4321/
npm run build    # into dist/
npm test         # checks the old addresses and the links in dist/
```

Needs Node 22.12 or later. A push to `develop` publishes the site.

## Change the projects

- The featured ones are in `src/pages/index.astro`. The page has two sets: the second one waits in a
  template at the end, for whoever clicks the name.
- The themes on the home page and the lists on the long tail page are in `src/lib/projects.ts`, one line each.

## Write an article

Add a Markdown file to `src/content/posts`, named for its date and address, like
`2027-01-15-my-title.md`. The archive, the categories, the feeds and the link on the home page
follow by themselves. `published: false` keeps it off the site.

```yaml
---
title: "My title"
date: 2027-01-15 08:00:00 -0700
categories: [Java]
---
```

## Keep these

- **`public/CNAME`**, and the same domain in the repository's Pages settings. The project sites, like
  `/combinatorics/` and `/xon/`, are served under it.
- **The addresses from 2014.** `npm test` has the list.

## Link previews

`node scripts/cards.mjs` draws the pictures that link previews show, `public/cards`, from the drawings in
`scripts/cards`. An article gets its own when the picture is named like its address, such as
`my-title.png`. Apps remember a picture by its address, so give a changed one a new name.
