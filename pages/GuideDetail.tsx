import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { CalendarDays, Info, ArrowRight, ArrowLeft } from 'lucide-react';
import { GUIDES } from '../guides';
import type { GuideLink } from '../types';
import { matchBySlug } from '../routing';
import OptimizedImage from '../components/OptimizedImage';
import SEO, { SITE_URL } from '../components/SEO';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/**
 * Guide copy is plain text, but a sentence that already names another page
 * should link to it — an in-body link where the reader is actually deciding
 * is worth more than one in a related block at the end.
 *
 * Writes as [label](/path). Only site-relative paths match, so a stray
 * bracket in prose can never produce an outbound or javascript: URL.
 */
const INTERNAL_LINK = /\[([^\]]+)\]\((\/[A-Za-z0-9/_-]*)\)/g;

/** Schema, meta tags and anywhere else the text is not rendered as JSX needs
 *  the label without the markup — otherwise Google is fed "[label](/path)". */
const stripLinks = (text: string) => text.replace(INTERNAL_LINK, '$1');

const RichText: React.FC<{ text: string }> = ({ text }) => {
  const parts: React.ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(INTERNAL_LINK)) {
    const at = match.index ?? 0;
    if (at > cursor) parts.push(text.slice(cursor, at));
    parts.push(
      <Link
        key={at}
        to={match[2]}
        className="text-brand-primary underline underline-offset-2 decoration-brand-primary/30 hover:decoration-brand-primary transition-colors"
      >
        {match[1]}
      </Link>
    );
    cursor = at + match[0].length;
  }
  if (cursor < text.length) parts.push(text.slice(cursor));

  return <>{parts}</>;
};

/**
 * The tour links live in the sidebar, which is a `lg:col-span-4` column — below
 * that breakpoint it stops sitting beside the article and stacks underneath it.
 * On a long guide that puts the only call to action thousands of words down the
 * page, past the FAQs, where a reader who got their answer in the first screen
 * will never reach it. Search traffic to this site is 69% mobile.
 *
 * So one CTA goes inline instead: early enough to be seen, late enough that the
 * reader has had something useful first. It is hidden at `lg`, where the sticky
 * sidebar is already visible and a second copy would just read as an advert.
 */

/* The same prefilled message is offered from three places on a guide page —
   mid-article, at the end, and in the sidebar — so it is written once. */
