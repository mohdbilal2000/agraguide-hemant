import React from 'react';
import { motion } from 'framer-motion';
import OptimizedImage from '../components/OptimizedImage';
import { Award, ShieldCheck, Heart, History, Users, MapPin, BadgeCheck } from 'lucide-react';
import SEO from '../components/SEO';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-brand-bg min-h-screen">
      <SEO title="..." description="..." canonical="/about" pageType="AboutPage" breadcrumbs={[{ name: 'About' }]} />
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <span className="text-brand-primary font-bold tracking-widest text-xs uppercase block">Our Legacy</span>
            <h1 className="text-5xl md:text-7xl font-bold playfair text-brand-dark leading-tight">Authentic Heritage Since 2015</h1>
            <p className="text-xl text-gray-600 leading-relaxed font-light italic">"We don't just show you the Taj Mahal; we reveal the stories etched in its marble."</p>
            <p className="text-lg text-gray-500 leading-relaxed inter">Indiventure Travellers is a small private tour company working out of New Delhi, running government-licensed-guide tours of the Taj Mahal, Agra, Delhi, Jaipur and the wider Golden Triangle. Small enough that the person who answers your message is the person you travel with.</p>
            {/* These read "25+ Years Experience" and "150k+ Happy Guests". The
                company was founded in 2015, which the schema, llms.txt and this
                page's own heading all state, and it has 24 Google reviews. Both
                numbers were invented, and on the page whose only job is being
                believed. Replaced with the two figures that can be checked. */}
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <h4 className="text-4xl font-bold playfair text-brand-primary">2015</h4>
                <p className="text-sm font-bold text-brand-dark uppercase tracking-widest">Guiding Since</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold playfair text-brand-primary">{GOOGLE_RATING}</h4>
                <p className="text-sm font-bold text-brand-dark uppercase tracking-widest">From {GOOGLE_REVIEW_COUNT} Google reviews</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            {/* The hero was a photograph of the Taj Mahal at dawn, which every
                tour operator in India has. The one thing no competitor has is
                the person you actually travel with, and the reviews already
                name him — so he belongs here instead of the monument. */}
            <div className="rounded-[3rem] overflow-hidden shadow-2xl h-[600px] relative">
              <OptimizedImage
                src="/hemant-guide.webp"
                alt="Hemant Kumar with a cup of chai at a stall in Old Delhi"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white z-10">
                <p className="font-bold text-2xl playfair">Hemant Kumar</p>
                <p className="text-white/80 text-sm">Heritage guide · Delhi, Agra and Jaipur</p>
              </div>
            </div>
            {/* This card read "UNESCO Specialists", which names a designation
                nobody here holds. The licence is real and checkable; the
                UNESCO affiliation was not. */}
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2rem] shadow-2xl max-w-xs border border-brand-dark/5 z-10">
              <Award className="text-brand-gold mb-4" size={32} />
              <h4 className="font-bold text-brand-dark mb-2">Government-licensed</h4>
              <p className="text-sm text-gray-500">Guide licences in India are issued by the state tourism department and can be asked for at the gate. Ask to see ours.</p>
            </div>
            <div className="absolute top-10 right-10 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-brand-dark/5 z-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-brand-primary/20 bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                  <BadgeCheck size={22} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-bold text-brand-dark text-sm">Private tours only</p>
                  <p className="text-xs text-gray-500">No joined groups</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Heritage Gallery Section */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold playfair text-brand-dark mb-6">Our Perspective</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Capturing the soul of India through our expert lens and deep local knowledge.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-80 rounded-[2rem] overflow-hidden shadow-lg">
              <OptimizedImage src="/rajasthan-palace-hotel.webp" alt="A heritage palace hotel in Rajasthan" />
            </div>
            {/* This slot held /red-fort-delhi.webp captioned "Humayun Tomb
                Delhi" — the wrong monument under the wrong name. It is also
                the one place on the site headed "capturing the soul of India"
                that showed no one actually travelling with us. */}
            <div className="h-80 rounded-[2rem] overflow-hidden shadow-lg md:translate-y-8">
              <OptimizedImage
                src="/holi-group-delhi.webp"
                alt="A tour group covered head to toe in colour at a Holi celebration in Delhi"
              />
            </div>
            <div className="h-80 rounded-[2rem] overflow-hidden shadow-lg">
              <OptimizedImage src="/taj-mahal-reflection.webp" alt="Taj Mahal Detail" />
            </div>
          </div>
        </section>

        <div className="bg-white rounded-[4rem] p-12 md:p-24 shadow-xl mb-32 border border-brand-dark/5">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold playfair text-brand-dark mb-6">Our Core Values</h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: ShieldCheck, title: 'Absolute Integrity', desc: 'No hidden shopping stops, no commissions, just pure historical discovery and transparency.' },
              // This read "We support local artisan communities and traditional
              // craftsmen directly through our cultural initiatives", which
              // names no initiative and cannot be checked. Replaced with a
              // position the site actually takes, on every page that touches
              // Amber Fort.
              { icon: Heart, title: 'Some Things We Refuse', desc: 'No elephant rides at Amber Fort. The welfare concerns are well documented, and a jeep goes to the same gate.' },
              { icon: History, title: 'Facts We Check', desc: 'Timings, closures and entry fees come from the monument authorities, and we correct them here when they change — not when an article is due a refresh.' }
            ].map((value, i) => (
              <div key={i} className="text-center space-y-6">
                <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary mx-auto">
                  <value.icon size={32} />
                </div>
                <h4 className="text-2xl font-bold playfair text-brand-dark">{value.title}</h4>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
