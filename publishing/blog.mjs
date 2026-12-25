import { mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { blog, article, escape, latest, readPost, site } from './pages.mjs';
import { buildKnowledge } from './knowledge.mjs';
import { card } from './card.mjs';
import { buildAnswers } from './answers.mjs';

const read = file => readFileSync(file, 'utf8');
const today = new Date().toISOString().slice(0,10);
const [command, slug] = process.argv.slice(2);
const draft = '.drafts/' + slug + '.md';
const published = 'posts/' + slug + '.md';

function replaceBlock(file, marker, content) {
    const source = read(file);
    const start = file === 'article.html' ? '// ' + marker : '<!-- ' + marker + ' -->';
    const end = file === 'article.html' ? '// end ' + marker : '<!-- end ' + marker + ' -->';
    const a = source.indexOf(start), b = source.indexOf(end);
    if (a < 0 || b <= a) throw Error('Missing ' + marker + ' markers in ' + file);
    const indent = source.slice(source.lastIndexOf('\n', a) + 1, a);
    return source.slice(0, a + start.length) + '\n' +
        (content ? indent + content + '\n' : '') + indent + source.slice(b);
}

function feed(posts) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Md Abir — Blog</title>
<link>${site}/blog</link>
<description>AI automation, interface design and research by Md Abir.</description>
${posts.map(p => `<item>
<title>${escape(p.title)}</title>
<description>${escape(p.description)}</description>
<link>${p.url}</link><guid>${p.url}</guid>
<pubDate>${new Date(p.date).toUTCString()}</pubDate>
</item>`).join('\n')}
</channel></rss>
`;
}

async function build(pending) {
    const sources = new Map(readdirSync('posts').filter(f=>f.endsWith('.md')).map(file =>
        [file.slice(0,-3), read('posts/' + file)]));
    if (pending) sources.set(slug, pending);
    const posts = [...sources].map(([key, source]) => {
        const post = readPost(key, source);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(post.date) || post.date > today ||
            new Date(post.date).toISOString().slice(0,10) !== post.date)
            throw Error('Expected a valid publication date through today for ' + key);
        return post;
    }).sort((a,b) => b.date.localeCompare(a.date));
    const homepage = replaceBlock('index.html', 'latest articles', latest(posts));
    const sitemap = replaceBlock('sitemap.xml', 'articles',
        posts.map(p=>`<url><loc>${p.url}</loc></url>`).join('\n  '));
    const output = new Map([
        ['article.html', replaceBlock('article.html', 'published slugs', posts.map(p => JSON.stringify(p.slug)).join(', '))],
        ['blog.html', blog(posts)], ['feed.xml', feed(posts)],
        ['index.html', homepage], ['sitemap.xml', sitemap],
        ['blog/index-card.png', await card({title:'Notes on engineering and design',category:'Blog'})]
    ]);
    for (const post of posts) {
        const base = 'blog/' + post.slug;
        output.set(base + '.html', article(post));
        output.set(base + '.png', await card(post));
    }
    mkdirSync('blog', {recursive:true});
    if (pending) writeFileSync(published, pending);
    for (const [file, value] of output) writeFileSync(file, value);
    buildAnswers();
    if (existsSync('work') && existsSync('js')) buildKnowledge();
    console.log('Built ' + posts.length + ' articles locally. Deploy separately to make changes live.');
}

async function main() {
    mkdirSync('posts', {recursive:true});
    if (command === 'build') return build();
    if (!['new','preview','publish'].includes(command) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug || '') || slug === 'index' || slug === 'index-card')
        throw Error('Use npm run blog -- new|preview|publish article-slug, or npm run blog -- build');
    mkdirSync('.drafts', {recursive:true});
    if (command === 'new') {
        writeFileSync(draft, existsSync(published) ? read(published) : `---
title: ""
category: "Engineering"
description: ""
# project: ryogas
---

`, {flag:'wx'});
        console.log('Edit ' + draft);
        return;
    }
    const source = read(draft).replaceAll('\r\n', '\n');
    const post = readPost(slug,source);
    if (command === 'preview') {
        writeFileSync('.drafts/' + slug + '.png', await card(post));
        writeFileSync('.drafts/' + slug + '.html', article(post,true));
        console.log('Open .drafts/' + slug + '.html');
        return;
    }
    const date = existsSync(published) ? readPost(slug,read(published)).date : today;
    const snapshot = post.date ? source : source.replace(/^---\n/, '---\ndate: ' + date + '\n');
    await build(snapshot);
}
main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});
