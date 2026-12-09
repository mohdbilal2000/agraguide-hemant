/**
 * Checks the things that have actually gone wrong on this site before, and
 * that nothing in the build catches: a guide pointing at an image or a page
 * that is not there, two guides answering the same FAQ question word for word
 * (which cost /guides/is-delhi-safe-for-tourists most of its clicks once), a
 * repeated anchor id, and a guide missing from the sitemap, which quietly
 * stops it being prerendered.
 *
 *   npx tsx tools/validate.mjs
 */
import { GUIDES } from '../guides.ts';
import fs from 'node:fs';
import path from 'node:path';

const fail = [];
const note = (label, items) => {
  console.log(`${label}: ${items.length ? '' : 'none'}`);
  items.forEach(i => console.log(`   - ${i}`));
  if (items.length) fail.push(label);
};

console.log(`guides: ${GUIDES.length}`);

const slugs = GUIDES.map(g => g.slug);
note('duplicate slugs', slugs.filter((s, i) => slugs.indexOf(s) !== i));

/* Every internal link must resolve to a guide, a plan or a real route. */
const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8');
const sitemapPaths = new Set(
  [...sitemap.matchAll(/<loc>https:\/\/indiventuretravellers\.com(\/[^<]*)?<\/loc>/g)]
    .map(m => m[1] ?? '/'),
);

const dead = [];
const missingImages = [];
const anchors = [];
const faqs = new Map();

for (const g of GUIDES) {
  if (!fs.existsSync(path.join('public', g.image))) missingImages.push(`${g.slug} -> ${g.image}`);

  const links = [
    ...(g.related ?? []).map(r => r.to),
    ...(g.seeAlso ?? []).map(s => s.to),
    ...JSON.stringify(g.sections ?? []).match(/\]\((\/[a-z0-9/-]+)\)/g)?.map(m => m.slice(2, -1)) ?? [],
  ];
  for (const to of links) if (!sitemapPaths.has(to)) dead.push(`${g.slug} -> ${to}`);

  for (const s of g.sections ?? []) anchors.push(`${g.slug}#${s.id}`);

  for (const f of g.faqs ?? []) {
    const key = f.question.trim().toLowerCase().replace(/[^a-z0-9 ]/g, '');
    if (!faqs.has(key)) faqs.set(key, []);
    faqs.get(key).push(g.slug);
  }
}

note('missing images', missingImages);
note('dead internal links', [...new Set(dead)]);
note('duplicate anchor ids', anchors.filter((a, i) => anchors.indexOf(a) !== i));
note(
  'duplicate FAQ questions',
  [...faqs.entries()].filter(([, v]) => v.length > 1).map(([k, v]) => `"${k}" in ${v.join(', ')}`),
);
note('guides missing from sitemap', slugs.filter(s => !sitemapPaths.has(`/guides/${s}`)));

if (fail.length) {
  console.log(`\nFAILED: ${fail.join('; ')}`);
  process.exit(1);
}
console.log('\nall clear');
