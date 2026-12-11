export interface Tour {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: number | 'Custom Quote';
  originalPrice?: number;
  discount?: string;
  image: string;
  category: string;
  /* `rating` and `reviewsCount` used to live here, carrying invented figures
     that summed to 9,300 reviews against 13 real ones. Nothing rendered them
     and no schema read them, but one line adding aggregateRating would have
     published the lot. Per-tour ratings belong here only if a platform
     actually publishes one for that tour. */
  highlights: string[];
  itinerary?: { time: string; activity: string }[];
  isMostBooked?: boolean;
  pickup?: 'Available' | 'N/A';
  tags?: string[];

  /* ── Detail-page content ───────────────────────────────────────────────
     A tour page with only a description and an itinerary carries around 150
     words, which is not enough to rank against a marketplace listing. The
     fields below carry the rest, and every claim in them must already be
     true of how the tours are actually run — the FAQs on /faq are the
     source of record for tickets, payment, cancellation and vehicles. */

  /** Two or three paragraphs expanding on `description`. */
  overview?: string[];
  /** What the price covers. Keep wording consistent across tours. */
  included?: string[];
  /** What it does not — stated plainly rather than left to be discovered. */
  notIncluded?: string[];
  /** Practical things worth knowing before booking. */
  goodToKnow?: { title: string; text: string }[];
  /** Rendered on the page and emitted as FAQPage schema. */
  faqs?: { question: string; answer: string }[];
}

export interface GuidePackage {
  id: string;
  name: string;
  price: string;
  color: string;
  features: string[];
  icon: string;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  toursCount: number;
}

export interface Review {
  id: string;
  author: string;
  /** Google does not publish reviewer location, so this is omitted rather than guessed. */
  location?: string;
  rating: number;
  text: string;
  /** Month-level: Google only exposes relative timestamps ("2 months ago"). */
  date: string;
  /** Platform the review was left on, shown when no location is available. */
  source?: 'Google';
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  image: string;
  date: string;
  category: string;
  author: string;
}

/* ── Travel guides (evergreen reference content at /guides) ──────────────
   Deliberately structured rather than one content string: these pages carry
   H2/H3 hierarchy, comparison tables and callouts, none of which survive a
   flat string. */

export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  /** Rendered as an <h2>. Used to build the on-page contents list. */
  heading: string;
  /** Anchor id — keep short, lowercase, hyphenated. */
  id: string;
  /** Paragraphs, in order. */
  body?: string[];
  /** Bulleted list rendered after the paragraphs. */
  list?: string[];
  table?: GuideTable;
  /** Highlighted aside — use sparingly, for the one thing people miss. */
  callout?: { title: string; text: string };
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideLink {
  label: string;
  to: string;
  /** One line on why this tour answers what they just read. */
  note: string;
}

/** Topic group a guide sits under on the /guides index. */
export type GuideTopic =
  | 'first-time'
  | 'delhi'
  | 'delhi-monuments'
  | 'agra'
  | 'agra-monuments'
  | 'jaipur';

export interface Guide {
  slug: string;
  /** Which group this guide is listed under. Every guide needs one. */
  topic: GuideTopic;
  /** <title> tag — may differ from the on-page H1. */
  metaTitle: string;
  metaDescription: string;
  /** Single on-page H1. */
  h1: string;
  /** Card title on the index page. */
  cardTitle: string;
  cardSummary: string;
  image: string;
  /** ISO date, e.g. '2026-09-16'. Shown to readers and used in schema. */
  updated: string;
  /**
   * For a guide about one monument: the place the page is actually about.
   * Without it the page describes itself to a search engine only as an
   * Article — prose that happens to mention a fort — rather than as a page
   * about the fort. `alsoKnownAs` carries the names people type but the page
   * may never use: "lal qila" and its spellings draw over a thousand
   * impressions a month on a page that did not contain the words.
   */
  place?: {
    name: string;
    alsoKnownAs?: string[];
    city: string;
    /** Free text: who the place suits, e.g. 'History, Architecture'. */
    touristType?: string;
    /** Only where entry to the place itself costs nothing. */
    freeEntry?: boolean;
  };
  /** Lead paragraph — answers the query in the first two sentences. */
  intro: string[];
  sections: GuideSection[];
  faqs?: GuideFaq[];
  /** Commercial links, shown after the informational job is done. */
  related: GuideLink[];
  /** Other guides worth reading next. */
  seeAlso?: { label: string; to: string }[];
}
