import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Footer.scss';

const EXPO_EASE = [0.16, 1, 0.3, 1];

const HEADLINE_LINES = [
  'Ready to craft',
  'your next escape?',
];

const EXPLORE_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Curated Packages', path: '/packages' },
  { label: 'Destinations', path: '/destinations' },
  { label: 'Our Story', path: '/about' },
  { label: 'Plan a Trip', path: '/contact' },
];

const FEATURED_REGIONS = [
  { label: 'Kashmir Valley', path: '/destinations' },
  { label: 'Kerala Backwaters', path: '/destinations' },
  { label: 'Ladakh & Nubra', path: '/destinations' },
  { label: 'Amalfi & Tuscany', path: '/destinations' },
  { label: 'Kyoto & Mount Fuji', path: '/destinations' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'WhatsApp', href: 'https://wa.me/919876543210' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
];

const staggerContainer = {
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

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" aria-labelledby="footer-cta-heading">
      <div className="container footer__container">
        {/* Upper Editorial Conversion Band */}
        <motion.div
          className="footer__top"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="footer__cta-copy">
            <motion.div className="footer__eyebrow" variants={fadeUp}>
              <span className="footer__eyebrow-dot" aria-hidden="true" />
              <span>Private Travel Desk</span>
            </motion.div>

            <h2 id="footer-cta-heading" className="footer__title">
              {HEADLINE_LINES.map((line, idx) => (
                <span key={idx} className="footer__title-mask">
                  <motion.span
                    className={`footer__title-line ${
                      idx === 1 ? 'footer__title-line--accent' : ''
                    }`}
                    variants={lineReveal}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>

          <motion.div className="footer__cta-actions" variants={fadeUp}>
            <p className="footer__cta-sub">
              Tell us your dates, group size, and travel style—our specialists
              will share a tailored itinerary within 24 hours.
            </p>

            <div className="footer__btn-row">
              <Link to="/contact" className="footer__btn footer__btn--primary">
                <span>Start Custom Trip</span>
                <span className="footer__btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>

              <a
                href="tel:+919876543210"
                className="footer__btn footer__btn--ghost"
              >
                <span>+91 98765 43210</span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Architectural Hairline Divider */}
        <div className="footer__rule" aria-hidden="true" />

        {/* Main 4-Column Navigation & Concierge Grid */}
        <motion.div
          className="footer__grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: EXPO_EASE }}
        >
          {/* Brand Column */}
          <div className="footer__brand-col">
            <Link to="/" className="footer__brand" aria-label="Kairos Home">
              <span className="footer__logo-mark" aria-hidden="true">
                <svg viewBox="0 0 28 28" fill="none">
                  <circle
                    cx="14"
                    cy="14"
                    r="12.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="14,5.5 17.5,14 14,22.5 10.5,14"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="footer__brand-name">KAIROS</span>
            </Link>

            <p className="footer__brand-desc">
              Thoughtfully paced journeys across India and beyond—built on
              boutique stays, seamless transfers, and trusted local insight.
            </p>

            <div className="footer__socials">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="footer__social-link"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Explore Column */}
          <div className="footer__col">
            <h3 className="footer__col-title">Navigation</h3>
            <ul className="footer__list">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer__link">
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Signature Regions Column */}
          <div className="footer__col">
            <h3 className="footer__col-title">Signature Escapes</h3>
            <ul className="footer__list">
              {FEATURED_REGIONS.map((region) => (
                <li key={region.label}>
                  <Link to={region.path} className="footer__link">
                    <span>{region.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Concierge Desk Column */}
          <div className="footer__col">
            <h3 className="footer__col-title">Concierge Desk</h3>
            <ul className="footer__contact-list">
              <li>
                <span className="footer__contact-label">Direct Line</span>
                <a href="tel:+919876543210" className="footer__contact-val">
                  +91 98765 43210
                </a>
              </li>
              <li>
                <span className="footer__contact-label">Itinerary Desk</span>
                <a
                  href="mailto:concierge@kairostravels.in"
                  className="footer__contact-val footer__contact-val--email"
                >
                  concierge@kairostravels.in
                </a>
              </li>
              <li>
                <span className="footer__contact-label">Studios &amp; Hours</span>
                <span className="footer__contact-text">
                  New Delhi • Mumbai
                  <br />
                  Mon – Sun, 9 AM – 9 PM IST
                </span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom Colophon Bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {currentYear} Kairos Voyages. All rights reserved.
          </p>

          <div className="footer__legal">
            <Link to="/about" className="footer__legal-link">
              Privacy Policy
            </Link>
            <Link to="/about" className="footer__legal-link">
              Booking Terms
            </Link>
          </div>

          <button
            type="button"
            onClick={handleScrollTop}
            className="footer__top-btn"
            aria-label="Scroll back to top"
          >
            <span>Back to Top</span>
            <span className="footer__top-arrow" aria-hidden="true">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;