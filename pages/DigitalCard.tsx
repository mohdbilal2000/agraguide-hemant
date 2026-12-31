import React, { useState } from 'react';
import { useCopyEmail } from '../components/EmailLink';
import {
  Phone, Mail, Globe, MapPin,
  Share2, Check, ShieldCheck, Instagram, Star
} from 'lucide-react';
import { GOOGLE_LISTING_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '../constants';
import OptimizedImage from '../components/OptimizedImage';
import SEO from '../components/SEO';

const PHONE = '+919217519989';
const CARD_URL = 'https://indiventuretravellers.com/digital-card';
const INSTAGRAM = 'https://www.instagram.com/indiventuretravellers/';

const DigitalCard: React.FC = () => {
  const { copied: emailCopied, copy: copyEmail } = useCopyEmail('indiventuretravellers@gmail.com');
  const [copied, setCopied] = useState(false);

  // Web Share where the device supports it; clipboard everywhere else.
  // The old button did nothing at all, which is worse than either.
  const handleShare = async () => {
    const data = {
      title: 'Indiventure Travellers — Hemant Kumar',
      text: 'Licensed heritage guide in Agra & Delhi',
      url: CARD_URL
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(CARD_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* user dismissed the share sheet, or clipboard is unavailable */
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center p-4">
      {/* Without this the page inherited the homepage's title and canonical,
          so Google read it as a duplicate of "/" and dropped it — which the
          prerender check reported on every build. It stays indexable because
          it carries the same name, address and phone as the schema, and it is
          listed in the sitemap. */}
      <SEO
        title="Contact Card — Hemant Kumar, Indiventure Travellers"
        description="Phone, WhatsApp, email and Instagram for Indiventure Travellers — government-licensed heritage guides based in New Delhi, running private tours of Delhi, Agra and Jaipur."
        canonical="/digital-card"
        pageType="ContactPage"
        breadcrumbs={[{ name: 'Contact Card' }]}
      />
      <div className="bg-brand-bg w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden relative">
        <div className="h-32 bg-brand-primary" />
        <div className="px-8 pb-10 -mt-16 text-center">
          <div className="w-32 h-32 rounded-full border-4 border-brand-bg shadow-xl mx-auto overflow-hidden bg-white mb-6 flex items-center justify-center p-3">
            <OptimizedImage
              src="/logo-512.webp"
              alt="Indiventure Travellers"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-3xl font-bold playfair text-brand-dark mb-1">Hemant Kumar</h1>
          <p className="text-brand-primary font-bold text-sm tracking-widest uppercase mb-4">
            Heritage Guide &middot; Indiventure Travellers
          </p>

          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-1.5 bg-brand-success/10 text-brand-success px-4 py-1.5 rounded-full text-xs font-bold">
              <ShieldCheck size={13} aria-hidden="true" /> Ministry of Tourism Licensed
            </div>
          </div>

          {/* This card is handed over at the end of a tour, so the review ask
              is the first thing on it and the only gold button. Everything
              below it is for later -- a return trip, or a friend who asks. */}
          <div className="space-y-3">
            <a
              href={GOOGLE_LISTING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-brand-gold text-brand-dark rounded-2xl shadow-sm hover:brightness-95 transition-all"
            >
              <Star className="shrink-0 fill-brand-dark" size={20} aria-hidden="true" />
              <span className="flex-grow">
                <span className="font-bold inter block">Leave a review</span>
                <span className="text-xs opacity-75 inter">
                  {GOOGLE_RATING} from {GOOGLE_REVIEW_COUNT} on Google · takes a minute
                </span>
              </span>
            </a>
            <a href={`tel:${PHONE}`} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-brand-dark/5 hover:bg-brand-primary hover:text-white transition-all group">
              <Phone className="text-brand-primary group-hover:text-white shrink-0" size={20} aria-hidden="true" />
              <span className="font-bold inter">+91 92175 19989</span>
            </a>
            <a
              href={`https://wa.me/919217519989`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-brand-dark/5 hover:bg-brand-success hover:text-white transition-all group"
            >
              <Globe className="text-brand-success group-hover:text-white shrink-0" size={20} aria-hidden="true" />
              <span className="font-bold inter">Chat on WhatsApp</span>
            </a>
            <a href="mailto:indiventuretravellers@gmail.com" onClick={copyEmail} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-brand-dark/5 hover:bg-brand-primary hover:text-white transition-all group">
              <Mail className="text-brand-primary group-hover:text-white shrink-0" size={20} aria-hidden="true" />
              <span className="font-bold inter break-all">{emailCopied ? 'Address copied' : 'indiventuretravellers@gmail.com'}</span>
            </a>
            <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-brand-dark/5">
              <MapPin className="text-brand-gold shrink-0" size={20} aria-hidden="true" />
              <span className="font-medium inter text-gray-500">Agra &amp; Delhi, India</span>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-brand-dark/5 flex justify-center gap-10">
            <button
              onClick={handleShare}
              className="flex flex-col items-center gap-2 text-gray-400 hover:text-brand-primary transition-colors"
            >
              {copied ? <Check size={24} className="text-brand-success" aria-hidden="true" /> : <Share2 size={24} aria-hidden="true" />}
              <span className="text-[10px] font-bold uppercase tracking-widest">
                {copied ? 'Link copied' : 'Share card'}
              </span>
            </button>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-gray-400 hover:text-brand-primary transition-colors"
            >
              <Instagram size={24} aria-hidden="true" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Follow</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalCard;
