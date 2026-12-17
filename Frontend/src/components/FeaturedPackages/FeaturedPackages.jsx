import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './FeaturedPackages.scss';

const EXPO_EASE = [0.16, 1, 0.3, 1];

const CATEGORIES = ['All', 'India', 'International', 'Honeymoon'];

const PACKAGES_DATA = [
  {
    id: 'kashmir-escape',
    num: '01',
    title: 'Kashmir Valley & Alpine Trails',
    route: 'Srinagar • Gulmarg • Pahalgam',
    duration: '6D / 5N',
    category: 'India',
    tags: ['All', 'India', 'Honeymoon'],
    price: '₹24,999',
    summary:
      'Dal Lake heritage houseboat stay, Gondola passes, and private chauffeur transfers.',
    image:
      'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=85',
    alt: 'Snow-capped peaks and pine forests in Kashmir valley',
  },
  {
    id: 'kerala-serenity',
    num: '02',
    title: 'Kerala Backwaters & Mist Hills',
    route: 'Munnar • Thekkady • Alleppey',
    duration: '5D / 4N',
    category: 'India',
    tags: ['All', 'India', 'Honeymoon'],
    price: '₹19,499',
    summary:
      'Private luxury houseboat cruise, misty tea estate walks, and Ayurvedic stays.',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85',
    alt: 'Traditional wooden houseboat on calm Kerala backwaters',
  },
  {
    id: 'amalfi-coast',
    num: '03',
    title: 'Amalfi & Tuscan Sunlit Escape',
    route: 'Rome • Positano • Florence',
    duration: '7D / 6N',
    category: 'International',
    tags: ['All', 'International', 'Honeymoon'],
    price: '₹1,18,000',
    summary:
      'Cliffside boutique hotels, private Capri boat charter, and high-speed rail passes.',
    image:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85',
    alt: 'Colorful cliffside village overlooking the Amalfi coastline',
  },
  {
    id: 'kyoto-fuji',
    num: '04',
    title: 'Kyoto Temples & Mount Fuji',
    route: 'Tokyo • Hakone • Kyoto',
    duration: '7D / 6N',
    category: 'International',
    tags: ['All', 'International'],
    price: '₹1,32,000',
    summary:
      'Ryokan hot-spring retreat, Shinkansen bullet train passes, and tea rituals.',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85',
    alt: 'Traditional pagoda in Kyoto illuminated at dusk',
  },
];

const HEADLINE_LINES = [
  'Signature journeys,',
  'ready to tailor.',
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
  hidden: { y: 18, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: EXPO_EASE },
  },
};

const FeaturedPackages = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPackages = PACKAGES_DATA.filter((pkg) =>
    pkg.tags.includes(activeCategory)
  );

  return (
    <section
      className="packages-sec"
      aria-labelledby="featured-packages-heading"
    >
      <div className="container">
        {/* Editorial Section Header + Interactive Filter Tabs */}
        <motion.div
          className="packages-sec__header"
          variants={headerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="packages-sec__heading-block">
            <motion.div className="packages-sec__eyebrow" variants={fadeUp}>
              <span className="packages-sec__eyebrow-dot" aria-hidden="true" />
              <span>Featured Packages</span>
            </motion.div>

            <h2 id="featured-packages-heading" className="packages-sec__title">
              {HEADLINE_LINES.map((line, idx) => (
                <span key={idx} className="packages-sec__title-mask">
                  <motion.span
                    className={`packages-sec__title-line ${
                      idx === 1 ? 'packages-sec__title-line--accent' : ''
                    }`}
                    variants={lineReveal}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>

          {/* Interactive Category Switcher */}
          <motion.div
            className="packages-sec__filters"
            role="tablist"
            aria-label="Filter travel packages"
            variants={fadeUp}
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`packages-sec__filter-btn ${
                    isActive ? 'packages-sec__filter-btn--active' : ''
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="packages-active-filter"
                      className="packages-sec__filter-bg"
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="packages-sec__filter-label">{category}</span>
                </button>
              );
            })}
          </motion.div>
        </motion.div>

        {/* 4-Cards-in-One-Line Grid (Desktop) -> 2-Col (Tablet) -> 1-Col (200px Mobile) */}
        <motion.div layout className="packages-sec__grid">
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg, index) => (
              <motion.article
                key={pkg.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: EXPO_EASE,
                }}
                className="pkg-card"
              >
                {/* Visual Frame */}
                <Link
                  to="/packages"
                  className="pkg-card__media"
                  aria-label={`Explore ${pkg.title}`}
                >
                  <img
                    src={pkg.image}
                    alt={pkg.alt}
                    className="pkg-card__img"
                    loading="lazy"
                  />
                  <div className="pkg-card__scrim" aria-hidden="true" />

                  <div className="pkg-card__top-meta">
                    <span className="pkg-card__num">{pkg.num}</span>
                    <div className="pkg-card__badges">
                      <span className="pkg-card__badge pkg-card__badge--dark">
                        {pkg.duration}
                      </span>
                      <span className="pkg-card__badge pkg-card__badge--light">
                        {pkg.category}
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Row-Locked Body */}
                <div className="pkg-card__body">
                  <span className="pkg-card__route">{pkg.route}</span>

                  <h3 className="pkg-card__title">
                    <Link to="/packages">{pkg.title}</Link>
                  </h3>

                  <p className="pkg-card__summary">{pkg.summary}</p>

                  {/* Straight-Line Locked Footer */}
                  <div className="pkg-card__footer">
                    <div className="pkg-card__price-box">
                      <span className="pkg-card__price-label">From</span>
                      <div className="pkg-card__price-row">
                        <span className="pkg-card__price">{pkg.price}</span>
                        <span className="pkg-card__per">/ person</span>
                      </div>
                    </div>

                    <Link
                      to="/packages"
                      className="pkg-card__btn"
                      aria-label={`View itinerary for ${pkg.title}`}
                    >
                      <span>Itinerary</span>
                      <span className="pkg-card__btn-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Section CTA -> /packages */}
        <motion.div
          className="packages-sec__bottom"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EXPO_EASE }}
        >
          <p className="packages-sec__note">
            Every package can be customized for dates, hotel tier, and private
            experiences.
          </p>

          <Link to="/packages" className="packages-sec__all-btn">
            <span className="packages-sec__all-fill" aria-hidden="true" />
            <span className="packages-sec__all-text">View All Packages</span>
            <span className="packages-sec__all-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedPackages;