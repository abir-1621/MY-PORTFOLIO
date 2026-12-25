import {readFileSync, writeFileSync} from 'node:fs';
import {escape} from './pages.mjs';

// Render the same answers for readers, crawlers and the browser-side question matcher.
export function buildAnswers() {
    const answers = JSON.parse(readFileSync(new URL('./answers.json', import.meta.url), 'utf8'));
    const markup = answers.map(item => `<details class="ask-answer" data-phrases="${escape(item.phrases.join('|'))}">
                <summary>${escape(item.question)}</summary>
                <p>${escape(item.answer)}</p>
                <ul>${item.sources.map(source => `<li><a href="${escape(source.url)}">${escape(source.title)} ↗</a></li>`).join('')}</ul>
            </details>`).join('\n            ');
    const source = readFileSync('index.html', 'utf8');
    if (!source.includes('<!-- curated answers -->')) return; // Minimal publishing test fixtures have no FAQ.
    writeFileSync('index.html', source.replace(/<!-- curated answers -->[\s\S]*?<!-- end curated answers -->/,
        '<!-- curated answers -->\n            ' + markup + '\n            <!-- end curated answers -->'));
}
