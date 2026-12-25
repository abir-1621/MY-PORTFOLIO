import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {load} from 'cheerio';
import {card} from './card.mjs';
import {escape, site} from './pages.mjs';

const previews = [
    ['index.html', 'portfolio', 'AI automation and operational software', 'Portfolio'],
    ['work.html', 'work', 'Projects, decisions and working systems', 'Selected work'],
    ['work/invoxai.html', 'invoxai', 'Invoice checks before SAP', 'InvoxAI'],
    ['work/project-vetting.html', 'project-vetting', 'Trace each suggestion to its source', 'Project Vetting'],
    ['work/med.html', 'med', 'Planning a multimodal recording study', 'MED · Research plan']
];
mkdirSync('assets/social', {recursive:true});
for (const [file, slug, title, category] of previews) {
    await card({title, category}).then(buffer => writeFileSync(`assets/social/${slug}.png`, buffer));
    let html = readFileSync(file, 'utf8');
    const $ = load(html);
    const description = $('meta[name=description]').attr('content');
    const pageTitle = $('title').text();
    const canonical = $('link[rel=canonical]').attr('href');
    function meta(key, value) {
        const attribute = key.startsWith('og:') ? 'property' : 'name';
        const tag = `<meta ${attribute}="${key}" content="${escape(value)}">`;
        const pattern = new RegExp(`<meta ${attribute}="${key}"[^>]*>`);
        html = pattern.test(html) ? html.replace(pattern, () => tag) : html.replace('</head>', `    ${tag}\n</head>`);
    }
    for (const [key,value] of Object.entries({
        'og:type':'website', 'og:site_name':'Md Abir', 'og:title':pageTitle,
        'og:description':description, 'og:url':canonical,
        'og:image':`${site}/assets/social/${slug}.png`, 'og:image:type':'image/png',
        'og:image:width':'1200', 'og:image:height':'630', 'og:image:alt':`Md Abir — ${title}`,
        'twitter:card':'summary_large_image', 'twitter:title':pageTitle,
        'twitter:description':description, 'twitter:image':`${site}/assets/social/${slug}.png`,
        'twitter:image:alt':`Md Abir — ${title}`
    })) meta(key,value);
    writeFileSync(file,html);
}
console.log('Updated five social previews and their metadata.');
