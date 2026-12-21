# Honne Research

The site is built with [Astro](https://astro.build) and published to https://honneresearch.com by GitHub Actions on every push to `main`.

- `src/pages/index.astro` Home and section links
- `src/figures/landscape.js` Home illustration and ripples
- `src/pages/our-research.astro` Research areas and the diagram in `src/figures/Hierarchy.astro`
- `src/pages/manifesto.astro` Mission and manifesto
- `src/pages/members.astro` Members and supporters
- `src/pages/contact.astro` Contact
- `src/pages/404.astro` Page not found
- `src/pages/blog/` Blog, turned off for now
- `src/layouts/Base.astro` shared metadata and navigation, plus the footer on internal pages
- `src/previews/` 1200 × 630 PNG images for sharing links. Match the file name to the page slug, e.g. `manifesto.png`. Pages without their own image use `home.png`.
- `src/styles/style.css`
- `src/site.js` mission statement, research summary and blog switch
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

- On phones and touch screens, the home page draws extra rows of water below the visible area for floating browser controls. The sun and mountains stay in place as the toolbar changes height.
- The header logo now uses 29 rows of dots sampled from the home page sun. The sharing images and larger icons use a denser grid. The 16-pixel icon keeps its wider spacing so the central gap stays clear.
- Below 40rem, the research diagram shows the central graphic and the three Audience Effect examples. The full lists remain in the screen reader caption at every width.
- The mission connects human control to whose interests AI decisions serve. The Manifesto now introduces hidden favouritism and evaluation awareness together and closes with the goal of honesty by design.
- Each section has its own sharing image with the home page landscape. Astro gives updated images new URLs. The original `/images/og.jpg` address still serves the landscape for older links. The small tab icons use the split sun alone so the central gap stays visible at 16 pixels.
- The mission now opens the Manifesto so the home page shows only the section links and the landscape. The first paragraph also supplies the home page description.
- The [split sun](public/images/sun.svg), ivory paper and dotted blue [ridges](public/images/ridges.svg) tie the internal pages to the home page. The tab icons and sharing preview use the same sun.
- The sun uses at least two dots on each side of its central gap to keep its edge smooth across screen sizes. The water ripples briefly on arrival and responds to pointer, touch and keyboard input. Reduced motion keeps the scene still. Without JavaScript, the logo appears in its place.
- The site serves [Newsreader](https://fonts.google.com/specimen/Newsreader) locally so the home page can display its text and diagrams even when Google Fonts is blocked. The regular and italic Latin variable fonts and their [licence](public/fonts/OFL.txt) are in `public/fonts/`.
