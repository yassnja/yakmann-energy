import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import sharp from 'sharp';
import { projectGallery } from '../src/lib/gallery-items.ts';

test('Gallery isolates the selected project, removes repeated photos and preserves the clicked thumbnail', () => {
  const first = { src: '/a.png', project: 'Al Hadika', width: 1200, height: 800, element: 'family' };
  const duplicate = { ...first, element: 'lot' };
  const second = { ...first, src: '/b.png' };
  const other = { ...first, src: '/c.png', project: 'Le Littoral' };
  const result = projectGallery([first, other, second, duplicate], duplicate);
  assert.deepEqual(result.items, [duplicate, second]);
  assert.equal(result.index, 0);
  const openedSecond = projectGallery([first, other, second, duplicate], second);
  assert.deepEqual(openedSecond.items.map(item => item.src), ['/a.png', '/b.png']);
  assert.equal(openedSecond.index, 1);
});

test('Invalid dimensions never open a broken viewer and single-photo projects remain usable', () => {
  const valid = { src: '/a.png', project: 'Al Hadika', width: 1200, height: 800 };
  const invalid = [-1, 0, NaN, Infinity].flatMap(value => [{ ...valid, src: `/width-${value}.png`, width: value }, { ...valid, src: `/height-${value}.png`, height: value }]);
  assert.deepEqual(projectGallery([...invalid, valid], valid), { items: [valid], index: 0 });
  assert.equal(projectGallery(invalid, invalid[0]).index, -1);
  assert.deepEqual(projectGallery([], valid), { items: [], index: -1 });
});

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/\s([\w:-]+)(?:="([^"]*)")?/g)].map(([, key, value = '']) => [key, value.replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&quot;', '"')]));
}

test('Every project and Radiology use image links with accurate full-size dimensions and captions', async () => {
  const dist = fileURLToPath(new URL('../dist/', import.meta.url));
  const projects = await readdir(resolve(dist, 'realisations'), { withFileTypes: true });
  const projectPaths = projects.filter(entry => entry.isDirectory()).map(entry => `realisations/${entry.name}/index.html`);
  assert.ok(projectPaths.length >= 20);
  const checked = new Map();
  for (const page of [...projectPaths, 'etablissements/radiologie/index.html']) {
    const html = await readFile(resolve(dist, page), 'utf8');
    assert.match(html, /data-photo-gallery/);
    assert.match(html, /data-gallery-motion/);
    assert.doesNotMatch(html, /data-lightbox|data-reference-lightbox|data-lb-close/);
    const links = [...html.matchAll(/<a\b[^>]*data-gallery-image[^>]*>/g)].map(match => attributes(match[0]));
    assert.ok(links.length > 0, page);
    const groups = new Set(links.map(link => link['data-gallery-project']));
    if (page.startsWith('realisations/')) assert.equal(groups.size, 1, page);
    for (const link of links) {
      assert.ok(link.href.startsWith('/_astro/'));
      assert.ok(link['data-gallery-project'].length > 3);
      assert.ok(link['data-gallery-caption'].length > 5);
      assert.ok(link['data-gallery-source'].length > 5);
      const dimensions = `${link['data-pswp-width']}x${link['data-pswp-height']}`;
      if (!checked.has(link.href)) {
        const metadata = await sharp(resolve(dist, '.' + link.href)).metadata();
        checked.set(link.href, `${metadata.width}x${metadata.height}`);
      }
      assert.equal(dimensions, checked.get(link.href), `Incorrect PhotoSwipe dimensions: ${link.href}`);
    }
  }
});
