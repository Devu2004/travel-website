import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.scss';

gsap.registerPlugin(ScrollTrigger);

const EXPO_EASE = [0.16, 1, 0.3, 1];

const HERO_BANNER_IMG =
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1800&q=85';

const SECONDARY_IMG =
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85';

const HERO_LINES = [
  'We design journeys',
  'that feel lived-in, not rushed.',
];

const KEY_STATS = [
  { value: '2018', label: 'Year Founded' },
  { value: '120+', label: 'Vetted Routes' },
  { value: '2,400+', label: 'Travelers Hosted' },
  { value: '4.9★', label: 'Guest Rating' },
];

const CORE_PRINCIPLES = [
  {
    num: '01',
    title: 'Paced Around People',
    desc: 'We leave breathing room in every day—so you have time for a quiet morning coffee, an unplanned detour, or a sunset without watching the clock.',
  },
  {
    num: '02',
    title: 'Personally Tested Stays',
    desc: 'From heritage Dal Lake houseboats to cliffside boutique hotels in Positano, we only recommend properties and local drivers our team has vetted firsthand.',
  },
  {
    num: '03',
    title: 'Single-Point Concierge',
    desc: 'From your first itinerary draft until your flight home, one dedicated trip specialist handles flights, permits, transfers, and on-ground support.',
  },
];

const CRAFT_STEPS = [
  {
    step: 'Step 01',
    title: 'Share Your Rhythm',
    desc: 'Tell us where you want to go, who is traveling, and the pace you enjoy—relaxed, cultural, scenic, or family-friendly.',
  },
  {
    step: 'Step 02',
    title: 'Tailor Every Detail',
    desc: 'Within 24 hours, receive a transparent day-by-day proposal with curated stays, private transfers, and flexible options.',
  },
  {
    step: 'Step 03',
    title: 'Travel Effortlessly',
    desc: 'Step off the plane with every check-in, local guide, and pass arranged—backed by 24/7 WhatsApp and phone assistance.',
  },
];

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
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
    transition: { duration: 0.72, ease: EXPO_EASE },
  },
};

