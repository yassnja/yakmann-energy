import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const assets = fileURLToPath(new URL('../src/assets/projects/', import.meta.url));

test('Every project photo has a descriptive caption and the page is organised in chapters', async () => {
  const slugs = (await readdir(assets, { withFileTypes: true })).filter(e => e.isDirectory()).map(e => e.name);
  assert.equal(slugs.length, 24);
  for (const slug of slugs) {
    const html = await readFile(resolve(dist, 'realisations', slug, 'index.html'), 'utf8');
    const photos = (await readdir(resolve(assets, slug))).filter(f => f.endsWith('.jpg')).length;
    const captions = [...html.matchAll(/data-gallery-caption="([^"]+)"/g)].map(m => m[1]);
    // Les perspectives 3D ne figurent que dans le comparateur.
    const renders = [...html.matchAll(/<input[^>]*data-compare-range/g)].length;
    assert.equal(captions.length, photos - renders, `${slug}: une vignette par photo`);
    assert.ok(captions.every(c => !/^Vue \d+ du projet$/.test(c)), `${slug}: légende générique restante`);
    assert.match(html, /class="chapter[^"]*"/, slug);
    assert.match(html, /href="\/prestations\/[a-z0-9-]+\/"/, `${slug}: lien vers une prestation`);
    assert.doesNotMatch(html, /Yakmann Energy/, `${slug}: ancien nom affiché`);
  }
});

test('The 15 services each have a page with photos, contents and references, linked from the services page', async () => {
  const index = await readFile(resolve(dist, 'prestations', 'index.html'), 'utf8');
  const links = [...new Set([...index.matchAll(/href="\/prestations\/([a-z0-9-]+)\/"/g)].map(m => m[1]))];
  assert.equal(links.length, 15);
  for (const slug of links) {
    const html = await readFile(resolve(dist, 'prestations', slug, 'index.html'), 'utf8');
    assert.match(html, /Ce que comprend la prestation/);
    assert.ok([...html.matchAll(/data-gallery-image/g)].length >= 3, `${slug}: au moins trois photos`);
    assert.match(html, /"@type":"Service"/);
  }
});

test('Perspectives 3D are compared with the delivered space', async () => {
  for (const slug of ['radiopole', 'clinique-mesbahi']) {
    const html = await readFile(resolve(dist, 'realisations', slug, 'index.html'), 'utf8');
    assert.match(html, /<input[^>]*data-compare-range/, slug);
  }
});

test('Radiology page offers a room-by-room plan, the descriptif figures, and imaging projects link to it', async () => {
  const html = await readFile(resolve(dist, 'etablissements', 'radiologie', 'index.html'), 'utf8');
  assert.match(html, /id="plan-du-centre"/);
  const zones = [...html.matchAll(/data-plan-zone="([^"]+)"/g)].map(m => m[1]);
  assert.ok(zones.length >= 11);
  for (const id of zones) {
    const panel = html.match(new RegExp(`data-plan-panel="${id}"[\\s\\S]*?</article>`));
    assert.ok(panel, `panneau manquant : ${id}`);
    for (const [, lot] of panel[0].matchAll(/href="#lot-(\d\d)"/g)) assert.ok(html.includes(`id="lot-${lot}"`), `lot ${lot}`);
  }
  assert.doesNotMatch(html, /id="expertises"/);
  assert.ok(html.indexOf('id="plan-du-centre"') < html.indexOf('id="prestations"'));
  assert.doesNotMatch(html, /Repères du descriptif type/);
  // Les repères chiffrés du descriptif ne sont plus affichés dans les fiches (demande client).
  for (const slug of ['radiopole', 'castilla', 'chu-agadir']) {
    const page = await readFile(resolve(dist, 'realisations', slug, 'index.html'), 'utf8');
    assert.match(page, /href="\/etablissements\/radiologie#plan-du-centre"/, slug);
  }
  const energy = await readFile(resolve(dist, 'realisations', 'poste-mt', 'index.html'), 'utf8');
  assert.doesNotMatch(energy, /plan-du-centre/);
});

test('Dialysis page presents the 14 lots of the MSI descriptif with its plan and figures', async () => {
  const html = await readFile(resolve(dist, 'etablissements', 'dialyse', 'index.html'), 'utf8');
  const lots = [...html.matchAll(/data-service-lot="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(lots.sort(), Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(2, '0')));
  assert.match(html, /id="plan-du-centre"/);
  assert.doesNotMatch(html, /Repères du descriptif type/);
  assert.match(html, /data-default-project-type="Centre de dialyse"/);
  assert.match(html, /générateurs de dialyse et le traitement d’eau ne sont pas mentionnés/);
  assert.doesNotMatch(html, /radiologues|Al Hadika/);
});
