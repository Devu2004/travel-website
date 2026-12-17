import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Packages.scss';

const EXPO_EASE = [0.16, 1, 0.3, 1];

const CATEGORIES = ['All', 'India', 'International', 'Honeymoon', 'Family'];

const ALL_PACKAGES = [
  {
    id: 'kashmir-valley',
    num: '01',
    title: 'Kashmir Valley & Alpine Trails',
    route: 'Srinagar • Gulmarg • Pahalgam',
    duration: '6D / 5N',
    category: 'India',
    tags: ['All', 'India', 'Honeymoon', 'Family'],
    price: '₹24,999',
    bestTime: 'Mar – Oct',
    summary:
      'Heritage Dal Lake houseboat stay, Gondola phase tickets, and private heated SUV transfers.',
    highlights: ['Houseboat Stay', 'Gondola Pass', 'Private SUV'],
    image:
      'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1400&q=85',
    alt: 'Snow-capped peaks and pine forests in Kashmir valley',
    itinerary: [
      { day: 'Day 01', plan: 'Arrive in Srinagar, sunset Shikara ride & heritage houseboat check-in.' },
      { day: 'Day 02', plan: 'Mughal Gardens walk & transfer to Gulmarg alpine meadow.' },
      { day: 'Day 03', plan: 'Gulmarg Gondola Phase 1 & 2 experience with leisure snow trails.' },
      { day: 'Day 04', plan: 'Scenic drive along Lidder River to Pahalgam valley.' },
      { day: 'Day 05', plan: 'Aru & Betaab Valley excursion, evening return to Srinagar.' },
      { day: 'Day 06', plan: 'Unhurried lakeside breakfast & private airport drop.' },
    ],
    inclusions: [
      '5 nights in handpicked boutique hotels & deluxe houseboat',
      'Daily breakfast & traditional Wazwan dinner',
      'Dedicated local chauffeur & private SUV throughout',
      'Shikara cruise & pre-booked Gondola tickets',
    ],
  },
  {
    id: 'kerala-backwaters',
    num: '02',
    title: 'Kerala Backwaters & Mist Hills',
    route: 'Munnar • Thekkady • Alleppey',
    duration: '5D / 4N',
    category: 'India',
    tags: ['All', 'India', 'Honeymoon', 'Family'],
    price: '₹19,499',
    bestTime: 'Sep – Mar',
    summary:
      'Private luxury houseboat cruise, misty tea estate walks, and curated Ayurvedic stays.',
    highlights: ['Private Houseboat', 'Tea Estates', 'All Meals on Cruise'],
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=85',
    alt: 'Traditional wooden houseboat on calm Kerala backwaters',
    itinerary: [
      { day: 'Day 01', plan: 'Kochi arrival & scenic drive past waterfalls into Munnar hills.' },
      { day: 'Day 02', plan: 'Private tea plantation walk, Eravikulam ridge & sunset viewpoint.' },
      { day: 'Day 03', plan: 'Transfer to Thekkady spice gardens & Periyar lake boat safari.' },
      { day: 'Day 04', plan: 'Board private Alleppey houseboat with onboard chef & village cruise.' },
      { day: 'Day 05', plan: 'Morning canal breakfast, Fort Kochi heritage stop & departure.' },
    ],
    inclusions: [
      '3 nights in hillside boutique resorts + 1 night private houseboat',
      'Daily breakfast & all freshly cooked meals on the houseboat',
      'Private AC sedan/SUV with English-speaking driver',
      'Guided tea estate & spice plantation experiences',
    ],
  },
  {
    id: 'ladakh-expedition',
    num: '03',
    title: 'Ladakh & Nubra Stargazing Route',
    route: 'Leh • Nubra Valley • Pangong',
    duration: '6D / 5N',
    category: 'India',
    tags: ['All', 'India', 'Family'],
    price: '₹28,500',
    bestTime: 'May – Sep',
    summary:
      'Slow-acclimatized Himalayan circuit with luxury desert camps and Pangong lakeside cottages.',
    highlights: ['Acclimatized Pace', 'Luxury Camps', 'Inner Line Permits'],
    image:
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1400&q=85',
    alt: 'Turquoise Pangong lake framed by rugged Himalayan mountains',
    itinerary: [
      { day: 'Day 01', plan: 'Leh arrival, complete rest for acclimatization & evening Shanti Stupa.' },
      { day: 'Day 02', plan: 'Sham Valley monasteries, Magnetic Hill & Indus-Zanskar confluence.' },
      { day: 'Day 03', plan: 'Cross Khardung La pass into Nubra Valley, Hunder dunes at dusk.' },
      { day: 'Day 04', plan: 'Diskit Monastery & scenic Shyok river drive to Pangong Tso.' },
      { day: 'Day 05', plan: 'Sunrise by Pangong Lake & return over Chang La to Leh.' },
      { day: 'Day 06', plan: 'Morning Leh market stroll & airport transfer.' },
    ],
    inclusions: [
      '5 nights across boutique Leh hotels & heated Swiss camps',
      'Daily breakfast & dinner with oxygen backup in vehicle',
      'All Inner Line Permits & wildlife sanctuary fees',
      'Experienced high-altitude mountain driver',
    ],
  },
  {
    id: 'rajasthan-royal',
    num: '04',
    title: 'Udaipur & Jaipur Heritage Trail',
    route: 'Udaipur • Jodhpur • Jaipur',
    duration: '6D / 5N',
    category: 'India',
    tags: ['All', 'India', 'Family', 'Honeymoon'],
    price: '₹22,900',
    bestTime: 'Oct – Mar',
    summary:
      'Restored haveli stays, private Lake Pichola sunset boat ride, and curated palace walks.',
    highlights: ['Heritage Havelis', 'Sunset Boat Ride', 'Private Guide'],
    image:
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1400&q=85',
    alt: 'Grand sandstone architecture and royal courtyard in Rajasthan',
    itinerary: [
      { day: 'Day 01', plan: 'Arrive in Udaipur, lakeside haveli check-in & sunset Lake Pichola cruise.' },
      { day: 'Day 02', plan: 'City Palace private tour, Bagore Ki Haveli & old city rooftop dinner.' },
      { day: 'Day 03', plan: 'Drive via Ranakpur marble temples to Jodhpur Blue City.' },
      { day: 'Day 04', plan: 'Mehrangarh Fort morning tour & onward transfer to Jaipur.' },
      { day: 'Day 05', plan: 'Amber Fort, Hawa Mahal & curated artisan bazaar walk.' },
      { day: 'Day 06', plan: 'Courtyard breakfast & Jaipur airport/station drop.' },
    ],
    inclusions: [
      '5 nights in heritage havelis & boutique courtyard hotels',
      'Daily breakfast & 1 complimentary rooftop dinner in Udaipur',
      'Private chauffeur-driven car across all cities',
      'Boat ride on Lake Pichola & local monument guides',
    ],
  },
  {
    id: 'amalfi-tuscany',
    num: '05',
    title: 'Amalfi & Tuscan Sunlit Escape',
    route: 'Rome • Positano • Florence',
    duration: '7D / 6N',
    category: 'International',
    tags: ['All', 'International', 'Honeymoon'],
    price: '₹1,18,000',
    bestTime: 'Apr – Oct',
    summary:
      'Cliffside boutique hotels, private Capri boat charter, and high-speed rail passes.',
    highlights: ['Cliffside Stays', 'Capri Boat Tour', 'High-Speed Rail'],
    image:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=85',
    alt: 'Colorful cliffside village overlooking the Amalfi coastline',
    itinerary: [
      { day: 'Day 01', plan: 'Rome arrival, private transfer & evening Trastevere walking tour.' },
      { day: 'Day 02', plan: 'Skip-the-line Colosseum & Vatican morning, afternoon at leisure.' },
      { day: 'Day 03', plan: 'High-speed train to Naples & private coastal transfer to Positano.' },
      { day: 'Day 04', plan: 'Small-group boat excursion to Capri & Blue Grotto coves.' },
      { day: 'Day 05', plan: 'Amalfi & Ravello cliff gardens, evening coastal dining.' },
      { day: 'Day 06', plan: 'Frecciarossa train to Florence & sunset Piazzale Michelangelo.' },
      { day: 'Day 07', plan: 'Morning espresso by the Arno & private airport transfer.' },
    ],
    inclusions: [
      '6 nights in 4-star boutique hotels with daily breakfast',
      'First-class Frecciarossa high-speed train tickets',
      'Capri island boat tour & private coastal transfers',
      'Schengen visa documentation & 24/7 concierge support',
    ],
  },
  {
    id: 'kyoto-fuji',
    num: '06',
    title: 'Kyoto Temples & Mount Fuji',
    route: 'Tokyo • Hakone • Kyoto',
    duration: '7D / 6N',
    category: 'International',
    tags: ['All', 'International', 'Family'],
    price: '₹1,32,000',
    bestTime: 'Mar – May & Oct – Nov',
    summary:
      'Ryokan hot-spring retreat, Shinkansen bullet train passes, and guided tea rituals.',
    highlights: ['Onsen Ryokan', 'Shinkansen Pass', 'Tea Ceremony'],
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=85',
    alt: 'Traditional pagoda in Kyoto illuminated at dusk',
    itinerary: [
      { day: 'Day 01', plan: 'Tokyo arrival, private transfer & evening Shibuya-Shinjuku stroll.' },
      { day: 'Day 02', plan: 'Asakusa Senso-ji temple, Meiji Shrine & Ginza cultural walk.' },
      { day: 'Day 03', plan: 'Transfer to Hakone, Lake Ashi cruise & traditional Onsen Ryokan stay.' },
      { day: 'Day 04', plan: 'Mount Fuji views & Shinkansen bullet train to Kyoto.' },
      { day: 'Day 05', plan: 'Fushimi Inari sunrise, private tea ceremony & Gion lantern lanes.' },
      { day: 'Day 06', plan: 'Arashiyama bamboo grove & Kinkaku-ji Golden Pavilion.' },
      { day: 'Day 07', plan: 'Morning Kyoto market & Kansai airport transfer.' },
    ],
    inclusions: [
      '5 nights in boutique city hotels + 1 night traditional Ryokan',
      'Daily breakfast & Kaiseki multi-course dinner in Hakone',
      'Reserved Shinkansen bullet train passes & pocket Wi-Fi',
      'Japan visa assistance & local bilingual concierge',
    ],
  },
];

