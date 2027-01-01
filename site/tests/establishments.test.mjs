import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, extname, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { restoreChecklist } from '../src/lib/checklist-state.ts';
import { establishmentTypes, establishmentHref } from '../src/data/establishments.ts';
import { contactPayload, sendContactRequest } from '../src/lib/contact-request.ts';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const radiologyFile = resolve(dist, 'etablissements/radiologie/index.html');

test('Radiology, Dialysis and Clinic are published; planned types lead to a contextual quote', () => {
  assert.equal(establishmentTypes.length, 10);
  assert.deepEqual(establishmentTypes.filter(type => type.status === 'published').map(type => type.slug), ['radiologie', 'clinique', 'dialyse']);
  for (const type of establishmentTypes.filter(type => type.status === 'planned')) {
    const target = new URL(establishmentHref(type), 'https://local.test');
    assert.equal(target.pathname, '/');
    assert.equal(target.hash, '#contact');
    assert.equal(target.searchParams.get('etablissement'), type.slug);
  }
});

test('Checklist restores only known IDs and tolerates damaged or unavailable storage', () => {
  const ids = ['programme', 'local', 'irm'];
  assert.deepEqual(restoreChecklist(null, ids), []);
  assert.deepEqual(restoreChecklist('invalid JSON', ids), []);
  assert.deepEqual(restoreChecklist('{"programme":true}', ids), []);
  assert.deepEqual(restoreChecklist('["local","local","unknown",42,"irm"]', ids), ['local', 'irm']);
  assert.deepEqual(restoreChecklist('[]', ids), []);
});

test('Quote payload retains the establishment and guide URL', () => {
  const payload = contactPayload({ name: 'Projet test', org: 'Centre exemple', city: 'Rabat', phone: '', email: 'test@example.com', type: 'Centre de radiologie / imagerie', message: 'Description de projet de test.' }, 'https://local.test/etablissements/radiologie?utm_source=test');
  assert.equal(payload['Type de projet'], 'Centre de radiologie / imagerie');
  assert.equal(payload._url, 'https://local.test/etablissements/radiologie#contact');
  assert.equal(payload.email, 'test@example.com');
});

test('Form submission distinguishes acceptance, activation and failure without sending email', async () => {
  const payload = { 'Type de projet': 'Radiologie' };
  let calls = 0;
  const fakeFetch = async (url, options) => {
    calls++;
    assert.equal(url, 'https://example.com/form');
    assert.equal(options.method, 'POST');
    assert.deepEqual(JSON.parse(options.body), payload);
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  };
  assert.equal(await sendContactRequest('https://example.com/form', payload, fakeFetch), 'accepted');
  assert.equal(calls, 1);
  assert.equal(await sendContactRequest('https://example.com/form', payload, async () => new Response(JSON.stringify({ success: false, message: 'Please activate this form' }))), 'activation-required');
  await assert.rejects(sendContactRequest('https://example.com/form', payload, async () => new Response(JSON.stringify({ success: false }), { status: 500 })));
  await assert.rejects(sendContactRequest('https://example.com/form', payload, async () => { throw new Error('Network unavailable'); }));
});

