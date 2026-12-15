# Honne Research

- `index.html` Manifesto
- `members.html` Members and supporters
- `contact.html` Contact
- `blog.html` Blog, not linked in the menu yet
- `css/style.css`
- `js/blog.js`
- `posts/` one Markdown file per post
- `posts.json` list of posts

## How to publish a post

No install needed, everything happens on github.com.

1. Write the post in Markdown and name it with a short slug, lowercase with dashes, e.g. `my-first-post.md`.
2. Open the `posts/` folder, click **Add file → Upload files**, upload it and click **Commit changes**.
3. Open `posts.json`, click the pencil icon and add a line for the post, with a comma after the previous one:
   ```json
   {"slug":"my-first-post","title":"My first post","date":"2026-12-11","author":"Your Name"}
   ```
   `slug` is the file name without `.md`; `date` is `YYYY-MM-DD`.
4. Click **Commit changes**. The post is online in a minute or two.

## How to turn the Blog on

In `index.html`, `members.html`, `contact.html` and `blog.html`, add `<a href="blog.html">Blog</a>` after the Contact link inside `<nav>`. In `blog.html` write it as `<a href="blog.html" aria-current="page">Blog</a>`.
