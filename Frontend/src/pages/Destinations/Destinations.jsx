import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Destinations.scss';

const EXPO_EASE = [0.16, 1, 0.3, 1];

const REGIONS = ['All', 'India', 'Europe', 'Asia'];

const DESTINATIONS_DATA = [
  {
    id: 'kashmir',
    num: '01',
    name: 'Kashmir Valley',
    region: 'India',
    subRegion: 'Himalayas • Jammu & Kashmir',
    bestSeason: 'Mar – Oct',
    idealPace: '5 to 7 Days',
    startingPrice: '₹24,999',
    summary:
      'Misty pine valleys, heritage cedar houseboats on Dal Lake, and high-altitude alpine meadows in Gulmarg.',
    overview:
      'Kashmir rewards unhurried mornings—waking up to reflection-still waters on Nigeen Lake, walking shaded Mughal gardens, and taking private scenic drives along the Lidder River.',
    experiences: [
      'Private sunrise Shikara ride through floating lotus gardens',
      'Gulmarg Gondola Phase 2 ascent with alpine meadow walks',
      'Boutique heritage houseboat stay with traditional Wazwan dinner',
      'Guided riverside picnic in Aru & Betaab Valley',
    ],
    image:
      'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1400&q=85',
    alt: 'Snow-capped peaks and pine forests in Kashmir valley',
  },
  {
    id: 'kerala',
    num: '02',
    name: 'Kerala Backwaters',
    region: 'India',
    subRegion: 'Malabar Coast • South India',
    bestSeason: 'Sep – Mar',
    idealPace: '4 to 6 Days',
    startingPrice: '₹19,499',
    summary:
      'Emerald tea plantations in Munnar, spice-scented hills, and private houseboats drifting through palm canals.',
    overview:
      'Designed for restorative slow travel, Kerala blends cool misty hill stations with tranquil backwater villages where life moves at the gentle pace of wooden canoes.',
    experiences: [
      'Overnight private luxury houseboat with onboard Keralan chef',
      'Sunrise tea-estate walk & tasting in Munnar high ranges',
      'Authentic Ayurvedic wellness ritual at a boutique retreat',
      'Heritage spice walk through Fort Kochi art lanes',
    ],
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=85',
    alt: 'Traditional wooden houseboat on calm Kerala backwaters',
  },
  {
    id: 'ladakh',
    num: '03',
    name: 'Ladakh & Nubra',
    region: 'India',
    subRegion: 'Trans-Himalayas • Leh',
    bestSeason: 'May – Sep',
    idealPace: '6 to 8 Days',
    startingPrice: '₹28,500',
    summary:
      'Dramatic high mountain passes, white-washed cliff monasteries, and stargazing camps beside Pangong Tso.',
    overview:
      'We build gentle acclimatization into the first two days in Leh so you can experience Khardung La, Nubra dunes, and Pangong Lake in complete comfort.',
    experiences: [
      'Stargazing from heated luxury Swiss camps in Nubra Valley',
      'Sunrise reflections beside turquoise Pangong Tso',
      'Morning prayer chants at Thiksey & Diskit monasteries',
      'Scenic Shyok river valley drive with private mountain SUV',
    ],
    image:
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1400&q=85',
    alt: 'Turquoise Pangong lake framed by rugged Himalayan mountains',
  },
  {
    id: 'rajasthan',
    num: '04',
    name: 'Udaipur & Jaipur',
    region: 'India',
    subRegion: 'Mewar & Aravalli • Rajasthan',
    bestSeason: 'Oct – Mar',
    idealPace: '5 to 7 Days',
    startingPrice: '₹18,900',
    summary:
      'Restored lakeside havelis, sandstone forts glowing at dusk, and intimate courtyard hospitality.',
    overview:
      'Skip crowded tourist bus circuits in favor of heritage courtyard stays, sunset boat rides on Lake Pichola, and curated walks through historic artisan quarters.',
    experiences: [
      'Private sunset boat cruise across Lake Pichola in Udaipur',
      'Stay in restored heritage havelis with rooftop fort views',
      'Early-morning private tour of Amber & Mehrangarh Forts',
      'Curated block-printing & local culinary walk in Jaipur',
    ],
    image:
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1400&q=85',
    alt: 'Grand sandstone architecture and royal courtyard in Rajasthan',
  },
  {
    id: 'amalfi',
    num: '05',
    name: 'Amalfi & Tuscany',
    region: 'Europe',
    subRegion: 'Campania & Central Italy',
    bestSeason: 'Apr – Oct',
    idealPace: '7 to 9 Days',
    startingPrice: '₹1,18,000',
    summary:
      'Pastel cliffside villages, private Capri sea coves, and cypress-lined Tuscan vineyard roads.',
    overview:
      'Connected seamlessly by first-class high-speed rail and private coastal drivers, this Italian itinerary pairs Mediterranean sea breezes with Renaissance art cities.',
    experiences: [
      'Small-group wooden boat charter around Capri & Blue Grotto',
      'Cliffside boutique hotel stay overlooking Positano bay',
      'First-class Frecciarossa rail between Rome & Florence',
      'Sunset aperitivo at Ravello gardens & Piazzale Michelangelo',
    ],
    image:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=85',
    alt: 'Colorful cliffside village overlooking the Amalfi coastline',
  },
  {
    id: 'switzerland',
    num: '06',
    name: 'Swiss Alps',
    region: 'Europe',
    subRegion: 'Bernese Oberland & Valais',
    bestSeason: 'Jun – Sep',
    idealPace: '6 to 8 Days',
    startingPrice: '₹1,45,000',
    summary:
      'Panoramic alpine rail journeys, glacial turquoise lakes, and car-free mountain villages beneath the Matterhorn.',
    overview:
      'With Swiss Travel Passes and lakefront stays in Lucerne and Interlaken, every mountain cogwheel train and lake steamer becomes effortless.',
    experiences: [
      'Panoramic Glacier Express & Jungfraujoch alpine rail routes',
      'Lakeside balcony stays in Lucerne & Lauterbrunnen valley',
      'Car-free village stay in Zermatt with Matterhorn views',
      'Scenic Lake Brienz & Lake Thun paddle-steamer cruises',
    ],
    image:
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=85',
    alt: 'Scenic alpine village nestled beneath snow-dusted Swiss peaks',
  },
  {
    id: 'kyoto',
    num: '07',
    name: 'Kyoto & Mount Fuji',
    region: 'Asia',
    subRegion: 'Kansai & Hakone • Japan',
    bestSeason: 'Mar – May & Oct – Nov',
    idealPace: '7 to 9 Days',
    startingPrice: '₹1,32,000',
    summary:
      'Cedar temple pathways, Shinkansen bullet trains, and tranquil hot-spring ryokans facing Mount Fuji.',
    overview:
      'A refined balance of Tokyo’s modern energy and Kyoto’s timeless zen gardens, complete with reserved bullet train seats and bilingual local support.',
    experiences: [
      'Overnight traditional Onsen Ryokan with Kaiseki dinner',
      'Private matcha tea ritual inside a historic Kyoto machiya',
      'Reserved Shinkansen bullet train passes across cities',
      'Early-morning walk through Arashiyama & Fushimi Inari',
    ],
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=85',
    alt: 'Traditional pagoda in Kyoto illuminated at dusk',
  },
  {
    id: 'bali',
    num: '08',
    name: 'Bali & Ubud',
    region: 'Asia',
    subRegion: 'Central Highlands & Uluwatu • Indonesia',
    bestSeason: 'Apr – Oct',
    idealPace: '5 to 7 Days',
    startingPrice: '₹46,000',
    summary:
      'Private jungle pool villas, emerald terraced valleys, and dramatic ocean-cliff sunsets in Uluwatu.',
    overview:
      'Split your stay between Ubud’s quiet rainforest sanctuaries and southern coastal cliffs, with a dedicated local driver who knows hidden waterfalls.',
    experiences: [
      'Private infinity-pool villa overlooking Ubud jungle valley',
      'Sunrise ridge walk at Campuhan & Tegallalang terraces',
      'Uluwatu cliffside temple sunset & beachfront seafood dinner',
      'Private day boat trip to Nusa Penida crystal coves',
    ],
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=85',
    alt: 'Lush emerald rice terraces and tropical palms in Ubud, Bali',
  },
  {
    id: 'vietnam',
    num: '09',
    name: 'Vietnam Coast',
    region: 'Asia',
    subRegion: 'Hanoi, Ha Long & Hoi An',
    bestSeason: 'Feb – Apr & Sep – Nov',
    idealPace: '6 to 8 Days',
    startingPrice: '₹42,500',
    summary:
      'Overnight cruises among emerald limestone karsts, lantern-lit riverside towns, and vibrant café culture.',
    overview:
      'From Hanoi’s tree-lined boulevards to boutique riverside stays in Hoi An, Vietnam offers rich heritage, warm hospitality, and remarkable value.',
    experiences: [
      'Overnight boutique cruise on tranquil Lan Ha & Ha Long Bay',
      'Evening lantern walk & cooking class in Hoi An Ancient Town',
      'Private street-food & egg-coffee tour in Hanoi Old Quarter',
      'Scenic coastal drive over Hai Van Pass to Da Nang',
    ],
    image:
      'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=85',
    alt: 'Limestone karsts rising out of calm emerald waters in Vietnam',
  },
];