test('Radiology presents all 18 source lots, six families and the MSI scope without checklist or FAQ', async () => {
  const html = await readFile(radiologyFile, 'utf8');
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /name="description" content="Découvrez les 18 prestations MSI/);
  const blocks = ['introduction', 'plan-du-centre', 'prestations', 'realisations-radiologie', 'deroulement', 'contact'];
  let previous = -1;
  for (const id of blocks) {
    const position = html.indexOf(`id="${id}"`);
    assert.ok(position > previous, `Missing or unordered block: ${id}`);
    previous = position;
  }
  const lots = [...html.matchAll(/data-service-lot="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(lots.sort(), Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(2, '0')));
  const groups = [...html.matchAll(/data-service-group="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(groups).size, 6);
  assert.equal((html.match(/class="phase-number"/g) || []).length, 5);
  assert.equal((html.match(/<input\b[^>]*type="checkbox"[^>]*>/g) || []).length, 0);
  assert.match(html, /<option\b[^>]*value="Centre de radiologie \/ imagerie"[^>]*\bselected\b/);
  assert.match(html, /data-default-project-type="Centre de radiologie \/ imagerie"/);
  assert.doesNotMatch(html, /id="checklist"|href="#checklist"|href="\/checklists\/radiologie.txt"/);
  assert.doesNotMatch(html, /La checklist constitue-t-elle/);
  assert.doesNotMatch(html, /id="faq"|href="#faq"|Contacter un expert|Faut-il plomber toutes les salles/);
  assert.match(html, /Branchement régie exclu/);
  assert.match(html, /climatiseurs restent à la charge du client/);
  // Partie « Un périmètre clair » retirée à la demande du client.
  assert.doesNotMatch(html, /id="perimetre"|Un périmètre clair/);
  assert.doesNotMatch(html, /\[À VÉRIFIER\]|id="budget"|id="reglementation"/);
  assert.match(html, /href="mailto:medicosolutioninvest@gmail.com"/);
  const jsonLd = JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1]);
  const service = jsonLd['@graph'].find(item => item['@type'] === 'Service');
  assert.equal(service.hasOfferCatalog.itemListElement.length, 18);
  await assert.rejects(access(resolve(dist, 'checklists/radiologie.txt')), { code: 'ENOENT' });
  assert.deepEqual((await readdir(resolve(dist, 'etablissements'))).sort(), ['clinique', 'dialyse', 'radiologie']);
});

test('PDF photographs retain provenance and share relevant lots with the enhanced Al Hadika views', async () => {
  const html = await readFile(radiologyFile, 'utf8');
  const folder = fileURLToPath(new URL('../src/assets/radiology-presentation/', import.meta.url));
  const manifest = JSON.parse(await readFile(resolve(folder, 'manifest.json'), 'utf8'));
  assert.equal(manifest.source.pageCount, 64);
  assert.equal(manifest.photos.length, 23);
  const shown = new Set([...html.matchAll(/data-reference-id="([^"]+)"/g)].map(match => match[1]));
  // Older MRI views remain archived; the enhanced Al Hadika images replace
  // their gallery / focus placements.
  // Les fiches utilisent désormais des photos choisies une à une (src/data/radiology-lot-photos.ts) ;
  // les photos du PDF encore affichées gardent leur provenance.
  for (const photo of manifest.photos) {
    await access(resolve(folder, photo.file));
    assert.ok(photo.alt.length > 20);
    assert.ok(photo.pdfPage >= 1 && photo.pdfPage <= 64);
    assert.ok(photo.width > 300 && photo.height > 250);
    assert.match(photo.sourceImageSha256, /^[a-f0-9]{64}$/);
    if (shown.has(photo.id)) assert.ok(html.includes(`data-source-page="${photo.pdfPage}"`));
  }
  const galleries = [...html.matchAll(/<div\b[^>]*data-lot-photo-gallery="([^"]+)"[^>]*>([\s\S]*?)<\/div>/g)];
  // Photos des fiches masquées en attendant les images définitives du client.
  assert.equal(galleries.length, 0);
  assert.match(html, /data-photo-gallery/);
  assert.match(html, /data-gallery-image/);
  assert.doesNotMatch(html, /data-reference-(?:lightbox|prev|next)(?=[\s=>])/);
  assert.doesNotMatch(html, /id="specificites"/);
});

test('All 12 supplied images retain their original bytes, native resolution and lossless display variants', async () => {
  const folder = fileURLToPath(new URL('../src/assets/radiology-enhanced/', import.meta.url));
  const manifest = JSON.parse(await readFile(resolve(folder, 'manifest.json'), 'utf8'));
  const radiology = await readFile(radiologyFile, 'utf8');
  const project = await readFile(resolve(dist, 'realisations/al-hadika/index.html'), 'utf8');
  assert.equal(manifest.photos.length, 12);
  assert.equal(new Set(manifest.photos.map(photo => photo.replacesPhoto)).size, 12);
  for (const photo of manifest.photos) {
    const original = await readFile(resolve(folder, photo.file));
    assert.equal(createHash('sha256').update(original).digest('hex'), photo.sha256);
    if (!radiology.includes(`data-reference-id="${photo.id}"`)) continue;
    const preview = radiology.match(new RegExp(`<a[^>]*href="(/_astro/${photo.file.slice(0, -4)}\\.[^"]*\\.png)"[^>]*data-reference-preview`));
    assert.ok(preview, `Original PNG preview missing: ${photo.id}`);
    const built = await readFile(resolve(dist, '.' + preview[1]));
    assert.equal(createHash('sha256').update(built).digest('hex'), photo.sha256);
    assert.ok(project.includes(preview[1]), `Enhanced image missing from project: ${photo.id}`);
    const nativeVariant = photo.variants.find(variant => variant.width === photo.width);
    assert.ok(nativeVariant);
    const native = resolve(folder, nativeVariant.file);
    const metadata = await sharp(native).metadata();
    assert.equal(metadata.width, photo.width);
    assert.equal(metadata.height, photo.height);
    assert.deepEqual(await sharp(original).ensureAlpha().raw().toBuffer(), await sharp(native).ensureAlpha().raw().toBuffer(), `Lossless pixel mismatch: ${photo.id}`);
    for (const variant of photo.variants) {
      assert.ok(variant.width <= photo.width, 'Images must never be upscaled');
      const stem = variant.file.slice(0, -5);
      const builtPath = radiology.match(new RegExp(`(/_astro/${stem}\\.[^" ,]+\\.webp)`))?.[1];
      assert.ok(builtPath, `Missing responsive variant: ${variant.file}`);
      assert.deepEqual(await readFile(resolve(dist, '.' + builtPath)), await readFile(resolve(folder, variant.file)), 'Build must not recompress the lossless WebP');
    }
  }
});

async function htmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => entry.isDirectory() ? htmlFiles(resolve(directory, entry.name)) : entry.name.endsWith('.html') ? [resolve(directory, entry.name)] : []));
  return nested.flat();
}

