import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const publicFile = (name) => new URL(`../public/${name}`, import.meta.url);
const mark = await readFile(publicFile('favicon.svg'));

for (const [name, size] of [
  ['favicon-32.png', 32],
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
]) {
  await sharp(mark).resize(size, size, {
    fit: 'contain',
    background: size > 32 ? '#ffffff' : '#00000000',
  }).png().toFile(publicFile(name).pathname);
}

const favicon = await sharp(mark).resize(48, 48, {
  fit: 'contain', background: '#00000000',
}).png().toBuffer();
const ico = Buffer.alloc(22);
ico.writeUInt16LE(1, 2);
ico.writeUInt16LE(1, 4);
ico[6] = 48;
ico[7] = 48;
ico.writeUInt16LE(1, 10);
ico.writeUInt16LE(32, 12);
ico.writeUInt32LE(favicon.length, 14);
ico.writeUInt32LE(22, 18);
await writeFile(publicFile('favicon.ico'), Buffer.concat([ico, favicon]));

// Place the transparent logo inside a social sharing composition.
const logo = await readFile(new URL('../src/assets/brand/medico-solution-invest-transparent.png', import.meta.url));
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <image href="data:image/png;base64,${logo.toString('base64')}" x="80" y="10" width="1040" height="575"/>
  <rect y="610" width="1200" height="20" fill="#12a4ad"/>
</svg>`;
await sharp(Buffer.from(card)).jpeg({ quality: 90 }).toFile(publicFile('og-image.jpg').pathname);
console.log('Generated Medico Solution Invest browser icons and social sharing image.');
