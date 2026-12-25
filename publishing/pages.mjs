import MarkdownIt from 'markdown-it';
import { parse } from 'yaml';

export const site = 'https://md-abir.vercel.app';
export const escape = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const markdown = new MarkdownIt({ html: false, typographer: true });
const projects = {
    ryogas: 'RyoGas', 'ielts-anywhere': 'IELTS Anywhere', med: 'MED — Microexpressions',
    'project-vetting': 'Project Vetting', invoxai: 'InvoxAI'
};

export function readPost(slug, source) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw Error('Use a lowercase, hyphenated slug.');
    const match = source.replaceAll('\r\n', '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]+)$/);
    if (!match) throw Error(slug + ' needs YAML front matter followed by Markdown.');
    const data = parse(match[1]);
    for (const [key, limit] of Object.entries({title: 120, description: 300, category: 36})) {
        if (typeof data?.[key] !== 'string' || !data[key].trim() || data[key].length > limit)
            throw Error(slug + ' needs ' + key + ' (1–' + limit + ' characters).');
    }
    const {title, category, description, date, project} = data;
    if (project && !Object.hasOwn(projects, project)) throw Error('Unknown related project in ' + slug);
    const body = match[2].trim();
    if (!body) throw Error('Empty article: ' + slug);
    const tokens = markdown.parse(body, {});
    const toc = [];
    for (const [index, token] of tokens.entries()) {
        if (token.type !== 'heading_open') continue;
        if (token.tag === 'h1') throw Error('Use ## for sections. The title is already your H1.');
        if (token.tag === 'h2') {
            toc.push(tokens[index + 1].content);
            token.attrSet('id', 'part-' + toc.length);
        }
    }
    const html = markdown.renderer.render(tokens, markdown.options, {});
    const minutes = Math.max(1, Math.ceil(body.split(/\s+/).length / 220));
    return {slug, title, category, description, project, date, html, toc, minutes, url: site + '/blog/' + slug};
}

function shell({title, description, url, image, body, preview, article}) {
    const base = article ? '../' : '';
    const schema = {
        '@context':'https://schema.org', '@type':article ? 'BlogPosting' : 'Blog',
        url, headline:title, description, image, datePublished:article?.date,
        author:{'@type':'Person', name:'Md Abir', '@id':site + '/#person', url:site + '/'}
    };
    return `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(title)} | Md Abir</title>
    <meta name="description" content="${escape(description)}">
    <meta name="author" content="Md Abir">
    ${preview ? '<meta name="robots" content="noindex,nofollow">' : `<link rel="canonical" href="${url}">
    <meta property="og:url" content="${url}">
    <meta property="og:type" content="${article ? 'article' : 'website'}">
    <meta property="og:title" content="${escape(title)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:alt" content="${escape(title)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="${image}">
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`}
    <link rel="alternate" type="application/rss+xml" href="${base}feed.xml" title="Md Abir — Blog">
    <link rel="icon" href="${base}assets/favicon.svg">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&amp;family=Manrope:wght@400;500;600;700;800&amp;display=swap">
    <link rel="stylesheet" href="${base}css/styles.css">
    <link rel="stylesheet" href="${base}css/blog.css">
</head>
<body class="article-page">
    <a class="skip-link" href="#reading">Skip to content</a>
    <header class="article-header">
        <nav class="shell article-nav" aria-label="Blog navigation">
            <a class="wordmark" href="${base}index.html" aria-label="Md Abir home">MA<i></i></a>
            <a class="article-back" href="${article ? '../blog.html' : 'index.html'}">${article ? 'All articles' : 'Back to portfolio'} ↗</a>
        </nav>
    </header>
    <main id="reading">${body}</main>
    <footer class="site-footer"><div class="shell footer-grid">
        <a href="${base}index.html">Md Abir</a><a href="${base}feed.xml">RSS feed</a><a href="${base}index.html#contact">Contact ↗</a>
    </div></footer>
    <script src="${base}js/blog.js"></script>
</body>
</html>
`;
}

