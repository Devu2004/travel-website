import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './PopularDestinations.scss';

const EXPO_EASE = [0.16, 1, 0.3, 1];

const DESTINATIONS_LIST = [
  {
    id: 'ladakh',
    num: '01',
    name: 'Ladakh & Nubra',
    region: 'India • Himalayas',
    vibe: 'High-Altitude Passes & Stargazing Camps',
    packagesCount: '8 Curated Trips',
    bestSeason: 'May – Sep',
    startingPrice: '₹28,500',
    image:
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1400&q=85',
    alt: 'Turquoise Pangong lake framed by rugged Himalayan mountains in Ladakh',
  },
  {
    id: 'rajasthan',
    num: '02',
    name: 'Udaipur & Jaipur',
    region: 'India • Royal Heritage',
    vibe: 'Lakefront Palaces & Desert Courtyard Stays',
    packagesCount: '11 Curated Trips',
    bestSeason: 'Oct – Mar',
    startingPrice: '₹18,900',
    image:
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1400&q=85',
    alt: 'Grand sandstone architecture and royal courtyard in Rajasthan',
  },
  {
    id: 'bali',
    num: '03',
    name: 'Bali & Ubud',
    region: 'Indonesia • Tropics',
    vibe: 'Private Jungle Pool Villas & Cliff Temples',
    packagesCount: '9 Curated Trips',
    bestSeason: 'Apr – Oct',
    startingPrice: '₹46,000',
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=85',
    alt: 'Lush emerald rice terraces and tropical palms in Ubud, Bali',
  },
  {
    id: 'switzerland',
    num: '04',
    name: 'Swiss Alps',
    region: 'Europe • Alpine Rail',
    vibe: 'Glacier Express Routes & Lakeside Chalets',
    packagesCount: '6 Curated Trips',
    bestSeason: 'Jun – Sep',
    startingPrice: '₹1,45,000',
    image:
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=85',
    alt: 'Scenic alpine village nestled beneath snow-dusted Swiss peaks',
  },
  {
    id: 'vietnam',
    num: '05',
    name: 'Vietnam Coast',
    region: 'Southeast Asia • Culture',
    vibe: 'Lantern-Lit Hoi An & Emerald Limestone Bays',
    packagesCount: '7 Curated Trips',
    bestSeason: 'Feb – Apr',
    startingPrice: '₹42,500',
    image:
      'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=85',
    alt: 'Limestone karsts rising out of calm emerald waters in Vietnam',
  },
];

const HEADLINE_LINES = [
  'Iconic destinations,',
  'curated by season.',
];

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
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

const PopularDestinations = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = DESTINATIONS_LIST[activeIndex];

  return (
    <section
      className="dest-sec"
      aria-labelledby="popular-destinations-heading"
    >
      <div className="container dest-sec__grid">
        {/* Left Interactive Editorial Index */}
        <motion.div
          className="dest-sec__left"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Compact Header */}
          <div className="dest-sec__header">
            <motion.div className="dest-sec__eyebrow" variants={fadeUp}>
              <span className="dest-sec__eyebrow-dot" aria-hidden="true" />
              <span>Popular Destinations</span>
            </motion.div>

            <h2 id="popular-destinations-heading" className="dest-sec__title">
              {HEADLINE_LINES.map((line, idx) => (
                <span key={idx} className="dest-sec__title-mask">
                  <motion.span
                    className={`dest-sec__title-line ${
                      idx === 1 ? 'dest-sec__title-line--accent' : ''
                    }`}
                    variants={lineReveal}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>

          {/* Interactive Hover / Tap Destination Rows */}
          <div
            className="dest-sec__list"
            role="tablist"
            aria-label="Select a popular destination to preview"
          >
            {DESTINATIONS_LIST.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`dest-row ${isActive ? 'dest-row--active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dest-active-indicator"
                      className="dest-row__highlight"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}

                  <span className="dest-row__num">{item.num}</span>

                  <div className="dest-row__info">
                    <span className="dest-row__name">{item.name}</span>
                    <span className="dest-row__region">{item.region}</span>
                  </div>

                  <span className="dest-row__count">{item.packagesCount}</span>

                  <span className="dest-row__arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bottom Section CTA -> /destinations */}
          <motion.div className="dest-sec__footer" variants={fadeUp}>
            <Link to="/destinations" className="dest-sec__cta">
              <span className="dest-sec__cta-fill" aria-hidden="true" />
              <span className="dest-sec__cta-text">Explore All Destinations</span>
              <span className="dest-sec__cta-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>

            <span className="dest-sec__hint">
              Hover or tap any destination to preview
            </span>
          </motion.div>
        </motion.div>

        {/* Right Live Visual Preview Stage */}
        <motion.div
          className="dest-sec__right"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: EXPO_EASE }}
        >
          <div className="dest-stage">
            <AnimatePresence mode="sync">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.alt}
                className="dest-stage__img"
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: EXPO_EASE }}
              />
            </AnimatePresence>

            <div className="dest-stage__scrim" aria-hidden="true" />

            {/* Top Floating Season & Package Count Badges */}
            <div className="dest-stage__top">
              <span className="dest-stage__pill dest-stage__pill--dark">
                Best: {current.bestSeason}
              </span>
              <span className="dest-stage__pill dest-stage__pill--light">
                From {current.startingPrice}
              </span>
            </div>

            {/* Bottom Glass Narrative Card */}
            <div className="dest-stage__bottom">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EXPO_EASE }}
                  className="dest-stage__meta"
                >
                  <span className="dest-stage__region">{current.region}</span>
                  <h3 className="dest-stage__title">{current.name}</h3>
                  <p className="dest-stage__vibe">{current.vibe}</p>
                </motion.div>
              </AnimatePresence>

              <Link
                to="/destinations"
                className="dest-stage__btn"
                aria-label={`View ${current.name} trips`}
              >
                <span>View Trips</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularDestinations;