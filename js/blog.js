const main = document.querySelector('main');
const get = url => fetch(url).then(res => res.ok ? res : Promise.reject());
const byline = post => `<time>${post.date} · ${post.author}</time>`;

const show = async () => {
  const posts = (await (await get('posts.json')).json()).sort((a, b) => b.date.localeCompare(a.date));
  const post = posts.find(p => p.slug === location.hash.slice(1));
  main.innerHTML = post
    ? `<article class="prose"><h1>${post.title}</h1>${byline(post)}${marked.parse(await (await get(`posts/${post.slug}.md`)).text())}<a href="blog.html">← Blog</a></article>`
    : `<h1>Blog</h1>${posts.map(p => `<article><h2><a href="#${p.slug}">${p.title}</a></h2>${byline(p)}</article>`).join('')}`;
  scrollTo(0, 0);
};

addEventListener('hashchange', show);
show();