test('All built pages have valid local links, image assets, unique IDs and unique titles', async () => {
  const files = await htmlFiles(dist);
  const pages = new Map(await Promise.all(files.map(async file => [file, await readFile(file, 'utf8')])));
  const titles = new Set();
  for (const [file, html] of pages) {
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    assert.ok(title, `Missing title: ${file}`);
    assert.ok(!titles.has(title), `Duplicate title: ${title}`);
    titles.add(title);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, `Duplicate IDs: ${file}`);
    const pagePath = '/' + relative(dist, file).split(sep).join('/').replace(/index\.html$/, '');
    for (const match of html.matchAll(/<(a|img)\b[^>]*\b(href|src)="([^"]*)"[^>]*>/g)) {
      const [, tag, , value] = match;
      const url = new URL(value.replaceAll('&amp;', '&'), `https://local.test${pagePath}`);
      if (url.origin !== 'https://local.test') continue;
      const pathname = decodeURIComponent(url.pathname);
      const target = extname(pathname) ? resolve(dist, '.' + pathname) : resolve(dist, '.' + pathname, 'index.html');
      await assert.doesNotReject(access(target), `Missing ${tag} target ${value} in ${pagePath}`);
      if (tag === 'a' && url.hash && pages.has(target)) {
        assert.ok(pages.get(target).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `Missing anchor ${value} in ${pagePath}`);
      }
      if (tag === 'img') assert.match(match[0], /\salt(?:="[^"]*")?(?=\s|>)/, `Missing image alt in ${pagePath}`);
    }
  }
});