const HERO_LINES = [
  'Curated places,',
  'worth lingering in.',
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

const Destinations = () => {
  const [activeRegion, setActiveRegion] = useState('All');
  const [selectedDest, setSelectedDest] = useState(null);

  const filteredDestinations =
    activeRegion === 'All'
      ? DESTINATIONS_DATA
      : DESTINATIONS_DATA.filter((item) => item.region === activeRegion);

  // Lock body scroll & listen for Escape when Destination Guide modal is open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedDest(null);
    };

    if (selectedDest) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedDest]);

  return (
    <div className="destinations-page">
      {/* ==========================================
          1. EDITORIAL PAGE HEADER & REGION FILTER
         ========================================== */}
      <section className="dest-hero" aria-labelledby="destinations-page-heading">
        <div className="container dest-hero__container">
          <motion.div
            className="dest-hero__top"
            variants={headerStagger}
            initial="hidden"
            animate="visible"
          >
            <div className="dest-hero__lead">
              <motion.div className="dest-hero__eyebrow" variants={fadeUp}>
                <span className="dest-hero__eyebrow-dot" aria-hidden="true" />
                <span>Atlas 2026 • India &amp; Beyond</span>
              </motion.div>

              <h1 id="destinations-page-heading" className="dest-hero__title">
                {HERO_LINES.map((line, idx) => (
                  <span key={idx} className="dest-hero__title-mask">
                    <motion.span
                      className={`dest-hero__title-line ${
                        idx === 1 ? 'dest-hero__title-line--accent' : ''
                      }`}
                      variants={lineReveal}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>

            <motion.p className="dest-hero__subtitle" variants={fadeUp}>
              Explore our personally vetted regions across India, Europe, and
              Asia—complete with ideal travel seasons, recommended pacing, and
              tailor-made route ideas.
            </motion.p>
          </motion.div>

          {/* Region Filter Toolbar */}
          <motion.div
            className="dest-hero__toolbar"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EXPO_EASE }}
          >
            <div
              className="dest-hero__filters"
              role="tablist"
              aria-label="Filter destinations by region"
            >
              {REGIONS.map((region) => {
                const isActive = activeRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveRegion(region)}
                    className={`dest-hero__filter-btn ${
                      isActive ? 'dest-hero__filter-btn--active' : ''
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="destinations-active-region"
                        className="dest-hero__filter-bg"
                        transition={{
                          type: 'spring',
                          stiffness: 400,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="dest-hero__filter-label">{region}</span>
                  </button>
                );
              })}
            </div>

            <span className="dest-hero__count">
              Showing {filteredDestinations.length}{' '}
              {filteredDestinations.length === 1
                ? 'destination'
                : 'destinations'}
            </span>
          </motion.div>
        </div>
      </section>

      {/* ==========================================
          2. ROW-LOCKED DESTINATIONS ATLAS GRID
         ========================================== */}
      <section className="dest-atlas" aria-label="Curated destinations directory">
        <div className="container">
          <motion.div layout className="dest-atlas__grid">
            <AnimatePresence mode="popLayout">
              {filteredDestinations.map((dest, index) => (
                <motion.article
                  key={dest.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.04,
                    ease: EXPO_EASE,
                  }}
                  className="atlas-card"
                >
                  {/* Visual Cover Frame */}
                  <div
                    className="atlas-card__media"
                    onClick={() => setSelectedDest(dest)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedDest(dest);
                      }
                    }}
                    aria-label={`Open destination guide for ${dest.name}`}
                  >
                    <img
                      src={dest.image}
                      alt={dest.alt}
                      className="atlas-card__img"
                      loading="lazy"
                    />
                    <div className="atlas-card__scrim" aria-hidden="true" />

                    <div className="atlas-card__top-meta">
                      <span className="atlas-card__num">{dest.num}</span>
                      <div className="atlas-card__badges">
                        <span className="atlas-card__badge atlas-card__badge--dark">
                          Best: {dest.bestSeason}
                        </span>
                        <span className="atlas-card__badge atlas-card__badge--light">
                          {dest.region}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Row-Locked Card Body */}
                  <div className="atlas-card__body">
                    <span className="atlas-card__subregion">
                      {dest.subRegion}
                    </span>

                    <h2 className="atlas-card__title">
                      <button
                        type="button"
                        onClick={() => setSelectedDest(dest)}
                        className="atlas-card__title-btn"
                      >
                        {dest.name}
                      </button>
                    </h2>

                    <p className="atlas-card__summary">{dest.summary}</p>

                    {/* Locked Alignment Footer */}
                    <div className="atlas-card__footer">
                      <div className="atlas-card__price-box">
                        <span className="atlas-card__price-label">
                          Trips from
                        </span>
                        <span className="atlas-card__price">
                          {dest.startingPrice}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedDest(dest)}
                        className="atlas-card__btn"
                      >
                        <span>Explore Guide</span>
                        <span className="atlas-card__btn-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Bottom Custom Route Banner */}
          <motion.div
            className="dest-banner"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EXPO_EASE }}
          >
            <div className="dest-banner__copy">
              <span className="dest-banner__tag">Multi-Region Journeys</span>
              <h2 className="dest-banner__title">
                Not sure which season fits your dates?
              </h2>
              <p className="dest-banner__sub">
                Tell us when you are traveling and who is coming along—our
                specialists will recommend the best-weather destinations.
              </p>
            </div>

            <div className="dest-banner__actions">
              <Link
                to="/contact"
                className="dest-banner__btn dest-banner__btn--primary"
              >
                <span>Ask a Specialist</span>
                <span aria-hidden="true">↗</span>
              </Link>

              <Link
                to="/packages"
                className="dest-banner__btn dest-banner__btn--outline"
              >
                <span>Browse Packages</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==========================================
          3. DESTINATION INSIGHT MODAL (200px Safe)
         ========================================== */}
      <AnimatePresence>
        {selectedDest && (
          <div className="dest-modal-wrap">
            <motion.div
              className="dest-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={() => setSelectedDest(null)}
              aria-hidden="true"
            />

            <motion.div
              className="dest-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-dest-title"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.4, ease: EXPO_EASE }}
            >
              {/* Modal Cover Header */}
              <div className="dest-modal__hero">
                <img
                  src={selectedDest.image}
                  alt={selectedDest.alt}
                  className="dest-modal__img"
                />
                <div className="dest-modal__scrim" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => setSelectedDest(null)}
                  className="dest-modal__close"
                  aria-label="Close destination guide"
                >
                  ✕
                </button>

                <div className="dest-modal__hero-meta">
                  <span className="dest-modal__badge">
                    {selectedDest.subRegion}
                  </span>
                  <h2 id="modal-dest-title" className="dest-modal__title">
                    {selectedDest.name}
                  </h2>
                </div>
              </div>

              {/* Modal Body */}
              <div className="dest-modal__body">
                {/* 3 Quick Planning Facts */}
                <div className="dest-modal__facts">
                  <div className="dest-modal__fact">
                    <span className="dest-modal__fact-label">Best Season</span>
                    <span className="dest-modal__fact-val">
                      {selectedDest.bestSeason}
                    </span>
                  </div>
                  <div className="dest-modal__fact">
                    <span className="dest-modal__fact-label">Ideal Pace</span>
                    <span className="dest-modal__fact-val">
                      {selectedDest.idealPace}
                    </span>
                  </div>
                  <div className="dest-modal__fact">
                    <span className="dest-modal__fact-label">Trips From</span>
                    <span className="dest-modal__fact-val">
                      {selectedDest.startingPrice}
                    </span>
                  </div>
                </div>

                <div className="dest-modal__section">
                  <h3 className="dest-modal__heading">The Vibe</h3>
                  <p className="dest-modal__overview">
                    {selectedDest.overview}
                  </p>
                </div>

                <div className="dest-modal__section">
                  <h3 className="dest-modal__heading">Signature Experiences</h3>
                  <ul className="dest-modal__experiences">
                    {selectedDest.experiences.map((exp) => (
                      <li key={exp}>{exp}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Modal Action Footer */}
              <div className="dest-modal__footer">
                <Link
                  to="/packages"
                  onClick={() => setSelectedDest(null)}
                  className="dest-modal__btn dest-modal__btn--ghost"
                >
                  View Packages
                </Link>

                <Link
                  to="/contact"
                  onClick={() => setSelectedDest(null)}
                  className="dest-modal__btn dest-modal__btn--primary"
                >
                  <span>Plan {selectedDest.name}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Destinations;