const WHATSAPP = '919217519989';
const whatsappHref = (guideTitle: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    `Hi — I read your guide "${guideTitle}" on your website. I'm planning a trip to India and would like some advice.`,
  )}`;

const InlineCTA: React.FC<{ link: GuideLink; guideTitle: string }> = ({ link, guideTitle }) => (
  <aside className="lg:hidden my-12 rounded-[2rem] border border-brand-primary/20 bg-brand-bg p-7">
    <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
      Planning this trip?
    </p>
    <Link
      to={link.to}
      className="block text-lg font-bold playfair text-brand-dark hover:text-brand-primary transition-colors"
    >
      {link.label}
    </Link>
    <p className="mt-2 text-sm text-gray-600 leading-relaxed">{link.note}</p>
    <div className="mt-6 flex flex-wrap gap-3">
      <Link
        to={link.to}
        className="inline-flex items-center gap-2 bg-brand-primary text-white px-5 py-3 rounded-2xl font-bold text-sm hover:bg-brand-dark transition-all"
      >
        See the tour <ArrowRight size={16} aria-hidden="true" />
      </Link>
      <a
        href={whatsappHref(guideTitle)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-brand-success/10 text-brand-success px-5 py-3 rounded-2xl font-bold text-sm hover:bg-brand-success hover:text-white transition-all"
      >
        Ask on WhatsApp
      </a>
    </div>
  </aside>
);

/**
 * The end of the article is where a reader has actually finished deciding, and
 * on a phone it was the one place with nothing to decide with.
 *
 * Below `lg` the grid stacks in DOM order, so a phone reader reached the
 * article, then the FAQ, then "Read next" — a list of more guides — and only
 * after all of that, the sidebar holding the tours. The one moment when
 * somebody has read five thousand words and wants a next step was answered
 * with another article to read. Over eight days, 270 visitors produced ten
 * clicks to /plans.
 *
 * So the tours now come before "Read next" rather than after it, and the first
 * thing offered is a question rather than a booking: someone who has just
 * finished "Is Delhi Safe for Tourists?" is weighing up a country, not a
 * checkout. It is hidden at `lg`, where the sticky sidebar has been in view
 * the whole way down.
 */
const EndCTA: React.FC<{ links: GuideLink[]; guideTitle: string }> = ({ links, guideTitle }) => (
  <aside className="lg:hidden bg-white rounded-[2rem] p-8 shadow-soft border border-brand-primary/20">
    <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Still deciding?</p>
    <p className="text-gray-700 leading-relaxed text-[15px]">
      Ask us anything you are still unsure about — you do not need to book anything to get an
      answer.
    </p>
    <a
      href={whatsappHref(guideTitle)}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 block w-full text-center bg-brand-success text-white py-4 rounded-2xl font-bold hover:bg-brand-success/90 transition-all"
    >
      Ask on WhatsApp
    </a>

    {links.length > 0 && (
      <>
        <p className="mt-10 mb-5 text-xs font-bold uppercase tracking-widest text-gray-500">
          Tours that cover this
        </p>
        <ul className="space-y-5">
          {links.map(r => (
            <li key={r.to}>
              <Link
                to={r.to}
                className="inline-flex items-center gap-2 font-bold text-brand-dark hover:text-brand-primary transition-colors mb-1"
              >
                {r.label} <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <p className="text-sm text-gray-600 leading-relaxed">{r.note}</p>
            </li>
          ))}
        </ul>
      </>
    )}
  </aside>
);

/** Insert after this section, when there are enough sections left to still be
 *  mid-article. 29 of the 30 guides clear it; the one that does not is short
 *  enough that the stacked sidebar is already close by. */
const CTA_AFTER_SECTION = 1;
const CTA_MIN_SECTIONS = 4;

const GuideDetail: React.FC = () => {
  const { slug } = useParams();
  const { item: guide, isCanonical } = matchBySlug(GUIDES, slug, g => g.slug);

  if (!guide) return <Navigate to="/guides" replace />;
  if (!isCanonical) return <Navigate to={`/guides/${guide.slug}`} replace />;

  const guideUrl = `${SITE_URL}/guides/${guide.slug}`;

  const schema: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.h1,
      description: guide.metaDescription,
      image: guide.image,
      datePublished: guide.updated,
      dateModified: guide.updated,
      inLanguage: 'en',
      mainEntityOfPage: { '@type': 'WebPage', '@id': guideUrl },
      author: { '@type': 'Organization', name: 'Indiventure Travellers', url: SITE_URL },
      publisher: {
        '@type': 'Organization',
        name: 'Indiventure Travellers',
        url: SITE_URL,
        // /logo.png has never existed — the file is logo-512.png, so every
        // guide was handing Google a 404 as its publisher logo.
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-512.png` }
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Travel Guides', item: `${SITE_URL}/guides` },
        { '@type': 'ListItem', position: 3, name: guide.cardTitle, item: guideUrl }
      ]
    }
  ];

  /* A guide about a monument is a page about a place, and saying so lets a
     search engine or an assistant classify it as one instead of inferring it
     from prose. The Article stays — the page is written content — and now
     names the attraction as its subject rather than describing nothing. */
  if (guide.place) {
    const placeId = `${guideUrl}#attraction`;
    schema[0].about = { '@id': placeId };
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      '@id': placeId,
      name: guide.place.name,
      ...(guide.place.alsoKnownAs?.length ? { alternateName: guide.place.alsoKnownAs } : {}),
      description: guide.metaDescription,
      url: guideUrl,
      image: `${SITE_URL}${guide.image}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: guide.place.city,
        addressCountry: 'IN'
      },
      ...(guide.place.touristType ? { touristType: guide.place.touristType } : {}),
      ...(guide.place.freeEntry ? { isAccessibleForFree: true } : {}),
      dateModified: guide.updated
    });
  }

  if (guide.faqs && guide.faqs.length > 0) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map(f => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: stripLinks(f.answer) }
      }))
    });
  }

  return (
    <div className="bg-brand-bg min-h-screen">
      <SEO
        title={guide.metaTitle}
        description={guide.metaDescription}
        image={guide.image}
        type="article"
        canonical={`/guides/${guide.slug}`}
        schema={schema}
      />

      <div className="relative h-[42vh] md:h-[52vh] w-full overflow-hidden">
        <OptimizedImage src={guide.image} alt={guide.h1} priority sizes="100vw" className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-transparent opacity-95" />
        <div className="absolute top-0 left-0 right-0 p-4 md:p-8 z-50">
          <Link to="/guides" aria-label="Back to all guides" className="inline-flex p-2 md:p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all">
            <ArrowLeft size={20} aria-hidden="true" />
          </Link>
        </div>
        <div className="absolute inset-0 page-container flex flex-col justify-end pb-10 md:pb-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-widest mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/guides" className="hover:text-white transition-colors">Guides</Link>
          </nav>
          <h1 className="display-lg font-bold playfair text-white max-w-4xl">{guide.h1}</h1>
        </div>
      </div>

      <div className="page-container mt-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <article className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-soft border border-brand-dark/5">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-8">
                <CalendarDays size={13} aria-hidden="true" />
                Last updated {formatDate(guide.updated)}
              </p>

              {guide.intro.map((p, i) => (
                <p key={i} className="text-lg md:text-xl text-gray-700 leading-relaxed mb-5"><RichText text={p} /></p>
              ))}

              {guide.sections.length > 1 && (
                <nav aria-label="On this page" className="bg-brand-bg rounded-2xl p-6 my-10">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">On this page</p>
                  <ul className="space-y-2">
                    {guide.sections.map(s => (
                      <li key={s.id}>
                        <a href={`#${s.id}`} className="text-brand-primary font-medium text-sm hover:underline">
                          {s.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {guide.sections.map((section, si) => (
                <React.Fragment key={section.id}>
                <section id={section.id} className="scroll-mt-28 mt-12 first:mt-0">
                  <h2 className="text-2xl md:text-3xl font-bold playfair text-brand-dark mb-5">{section.heading}</h2>

                  {section.body?.map((p, i) => (
                    <p key={i} className="text-gray-700 leading-relaxed mb-4"><RichText text={p} /></p>
                  ))}

                  {section.list && (
                    <ul className="space-y-3 my-6">
                      {section.list.map((item, i) => (
                        <li key={i} className="flex gap-3 text-gray-700 leading-relaxed">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0" aria-hidden="true" />
                          <span><RichText text={item} /></span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="my-8 overflow-x-auto rounded-2xl border border-brand-dark/10">
                      <table className="w-full text-sm text-left border-collapse">
                        {section.table.caption && (
                          <caption className="text-left text-xs text-gray-500 px-5 py-3 bg-brand-bg">
                            {section.table.caption}
                          </caption>
                        )}
                        <thead>
                          <tr className="bg-brand-dark text-white">
                            {section.table.headers.map((h, i) => (
                              <th key={i} scope="col" className="px-5 py-3 font-bold text-xs uppercase tracking-wider whitespace-nowrap">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, ri) => (
                            <tr key={ri} className={ri % 2 ? 'bg-brand-bg' : 'bg-white'}>
                              {row.map((cell, ci) => (
                                <td key={ci} className="px-5 py-3 text-gray-700 align-top border-t border-brand-dark/5">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.callout && (
                    <aside className="my-8 flex gap-4 bg-brand-gold/10 border border-brand-gold/30 rounded-2xl p-6">
                      <Info size={20} className="text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-bold text-brand-dark mb-1">{section.callout.title}</p>
                        <p className="text-gray-700 text-sm leading-relaxed"><RichText text={section.callout.text} /></p>
                      </div>
                    </aside>
                  )}
                </section>

                {si === CTA_AFTER_SECTION &&
                  guide.sections.length >= CTA_MIN_SECTIONS &&
                  guide.related[0] && (
                    <InlineCTA link={guide.related[0]} guideTitle={guide.cardTitle} />
                  )}
                </React.Fragment>
              ))}
            </div>

            {guide.faqs && guide.faqs.length > 0 && (
              <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-soft border border-brand-dark/5">
                <h2 className="text-2xl md:text-3xl font-bold playfair text-brand-dark mb-8">Common questions</h2>
                <div className="space-y-6">
                  {guide.faqs.map((f, i) => (
                    <div key={i} className="border-b border-brand-dark/5 pb-6 last:border-0 last:pb-0">
                      <h3 className="font-bold text-brand-dark mb-2">{f.question}</h3>
                      <p className="text-gray-700 leading-relaxed text-[15px]"><RichText text={f.answer} /></p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <EndCTA links={guide.related} guideTitle={guide.cardTitle} />

            {guide.seeAlso && guide.seeAlso.length > 0 && (
              <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-soft border border-brand-dark/5">
                <h2 className="text-xl font-bold playfair text-brand-dark mb-4">Read next</h2>
                <ul className="space-y-3">
                  {guide.seeAlso.map(s => (
                    <li key={s.to}>
                      <Link to={s.to} className="inline-flex items-center gap-2 text-brand-primary font-bold text-sm hover:underline">
                        {s.label} <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>

          {/* Hidden below `lg`, where it used to stack at the very bottom —
              after "Read next" — and repeat, word for word, the tours EndCTA
              has already offered a screen earlier. On `lg` it is the sticky
              rail and stays in view the whole way down. */}
          <aside className="hidden lg:block lg:col-span-4">
            <div className="sticky top-8 space-y-4">
              <div className="bg-white rounded-[2rem] p-8 shadow-lift border border-brand-dark/5">
                <p className="text-xs uppercase font-bold text-gray-400 tracking-widest mb-4">
                  Tours that cover this
                </p>
                <ul className="space-y-5">
                  {guide.related.map(r => (
                    <li key={r.to}>
                      <Link to={r.to} className="font-bold text-brand-dark hover:text-brand-primary transition-colors block mb-1">
                        {r.label}
                      </Link>
                      <p className="text-xs text-gray-500 leading-relaxed">{r.note}</p>
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappHref(guide.cardTitle)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 block w-full text-center bg-brand-success/10 text-brand-success py-4 rounded-2xl font-bold hover:bg-brand-success hover:text-white transition-all"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default GuideDetail;
