/* Dumps everything the site currently says it is about, so a search query can
   be checked against it: slugs, titles, section headings and FAQ questions for
   guides, plus tour pages, destinations, blog posts and the site-wide FAQ.
   Written as JSON for the gap analysis. */
import { GUIDES } from '../guides.ts';
import { TOURS, DESTINATIONS, BLOG_POSTS, FAQS } from '../constants.tsx';
import fs from 'node:fs';

const entry = (url, titles, headings = [], faqs = []) => ({
  url,
  titles: titles.filter(Boolean),
  headings: headings.filter(Boolean),
  faqs: faqs.filter(Boolean),
});

const out = [
  ...GUIDES.map(g =>
    entry(
      `/guides/${g.slug}`,
      [g.h1, g.metaTitle, g.cardTitle],
      (g.sections ?? []).map(s => s.heading),
      (g.faqs ?? []).map(f => f.question),
    ),
  ),
  ...(TOURS ?? []).map(t => entry(`/plans/${t.id}`, [t.title], t.highlights ?? [])),
  ...(DESTINATIONS ?? []).map(d => entry(`/destinations`, [d.name ?? d.title])),
  ...(BLOG_POSTS ?? []).map(b => entry(`/blog/${b.slug ?? ''}`, [b.title])),
  entry('/faq', ['Frequently asked questions'], [], (FAQS ?? []).map(f => f.question ?? f.q)),
];

fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
console.log(`pages in surface: ${out.length}`);
