import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.scss';

gsap.registerPlugin(ScrollTrigger);

const EXPO_EASE = [0.16, 1, 0.3, 1];

const DESTINATIONS = [
  {
    id: 'kashmir',
    num: '01',
    name: 'Kashmir Valley',
    tag: '6D / 5N • From ₹24,999',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=85',
    alt: 'Golden sunlight over serene alpine valley and mountain lake',
  },
  {
    id: 'kerala',
    num: '02',
    name: 'Kerala Backwaters',
    tag: '5D / 4N • From ₹19,499',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=85',
    alt: 'Traditional houseboat gliding through lush palm-lined Kerala backwaters',
  },
  {
    id: 'amalfi',
    num: '03',
    name: 'Amalfi Coast',
    tag: '7D / 6N • From ₹1,18,000',
    image:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1920&q=85',
    alt: 'Cliffside coastal town overlooking turquoise Mediterranean waters',
  },
  {
    id: 'kyoto',
    num: '04',
    name: 'Kyoto & Fuji',
    tag: '7D / 6N • From ₹1,32,000',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1920&q=85',
    alt: 'Historic Kyoto pagoda at sunset with mountain backdrop',
  },
];

const HEADLINE_LINES = [
  'Journeys crafted',
  'around your pace.',
];

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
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
    transition: { duration: 0.75, ease: EXPO_EASE },
  },
};

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const sectionRef = useRef(null);
  const bgLayerRef = useRef(null);

  const currentDest = DESTINATIONS[activeIndex];

  // Gentle auto-cycle until user selects a destination manually
  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DESTINATIONS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [autoPlay]);

  // Subtle GSAP scroll parallax across full-bleed scenery
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bgLayerRef.current && sectionRef.current) {
        gsap.fromTo(
          bgLayerRef.current,
          { yPercent: 0, scale: 1 },
          {
            yPercent: 8,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelectDestination = (idx) => {
    setAutoPlay(false);
    setActiveIndex(idx);
  };

  return (
    <section ref={sectionRef} className="hero" aria-labelledby="hero-heading">
      {/* Edge-to-Edge Full-Screen Background Scenery */}
      <div ref={bgLayerRef} className="hero__backdrop" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={currentDest.id}
            src={currentDest.image}
            alt={currentDest.alt}
            className="hero__bg-img"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05, ease: EXPO_EASE }}
          />
        </AnimatePresence>
        <div className="hero__scrim" />
      </div>

      {/* Spacious Container Overlay */}
      <div className="container hero__inner">
        {/* Top Bar */}
        <motion.div
          className="hero__topbar"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: EXPO_EASE }}
        >
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            <span>Tailor-Made Holidays • India &amp; Beyond</span>
          </div>

          <div className="hero__rating-pill">
            <span className="hero__rating-star" aria-hidden="true">
              ★
            </span>
            <span>4.9 Rated • 2,400+ Happy Travelers</span>
          </div>
        </motion.div>

        {/* Centerpiece Editorial Headline & CTAs */}
        <motion.div
          className="hero__body"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <h1 id="hero-heading" className="hero__title">
            {HEADLINE_LINES.map((line, idx) => (
              <span key={idx} className="hero__title-mask">
                <motion.span
                  className={`hero__title-line ${
                    idx === 1 ? 'hero__title-line--highlight' : ''
                  }`}
                  variants={lineReveal}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p className="hero__subtitle" variants={fadeUp}>
            Handpicked boutique stays, seamless transfers, and trusted local
            guides—designed for effortless family vacations, honeymoons, and
            private escapes.
          </motion.p>

          <motion.div className="hero__actions" variants={fadeUp}>
            <Link to="/packages" className="hero__btn hero__btn--primary">
              <span className="hero__btn-text">Explore Packages</span>
              <span className="hero__btn-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>

            <Link to="/contact" className="hero__btn hero__btn--glass">
              <span>Custom Itinerary</span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom Interactive Destination Switcher */}
        <motion.div
          className="hero__dock"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.36, ease: EXPO_EASE }}
        >
          <div className="hero__dock-header">
            <span className="hero__dock-kicker">Featured Escapes</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={currentDest.id}
                className="hero__dock-price"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EXPO_EASE }}
              >
                {currentDest.name} — {currentDest.tag}
              </motion.span>
            </AnimatePresence>
          </div>

          <div
            className="hero__tabs"
            role="tablist"
            aria-label="Featured travel destinations"
          >
            {DESTINATIONS.map((dest, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={dest.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectDestination(idx)}
                  className={`hero__tab ${isActive ? 'hero__tab--active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="hero-active-tab-bg"
                      className="hero__tab-bg"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="hero__tab-num">{dest.num}</span>
                  <span className="hero__tab-name">{dest.name}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;