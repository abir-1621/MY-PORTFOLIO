import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {load} from 'cheerio';
import sharp from 'sharp';
import {site} from './pages.mjs';

test('Sitemap, canonical URLs, identity and sharing metadata use the primary domain', async () => {
    assert.equal(site, 'https://md-abir.vercel.app');
    const sitemap=load(readFileSync('sitemap.xml','utf8'), {xmlMode:true});
    assert(readFileSync('robots.txt','utf8').includes(`Sitemap: ${site}/sitemap.xml`));
    for (const element of sitemap('loc')) {
        const url=sitemap(element).text();
        assert(url.startsWith(site+'/'));
        const path=new URL(url).pathname;
        const file=path==='/' ? 'index.html' : path.slice(1)+'.html';
        assert(existsSync(file),file);
        const html=readFileSync(file,'utf8'), $=load(html);
        assert.equal($('link[rel=canonical]').attr('href'),url,file);
        assert.equal($('meta[property="og:url"]').attr('content'),url,file);
        assert(!html.includes('https://abirkhan.pro.bd'),file);
        assert(!($('meta[name=robots]').attr('content')||'').includes('noindex'),file);
        for(const tag of $('script[type="application/ld+json"]')) JSON.parse($(tag).text());
    }
    for (const file of ['index.html','work.html','work/invoxai.html','work/project-vetting.html','work/med.html']) {
        const $=load(readFileSync(file,'utf8'));
        assert.equal($('meta[name="twitter:card"]').attr('content'),'summary_large_image');
        const image=$('meta[property="og:image"]').attr('content');
        assert.equal($('meta[name="twitter:image"]').attr('content'),image);
        const dimensions=await sharp(new URL(image).pathname.slice(1)).metadata();
        assert.deepEqual([dimensions.width,dimensions.height],[1200,630]);
    }
});

test('Curated answers are present without JavaScript and link to real evidence', () => {
    const answers=JSON.parse(readFileSync('publishing/answers.json','utf8'));
    const $=load(readFileSync('index.html','utf8'));
    assert.equal($('.ask-answer').length,answers.length);
    for (const [i,answer] of answers.entries()) {
        const item=$('.ask-answer').eq(i);
        assert.equal(item.find('summary').text(),answer.question);
        assert.equal(item.find('p').text(),answer.answer);
        for(const source of answer.sources) {
            const [file,anchor]=source.url.split('#');
            assert(existsSync(file),file);
            if(anchor) assert.equal(load(readFileSync(file,'utf8'))('#'+anchor).length,1);
        }
    }
    assert.match($('#experience').text(),/Aug 2026/);
});
