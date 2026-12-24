import sharp from 'sharp';
import opentype from 'opentype.js';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const display = opentype.loadSync(require.resolve('@fontsource/manrope/files/manrope-latin-800-normal.woff'));
const mono = opentype.loadSync(require.resolve('@fontsource/dm-mono/files/dm-mono-latin-500-normal.woff'));

function label(font, text, x, y, size, width = 1010) {
    const fit = Math.min(size, width / font.getAdvanceWidth(text, 1));
    const path = font.getPath(text, x, y, fit);
    path.fill = "#11130F";
    return path.toSVG(2);
}

function wrap(title, size) {
    const lines = [''];
    for (const word of title.split(/\s+/)) {
        const last = lines.at(-1);
        const line = last ? last + ' ' + word : word;
        if (last && display.getAdvanceWidth(line, size) > 1010) lines.push(word);
        else lines[lines.length - 1] = line;
    }
    return lines;
}

// Outlined fonts keep the 1200 × 630 share card independent of system fonts.
export function card({ title, category }) {
    let size = 74;
    while (wrap(title, size).length > 3 && size > 36) size -= 2;
    const lines = wrap(title, size);
    const start = 324 - (lines.length - 1) * size * .57 + size * .35;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <rect width="1200" height="630" fill="#F1F0E9"/>
      ${label(display, 'MA', 90, 124, 48)}
      <circle cx="174" cy="118" r="6" fill="#FF7145"/>
      ${label(mono, category.toUpperCase(), 620, 117, 24, 480)}
      <path d="M90 160H1110M90 465H1110" stroke="#CDCFC5" stroke-width="2"/>
      <path d="M90 465H300" stroke="#CAFF3E" stroke-width="14"/>
      ${lines.map((l,i) => label(display, l, 88, start + i * size * 1.14, size)).join('')}
      ${label(mono, 'Md Abir  /  AI Automation Engineer', 90, 537, 24)}
    </svg>`;
    return sharp(Buffer.from(svg)).png().toBuffer();
}
