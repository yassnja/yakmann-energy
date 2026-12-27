import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Keep the supplied PNGs untouched. Only resize for smaller screens; WebP
// encoding is lossless, including the native-size version. Never upscale.
const folder = new URL('../src/assets/radiology-enhanced/', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('manifest.json', folder), 'utf8'));
for (const photo of manifest.photos) {
  const input = fileURLToPath(new URL(photo.file, folder));
  const widths = [...new Set([320, 640, 960, photo.width].filter(width => width <= photo.width))].sort((a, b) => a - b);
  photo.variants = [];
  for (const width of widths) {
    const file = `${photo.id}-${width}.webp`;
    await sharp(input).resize({ width, withoutEnlargement: true }).webp({ lossless: true, effort: 6 }).toFile(fileURLToPath(new URL(file, folder)));
    photo.variants.push({ file, width });
  }
}
await writeFile(new URL('manifest.json', folder), JSON.stringify(manifest, null, 2) + '\n');
console.log(`Prepared lossless responsive images for ${manifest.photos.length} photographs.`);
