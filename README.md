# Honne Research

The site is built with [Astro](https://astro.build) and published to https://honneresearch.com by GitHub Actions on every push to `main`.

- `src/pages/index.astro` Home and mission statement
- `src/figures/landscape.js` Home illustration and ripples
- `src/pages/our-research.astro` Research areas and the diagram in `src/figures/Hierarchy.astro`
- `src/pages/manifesto.astro` Manifesto
- `src/pages/members.astro` Members and supporters
- `src/pages/contact.astro` Contact
- `src/pages/404.astro` Page not found
- `src/pages/blog/` Blog, turned off for now
- `src/layouts/Base.astro` shared metadata and navigation, plus the footer on internal pages
- `src/styles/style.css`
- `src/site.js` switch for the blog
- `posts/` one Markdown file per post
- `public/` files copied as they are: images, `CNAME`, `robots.txt`

Every page gives the layout a title and a description. The layout writes the meta tags, the canonical URL and the Open Graph tags from them; the sitemap is generated at build time.

## How to edit a page

Edit the file on github.com and click **Commit changes**. The site is online in a minute or two.

## How to preview on your computer

With [Node.js](https://nodejs.org) 22 or later:

```sh
npm install
npm run dev
```

`npm run build` writes the site to `dist/`.

## How to publish a post

No install needed, everything happens on github.com.

1. Write the post in Markdown and name it with a short slug, lowercase with dashes, e.g. `my-first-post.md`. The file name is the address of the post: `/blog/my-first-post`.
2. Start the file with these lines:
   ```md
   ---
   title: "My first post"
   date: 2026-12-11
   author: Your Name
   ---
   ```
   `date` is `YYYY-MM-DD`. An optional `description:` line sets the text shown by search engines.
3. Open the `posts/` folder, click **Add file → Upload files**, upload it and click **Commit changes**.

## How to turn the Blog on

In `src/site.js` change `blog = false` to `blog = true`. This adds the Blog link to the menu and publishes `/blog` and every post.

## Changes

- The home page keeps the mission and section links above a dotted landscape. The split sun echoes the Honne logo. The water ripples briefly on arrival and responds to pointer, touch and keyboard input. Reduced motion keeps the scene still. Without JavaScript, the logo appears in its place.
- The site serves [Newsreader](https://fonts.google.com/specimen/Newsreader) locally so the home page can display its text and diagrams even when Google Fonts is blocked. The regular and italic Latin variable fonts and their [licence](public/fonts/OFL.txt) are in `public/fonts/`.
