import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Testimonials.scss';

const EXPO_EASE = [0.16, 1, 0.3, 1];

const TESTIMONIALS_DATA = [
  {
    id: 'mehta-kashmir',
    num: '01',
    quote:
      'Traveling with my parents and six-year-old usually means constant logistics stress. Kairos paced every day around us—from a quiet Dal Lake shikara morning to a private heated SUV in Gulmarg.',
    author: 'Aarav & Meera Mehta',
    location: 'Mumbai',
    trip: 'Kashmir Valley • 6D / 5N Family Escape',
    image:
      'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=85',
    alt: 'Serene morning view over Dal Lake and mountains in Kashmir',
  },
  {
    id: 'kapoor-amalfi',
    num: '02',
    quote:
      'We wanted a honeymoon that felt effortless rather than over-scheduled. Every cliffside boutique hotel, sunset boat charter in Positano, and rail transfer clicked into place without a single phone call.',
    author: 'Rohan & Ananya Kapoor',
    location: 'Bengaluru',
    trip: 'Amalfi & Tuscany • 7D / 6N Honeymoon',
    image:
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=85',
    alt: 'Sunlit Italian coastal cliffs overlooking the Mediterranean Sea',
  },
  {
    id: 'sharma-kerala',
    num: '03',
    quote:
      'Instead of rushing through five tourist spots a day, we spent two unhurried mornings in a Munnar tea estate and drifted through silent Alleppey canals. Best family holiday we have taken in years.',
    author: 'Vikramaditya Sharma',
    location: 'New Delhi',
    trip: 'Kerala Backwaters • 5D / 4N Slow Retreat',
    image:
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=85',
    alt: 'Rolling green tea hills in Munnar, Kerala',
  },
  {
    id: 'nair-kyoto',
    num: '04',
    quote:
      'From pre-booked Shinkansen seats to a hidden ryokan in Hakone with private onsen views of Mount Fuji, their local concierge team thought of details we would have missed on our own.',
    author: 'Siddharth & Kavya Nair',
    location: 'Pune',
    trip: 'Kyoto & Mount Fuji • 7D / 6N Cultural Journey',
    image:
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=85',
    alt: 'Traditional wooden architecture and autumn foliage in Kyoto',
  },
];

const HEADLINE_LINES = [
  'Words from travelers',
  'who slowed down.',
];

const headerStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const lineReveal = {
  hidden: { y: '112%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.85, ease: EXPO_EASE },
  },
};

const fadeUp = {
  hidden: { y: 16, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: EXPO_EASE },
  },
};

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS_DATA[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  return (
    <section className="testi-sec" aria-labelledby="testimonials-heading">
      <div className="container testi-sec__container">
        {/* Top Editorial Header */}
        <motion.div
          className="testi-sec__header"
          variants={headerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="testi-sec__heading-block">
            <motion.div className="testi-sec__eyebrow" variants={fadeUp}>
              <span className="testi-sec__eyebrow-dot" aria-hidden="true" />
              <span>Guest Stories</span>
            </motion.div>

            <h2 id="testimonials-heading" className="testi-sec__title">
              {HEADLINE_LINES.map((line, idx) => (
                <span key={idx} className="testi-sec__title-mask">
                  <motion.span
                    className={`testi-sec__title-line ${
                      idx === 1 ? 'testi-sec__title-line--accent' : ''
                    }`}
                    variants={lineReveal}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>

          <motion.div className="testi-sec__summary-badge" variants={fadeUp}>
            <span className="testi-sec__stars" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
            <span className="testi-sec__score">
              4.9 / 5 Average • 2,400+ Verified Trips
            </span>
          </motion.div>
        </motion.div>

        {/* Split Editorial Spotlight Stage */}
        <motion.div
          className="testi-stage"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: EXPO_EASE }}
        >
          {/* Left Trip Memory Visual */}
          <div className="testi-stage__media">
            <AnimatePresence mode="sync">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.alt}
                className="testi-stage__img"
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: EXPO_EASE }}
              />
            </AnimatePresence>
            <div className="testi-stage__scrim" aria-hidden="true" />

            <div className="testi-stage__trip-tag">
              <span className="testi-stage__trip-dot" aria-hidden="true" />
              <span>{current.trip}</span>
            </div>
          </div>

          {/* Right Editorial Narrative & Interactive Controls */}
          <div className="testi-stage__content">
            <div className="testi-stage__quote-wrap">
              <span className="testi-stage__mark" aria-hidden="true">
                “
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.42, ease: EXPO_EASE }}
                  className="testi-stage__story"
                >
                  <blockquote className="testi-stage__quote">
                    {current.quote}
                  </blockquote>

                  <div className="testi-stage__author-row">
                    <div className="testi-stage__author-info">
                      <span className="testi-stage__author">
                        {current.author}
                      </span>
                      <span className="testi-stage__location">
                        {current.location} • Verified Traveler
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Chapter Switcher + Prev/Next Controls */}
            <div className="testi-controls">
              <div
                className="testi-controls__chapters"
                role="tablist"
                aria-label="Select traveler testimonial"
              >
                {TESTIMONIALS_DATA.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Read story from ${item.author}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`testi-controls__tab ${
                        isActive ? 'testi-controls__tab--active' : ''
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="testi-active-pill"
                          className="testi-controls__tab-bg"
                          transition={{
                            type: 'spring',
                            stiffness: 400,
                            damping: 32,
                          }}
                        />
                      )}
                      <span className="testi-controls__tab-num">{item.num}</span>
                    </button>
                  );
                })}
              </div>

              <div className="testi-controls__arrows">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="testi-controls__arrow-btn"
                  aria-label="Previous guest story"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="testi-controls__arrow-btn"
                  aria-label="Next guest story"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;