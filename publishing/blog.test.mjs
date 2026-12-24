import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { readPost, site } from './pages.mjs';

const sample = `---
title: "Design & evidence"
category: UX
description: "Check <this> first."
project: ryogas
---

## A question

What happens offline?

## A second question

<script>alert(1)</script>
`;

test('Markdown escapes raw HTML, rejects duplicate page titles and invalid slugs', () => {
    assert.doesNotMatch(readPost('sample', sample).html, /<script>/);
    assert.throws(() => readPost('sample', sample + '\n# Another title'));
    assert.throws(() => readPost('../sample', sample));
});

test('preview, publish, share and rebuild without leaking revisions', async t => {
    const cwd = mkdtempSync(join(tmpdir(), 'portfolio-blog-'));
    t.after(() => rmSync(cwd, { force:true, recursive:true }));
    for (const file of ['index.html', 'sitemap.xml', 'article.html']) copyFileSync(file, join(cwd, file));
    const run = (...args) => execFileSync(process.execPath, [resolve('publishing/blog.mjs'), ...args], {cwd, stdio:'pipe'});
    const read = file => readFileSync(join(cwd,file),'utf8');
    const draft = join(cwd,'.drafts/example.md');
    run('new','example');
    writeFileSync(draft,sample);
    assert.throws(() => run('new','example'));
    run('preview','example');
    assert.match(read('.drafts/example.html'), /noindex/);
    assert.doesNotMatch(read('.drafts/example.html'), /linkedin.com/);
    assert.ok(!existsSync(join(cwd,'blog/example.html')));
    run('publish','example');
    const page = read('blog/example.html');
    const url = site + '/blog/example';
    assert.match(page,/Design &amp; evidence/);
    assert.match(page,/href="#part-2"/);
    assert.match(page,/work\/ryogas.html/);
    for (const file of ['feed.xml','sitemap.xml']) assert.ok(read(file).includes(url));
    for (const file of ['index.html','blog.html']) assert.ok(read(file).includes('blog/example.html'));
    assert.ok(read('article.html').includes('"example"'));
    assert.ok(page.includes('linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url)));
    assert.ok(page.includes('twitter.com/intent/tweet?text=Design%20%26%20evidence&amp;url=' + encodeURIComponent(url)));
    const image = await sharp(join(cwd,'blog/example.png')).metadata();
    assert.deepEqual([image.width,image.height],[1200,630]);
    const ld = JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(ld.url,url);
    writeFileSync(draft,sample + '\nPrivate edits.');
    run('build');
    assert.equal(read('blog/example.html'),page);
    run('publish','example');
    assert.match(read('blog/example.html'),/Private edits/);
    assert.equal(read('feed.xml').split('<item>').length,2);
});