const About = () => {
  const pageRef = useRef(null);
  const bannerWrapRef = useRef(null);
  const bannerImgRef = useRef(null);

  // Subtle GSAP ScrollTrigger parallax on panoramic banner
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bannerImgRef.current && bannerWrapRef.current) {
        gsap.fromTo(
          bannerImgRef.current,
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: bannerWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="about-page">
      {/* ==========================================
          1. EDITORIAL HERO & PANORAMIC STAGE
         ========================================== */}
      <section className="about-hero" aria-labelledby="about-heading">
        <div className="container about-hero__container">
          <motion.div
            className="about-hero__top"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <div className="about-hero__lead">
              <motion.div className="about-hero__eyebrow" variants={fadeUp}>
                <span className="about-hero__eyebrow-dot" aria-hidden="true" />
                <span>About Kairos • Est. 2018</span>
              </motion.div>

              <h1 id="about-heading" className="about-hero__title">
                {HERO_LINES.map((line, idx) => (
                  <span key={idx} className="about-hero__title-mask">
                    <motion.span
                      className={`about-hero__title-line ${
                        idx === 1 ? 'about-hero__title-line--accent' : ''
                      }`}
                      variants={lineReveal}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>

            <motion.p className="about-hero__intro" variants={fadeUp}>
              Kairos is a boutique travel house crafting private holidays across
              India and around the world. We replace rigid group checklists
              with thoughtful pacing, handpicked stays, and quiet local
              hospitality.
            </motion.p>
          </motion.div>

          {/* Panoramic Visual + Architectural Stats Bar */}
          <motion.div
            ref={bannerWrapRef}
            className="about-hero__stage"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EXPO_EASE }}
          >
            <div className="about-hero__media">
              <img
                ref={bannerImgRef}
                src={HERO_BANNER_IMG}
                alt="Still alpine lake reflecting golden morning light"
                className="about-hero__img"
                loading="eager"
              />
              <div className="about-hero__scrim" aria-hidden="true" />
            </div>

            <div className="about-hero__stats">
              {KEY_STATS.map((stat) => (
                <div key={stat.label} className="about-hero__stat">
                  <span className="about-hero__stat-val">{stat.value}</span>
                  <span className="about-hero__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==========================================
          2. ORIGIN NARRATIVE & CORE PRINCIPLES
         ========================================== */}
      <section className="about-ethos" aria-labelledby="ethos-heading">
        <div className="container about-ethos__grid">
          {/* Left Narrative + Secondary Image */}
          <motion.div
            className="about-ethos__story"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EXPO_EASE }}
          >
            <span className="about-ethos__kicker">Why We Started</span>

            <h2 id="ethos-heading" className="about-ethos__title">
              Built for travelers who value depth over speed.
            </h2>

            <p className="about-ethos__p">
              Most holiday packages squeeze five cities into six days—leaving
              families exhausted and couples spending more time in transit than
              together.
            </p>

            <p className="about-ethos__p">
              In 2018, we started planning trips the way we plan for our own
              families: fewer hotel changes, trusted chauffeurs who know the
              quietest scenic routes, and stays with genuine character. Today,
              over 2,400 travelers trust Kairos for honeymoons, multi-generation
              family holidays, and private escapes.
            </p>

            <div className="about-ethos__frame">
              <img
                src={SECONDARY_IMG}
                alt="Sunlit mountain valley and serene lake"
                className="about-ethos__img"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right Hairline-Separated Principles */}
          <motion.div
            className="about-ethos__principles"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div className="about-ethos__list-head" variants={fadeUp}>
              <span className="about-ethos__kicker">Our Standards</span>
              <h3 className="about-ethos__subhead">
                Three promises behind every itinerary.
              </h3>
            </motion.div>

            <div className="about-ethos__list">
              {CORE_PRINCIPLES.map((item) => (
                <motion.article
                  key={item.num}
                  className="principle-item"
                  variants={fadeUp}
                >
                  <span className="principle-item__num">{item.num}</span>
                  <div className="principle-item__body">
                    <h4 className="principle-item__title">{item.title}</h4>
                    <p className="principle-item__desc">{item.desc}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==========================================
          3. HOW WE CRAFT EVERY TRIP (3-STEP STRIP)
         ========================================== */}
      <section className="about-process" aria-labelledby="process-heading">
        <div className="container">
          <motion.div
            className="about-process__header"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EXPO_EASE }}
          >
            <div className="about-process__eyebrow">
              <span className="about-process__eyebrow-dot" aria-hidden="true" />
              <span>How It Works</span>
            </div>

            <h2 id="process-heading" className="about-process__title">
              From first idea to effortless arrival.
            </h2>
          </motion.div>

          <motion.div
            className="about-process__grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {CRAFT_STEPS.map((item) => (
              <motion.article
                key={item.step}
                className="step-card"
                variants={fadeUp}
              >
                <span className="step-card__tag">{item.step}</span>
                <h3 className="step-card__title">{item.title}</h3>
                <p className="step-card__desc">{item.desc}</p>
              </motion.article>
            ))}
          </motion.div>

          {/* Clean Editorial Action Band */}
          <motion.div
            className="about-cta"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: EXPO_EASE }}
          >
            <div className="about-cta__copy">
              <h3 className="about-cta__title">
                Ready to plan a trip around your pace?
              </h3>
              <p className="about-cta__sub">
                Browse our signature routes or speak directly with a trip
                designer for a custom plan.
              </p>
            </div>

            <div className="about-cta__actions">
              <Link to="/contact" className="about-cta__btn about-cta__btn--primary">
                <span>Start Custom Itinerary</span>
                <span aria-hidden="true">↗</span>
              </Link>

              <Link to="/packages" className="about-cta__btn about-cta__btn--outline">
                <span>Explore Packages</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;