const HERO_LINES = [
  'Curated packages,',
  'crafted to adapt.',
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

const Packages = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPkg, setSelectedPkg] = useState(null);

  const filteredPackages = ALL_PACKAGES.filter((pkg) =>
    pkg.tags.includes(activeCategory)
  );

  // Lock body scroll & listen for Escape when itinerary drawer/modal is open
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPkg(null);
    };

    if (selectedPkg) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPkg]);

  return (
    <div className="packages-page">
      {/* ==========================================
          1. EDITORIAL PAGE HEADER & FILTER CONTROLS
         ========================================== */}
      <section className="pkg-hero" aria-labelledby="packages-page-heading">
        <div className="container pkg-hero__container">
          <motion.div
            className="pkg-hero__top"
            variants={headerStagger}
            initial="hidden"
            animate="visible"
          >
            <div className="pkg-hero__lead">
              <motion.div className="pkg-hero__eyebrow" variants={fadeUp}>
                <span className="pkg-hero__eyebrow-dot" aria-hidden="true" />
                <span>2026 Collection • Fully Customizable</span>
              </motion.div>

              <h1 id="packages-page-heading" className="pkg-hero__title">
                {HERO_LINES.map((line, idx) => (
                  <span key={idx} className="pkg-hero__title-mask">
                    <motion.span
                      className={`pkg-hero__title-line ${
                        idx === 1 ? 'pkg-hero__title-line--accent' : ''
                      }`}
                      variants={lineReveal}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>

            <motion.p className="pkg-hero__subtitle" variants={fadeUp}>
              Start with a proven route and adjust hotel tiers, trip length, or
              private experiences—every itinerary is tailored before you book.
            </motion.p>
          </motion.div>

          {/* Filter Bar + Live Count */}
          <motion.div
            className="pkg-hero__toolbar"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EXPO_EASE }}
          >
            <div
              className="pkg-hero__filters"
              role="tablist"
              aria-label="Filter packages by travel style"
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
                    className={`pkg-hero__filter-btn ${
                      isActive ? 'pkg-hero__filter-btn--active' : ''
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="packages-page-active-tab"
                        className="pkg-hero__filter-bg"
                        transition={{
                          type: 'spring',
                          stiffness: 400,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="pkg-hero__filter-label">{category}</span>
                  </button>
                );
              })}
            </div>

            <span className="pkg-hero__count">
              Showing {filteredPackages.length} curated{' '}
              {filteredPackages.length === 1 ? 'journey' : 'journeys'}
            </span>
          </motion.div>
        </div>
      </section>

      {/* ==========================================
          2. CATALOG GRID (Row-Locked Symmetry)
         ========================================== */}
      <section className="pkg-catalog" aria-label="Travel packages catalog">
        <div className="container">
          <motion.div layout className="pkg-catalog__grid">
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
                    delay: index * 0.05,
                    ease: EXPO_EASE,
                  }}
                  className="catalog-card"
                >
                  {/* Image Frame */}
                  <div
                    className="catalog-card__media"
                    onClick={() => setSelectedPkg(pkg)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedPkg(pkg);
                      }
                    }}
                    aria-label={`Preview itinerary for ${pkg.title}`}
                  >
                    <img
                      src={pkg.image}
                      alt={pkg.alt}
                      className="catalog-card__img"
                      loading="lazy"
                    />
                    <div className="catalog-card__scrim" aria-hidden="true" />

                    <div className="catalog-card__top-meta">
                      <span className="catalog-card__num">{pkg.num}</span>
                      <div className="catalog-card__badges">
                        <span className="catalog-card__badge catalog-card__badge--dark">
                          {pkg.duration}
                        </span>
                        <span className="catalog-card__badge catalog-card__badge--light">
                          {pkg.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Row-Locked Card Body */}
                  <div className="catalog-card__body">
                    <span className="catalog-card__route">{pkg.route}</span>

                    <h2 className="catalog-card__title">
                      <button
                        type="button"
                        onClick={() => setSelectedPkg(pkg)}
                        className="catalog-card__title-btn"
                      >
                        {pkg.title}
                      </button>
                    </h2>

                    <p className="catalog-card__summary">{pkg.summary}</p>

                    {/* Inclusion Chips */}
                    <div className="catalog-card__chips">
                      {pkg.highlights.map((chip) => (
                        <span key={chip} className="catalog-card__chip">
                          {chip}
                        </span>
                      ))}
                    </div>

                    {/* Locked Price & Action Footer */}
                    <div className="catalog-card__footer">
                      <div className="catalog-card__price-box">
                        <span className="catalog-card__price-label">From</span>
                        <div className="catalog-card__price-row">
                          <span className="catalog-card__price">{pkg.price}</span>
                          <span className="catalog-card__per">/ person</span>
                        </div>
                      </div>

                      <div className="catalog-card__actions">
                        <button
                          type="button"
                          onClick={() => setSelectedPkg(pkg)}
                          className="catalog-card__btn catalog-card__btn--ghost"
                        >
                          Itinerary
                        </button>

                        <Link
                          to="/contact"
                          className="catalog-card__btn catalog-card__btn--primary"
                        >
                          <span>Book</span>
                          <span aria-hidden="true">↗</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Bottom Bespoke Request Band */}
          <motion.div
            className="pkg-bespoke"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EXPO_EASE }}
          >
            <div className="pkg-bespoke__copy">
              <span className="pkg-bespoke__tag">Bespoke Planning</span>
              <h2 className="pkg-bespoke__title">
                Want to combine destinations or adjust dates?
              </h2>
              <p className="pkg-bespoke__sub">
                Tell us your preferred travel month, group size, and hotel
                style—we will craft a custom quote within 24 hours.
              </p>
            </div>

            <Link to="/contact" className="pkg-bespoke__cta">
              <span>Request Custom Quote</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ==========================================
          3. QUICK ITINERARY PREVIEW MODAL
         ========================================== */}
      <AnimatePresence>
        {selectedPkg && (
          <div className="pkg-modal-wrap">
            <motion.div
              className="pkg-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={() => setSelectedPkg(null)}
              aria-hidden="true"
            />

            <motion.div
              className="pkg-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-pkg-title"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.4, ease: EXPO_EASE }}
            >
              {/* Modal Top Image Header */}
              <div className="pkg-modal__hero">
                <img
                  src={selectedPkg.image}
                  alt={selectedPkg.alt}
                  className="pkg-modal__img"
                />
                <div className="pkg-modal__scrim" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => setSelectedPkg(null)}
                  className="pkg-modal__close"
                  aria-label="Close itinerary preview"
                >
                  ✕
                </button>

                <div className="pkg-modal__hero-meta">
                  <span className="pkg-modal__badge">
                    {selectedPkg.duration} • Best: {selectedPkg.bestTime}
                  </span>
                  <h2 id="modal-pkg-title" className="pkg-modal__title">
                    {selectedPkg.title}
                  </h2>
                  <span className="pkg-modal__route">{selectedPkg.route}</span>
                </div>
              </div>

              {/* Modal Scrollable Details */}
              <div className="pkg-modal__body">
                <div className="pkg-modal__section">
                  <h3 className="pkg-modal__heading">Day-by-Day Flow</h3>
                  <ul className="pkg-modal__days">
                    {selectedPkg.itinerary.map((step) => (
                      <li key={step.day} className="pkg-modal__day">
                        <span className="pkg-modal__day-num">{step.day}</span>
                        <span className="pkg-modal__day-text">{step.plan}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pkg-modal__section">
                  <h3 className="pkg-modal__heading">What&apos;s Included</h3>
                  <ul className="pkg-modal__inclusions">
                    {selectedPkg.inclusions.map((inc) => (
                      <li key={inc}>{inc}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Modal Sticky Action Footer */}
              <div className="pkg-modal__footer">
                <div className="pkg-modal__price">
                  <span className="pkg-modal__price-label">Starting from</span>
                  <span className="pkg-modal__price-val">
                    {selectedPkg.price} <small>/ person</small>
                  </span>
                </div>

                <div className="pkg-modal__footer-btns">
                  <button
                    type="button"
                    onClick={() => setSelectedPkg(null)}
                    className="pkg-modal__btn pkg-modal__btn--ghost"
                  >
                    Close
                  </button>
                  <Link
                    to="/contact"
                    onClick={() => setSelectedPkg(null)}
                    className="pkg-modal__btn pkg-modal__btn--primary"
                  >
                    <span>Customize &amp; Book</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Packages;