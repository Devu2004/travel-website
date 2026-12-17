import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from 'framer-motion';
import './Navbar.scss';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Packages', path: '/packages' },
  { label: 'Destinations', path: '/destinations' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

// Clean plain-background curtain animation
const overlayVariants = {
  hidden: {
    opacity: 0,
    clipPath: 'inset(0% 0% 100% 0%)',
  },
  visible: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: {
      duration: 0.6,
      ease: SMOOTH_EASE,
      when: 'beforeChildren',
      staggerChildren: 0.055,
    },
  },
  exit: {
    opacity: 0,
    clipPath: 'inset(0% 0% 100% 0%)',
    transition: {
      duration: 0.45,
      ease: SMOOTH_EASE,
    },
  },
};

// Crisp masked text rise for overlay links
const itemRiseVariants = {
  hidden: {
    y: '105%',
    opacity: 0,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.55,
      ease: SMOOTH_EASE,
    },
  },
  exit: {
    y: '80%',
    opacity: 0,
    transition: {
      duration: 0.25,
      ease: SMOOTH_EASE,
    },
  },
};

const footerFadeVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: SMOOTH_EASE },
  },
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const { pathname } = useLocation();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  // Route change par menu automatically close hoga
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Escape key aur background scroll lock jab mobile menu open ho
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${
          menuOpen ? 'navbar--open' : ''
        }`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: SMOOTH_EASE }}
      >
        <div className="container navbar__inner">
          {/* Minimal Brand Mark */}
          <Link to="/" className="navbar__brand" aria-label="Kairos Travels Home">
            <motion.span
              className="navbar__logo-mark"
              aria-hidden="true"
              whileHover={{ rotate: 45 }}
              transition={{ duration: 0.45, ease: SMOOTH_EASE }}
            >
              <svg viewBox="0 0 28 28" fill="none">
                <circle cx="14" cy="14" r="12.5" stroke="currentColor" strokeWidth="1.5" />
                <polygon points="14,5.5 17.5,14 14,22.5 10.5,14" fill="currentColor" />
              </svg>
            </motion.span>
            <span className="navbar__brand-name">KAIROS</span>
          </Link>

          {/* Desktop Clean Links */}
          <nav className="navbar__nav" aria-label="Primary Navigation">
            <ul className="navbar__list">
              {NAV_LINKS.map((item, idx) => (
                <motion.li
                  key={item.path}
                  className="navbar__item"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 + idx * 0.05,
                    ease: SMOOTH_EASE,
                  }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="navbar__link-roll" data-text={item.label}>
                          <span className="navbar__link-text">{item.label}</span>
                        </span>

                        {isActive && (
                          <motion.span
                            className="navbar__active-line"
                            layoutId="navbar-active-pill"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="navbar__actions">
            <Link to="/contact" className="navbar__cta">
              <span className="navbar__cta-fill" aria-hidden="true" />
              <span className="navbar__cta-text">Plan a Trip</span>
            </Link>

            <button
              type="button"
              className={`navbar__toggle ${menuOpen ? 'navbar__toggle--active' : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              <span className="navbar__toggle-text">
                {menuOpen ? 'Close' : 'Menu'}
              </span>
              <span className="navbar__toggle-icon" aria-hidden="true">
                <span className="navbar__toggle-bar" />
                <span className="navbar__toggle-bar" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Plain Solid Background Mobile/Tablet Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            className="navbar-overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="container navbar-overlay__inner">
              <nav className="navbar-overlay__nav">
                <ul
                  className="navbar-overlay__list"
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {NAV_LINKS.map((item, idx) => {
                    const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
                    return (
                      <li
                        key={item.path}
                        className={`navbar-overlay__item ${
                          isDimmed ? 'navbar-overlay__item--dimmed' : ''
                        }`}
                        onMouseEnter={() => setHoveredIdx(idx)}
                      >
                        <div className="navbar-overlay__mask">
                          <motion.div variants={itemRiseVariants}>
                            <NavLink
                              to={item.path}
                              end={item.path === '/'}
                              className={({ isActive }) =>
                                `navbar-overlay__link ${
                                  isActive ? 'navbar-overlay__link--active' : ''
                                }`
                              }
                            >
                              <span className="navbar-overlay__label">
                                {item.label}
                              </span>
                              <span className="navbar-overlay__arrow" aria-hidden="true">
                                ↗
                              </span>
                            </NavLink>
                          </motion.div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Clean Minimal Bottom CTA */}
              <motion.div
                className="navbar-overlay__footer"
                variants={footerFadeVariants}
              >
                <Link to="/contact" className="navbar-overlay__cta">
                  Plan Your Journey
                </Link>
                <a href="tel:+919876543210" className="navbar-overlay__phone">
                  +91 98765 43210
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;