function meta(post) {
    const date = post.date ? new Date(post.date).toLocaleDateString('en-GB', {dateStyle:'medium',timeZone:'UTC'}) : 'Draft';
    return `<span class="byline">${escape(post.category)} · ${date} · ${post.minutes} min read</span>`;
}

function row(post, cover = false) {
    return `<a class="post-row${cover ? ' lead-post' : ''}" href="blog/${post.slug}.html">
        ${cover ? `<img src="blog/${post.slug}.png" width="1200" height="630" alt="">` : ''}
        <div>${meta(post)}<h2>${escape(post.title)}</h2><p>${escape(post.description)}</p></div>
        <span aria-hidden="true">↗</span></a>`;
}

export function blog(posts) {
    const description = 'I write about AI automation, interface design and the decisions behind my projects.';
    return shell({title:'Blog', description, url:site+'/blog', image:site+'/blog/index-card.png', body:`
    <div class="shell blog-index">
        <div class="blog-heading"><h1>Blog</h1><a class="text-link" href="feed.xml">RSS feed ↗</a></div>
        <p>${description}</p>
        ${posts.length ? posts.map((p,i) => row(p,i===0)).join('\n') : `<section class="blog-empty">
            <div><p class="section-number">From the project archive</p>
            <h2>While I work on my first article</h2>
            <p>Explore how an invoice reviewer can spot a calculation error before it reaches SAP.</p>
            <a class="text-link" href="work/invoxai.html">Read the InvoxAI case study →</a></div>
            <img src="assets/work/invoxai.webp" width="512" height="368" alt="">
        </section>`}
    </div>`});
}

export function latest(posts) {
    if (!posts.length) return '';
    return `<section class="shell latest-posts" aria-labelledby="latest-title">
        <div class="blog-heading"><h2 id="latest-title">Latest articles</h2><a class="text-link" href="blog.html">All articles →</a></div>
        ${posts.slice(0,3).map(post=>row(post).replace('<h2>','<h3>').replace('</h2>','</h3>')).join('\n')}
    </section>`;
}

export function article(post, preview = false) {
    const {title, description, url, slug, project, toc} = post;
    const link = encodeURIComponent(url);
    const sharing = preview ? `<p>Sharing is disabled for drafts.</p><a href="${slug}.png">Preview social card ↗</a>` :
        `<div class="share-links">
            <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/sharing/share-offsite/?url=${link}">LinkedIn ↗</a>
            <a target="_blank" rel="noopener noreferrer" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&amp;url=${link}">X ↗</a>
            <button hidden id="native-share">Share…</button>
            <button hidden id="copy-url">Copy link</button>
            <a href="${slug}.png" download>Save social card ↓</a>
        </div><p role="status" id="share-status"></p>`;
    return shell({title,description,url,image:url+'.png',article:post,preview,body:`
    <progress class="read-progress" value="0" max="1" aria-label="Reading progress" hidden></progress>
    <header class="shell article-hero">
        ${preview ? '<p class="draft-label">Private draft preview</p>' : ''}
        ${meta(post)}
        <h1>${escape(title)}</h1>
        <p>${escape(description)}</p>
    </header>
    <div class="shell article-main">
        <article class="article-content">
            ${post.html}
            ${project ? `<a class="text-link" href="../work/${project}.html">Explore ${projects[project]} →</a>` : ''}
        </article>
        <aside class="article-aside">
            <span>Written by</span><strong>Md Abir</strong>
            <p>AI Automation Engineer · Erlangen, Germany</p>
            ${toc.length > 1 ? `<nav aria-label="On this page"><span>On this page</span>${toc.map((t,i)=>`<a href="#part-${i+1}">${escape(t)}</a>`).join('')}</nav>` : ''}
            <span>${preview ? 'Preview' : 'Share this article'}</span>${sharing}
        </aside>
    </div>`});
}
