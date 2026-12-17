import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Contact.scss';

const EXPO_EASE = [0.16, 1, 0.3, 1];

const TRIP_STYLES = [
  'Family Holiday',
  'Honeymoon',
  'Private Escape',
  'Scenic & Cultural',
  'Custom Multi-Region',
];

const DESTINATION_OPTIONS = [
  'Kashmir Valley',
  'Kerala Backwaters',
  'Ladakh & Nubra',
  'Udaipur & Jaipur',
  'Amalfi & Tuscany',
  'Swiss Alps',
  'Kyoto & Mount Fuji',
  'Bali & Ubud',
  'Vietnam Coast',
  'Not Sure Yet — Suggest Best Season',
];

const HERO_LINES = [
  'Tell us your rhythm,',
  'we will map the route.',
];

const NEXT_STEPS = [
  'A dedicated trip designer reviews your brief and replies within 24 hours.',
  'Receive a transparent day-by-day itinerary with curated boutique stays.',
  'Refine hotels, pace, or experiences freely before confirming anything.',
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

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  destination: 'Kashmir Valley',
  travelMonth: '',
  travelers: '2 Adults',
  notes: '',
};

const Contact = () => {
  const [tripStyle, setTripStyle] = useState('Family Holiday');
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Enter a valid phone or WhatsApp number.';
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = 'Enter a valid email address.';
    }
    return nextErrors;
  };

  const buildWhatsAppUrl = (data) => {
    const lines = [
      `Hi Kairos Concierge, I'd like to plan a ${tripStyle}.`,
      `Name: ${data.name || 'Traveler'}`,
      `Destination: ${data.destination}`,
      data.travelMonth ? `Preferred Timing: ${data.travelMonth}` : null,
      data.travelers ? `Group Size: ${data.travelers}` : null,
      data.notes ? `Notes: ${data.notes}` : null,
    ].filter(Boolean);

    return `https://wa.me/919876543210?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedData({
      ...formData,
      tripStyle,
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  return (
    <div className="contact-page">
      {/* ==========================================
          1. EDITORIAL HERO HEADER
         ========================================== */}
      <section className="contact-hero" aria-labelledby="contact-page-heading">
        <div className="container contact-hero__container">
          <motion.div
            className="contact-hero__top"
            variants={headerStagger}
            initial="hidden"
            animate="visible"
          >
            <div className="contact-hero__lead">
              <motion.div className="contact-hero__eyebrow" variants={fadeUp}>
                <span className="contact-hero__eyebrow-dot" aria-hidden="true" />
                <span>Private Concierge • 24-Hour Response</span>
              </motion.div>

              <h1 id="contact-page-heading" className="contact-hero__title">
                {HERO_LINES.map((line, idx) => (
                  <span key={idx} className="contact-hero__title-mask">
                    <motion.span
                      className={`contact-hero__title-line ${
                        idx === 1 ? 'contact-hero__title-line--accent' : ''
                      }`}
                      variants={lineReveal}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>

            <motion.p className="contact-hero__subtitle" variants={fadeUp}>
              Share a few details about where you want to go and how you like to
              travel. No automated templates—a real specialist shapes your
              itinerary from scratch.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ==========================================
          2. INTERACTIVE TRIP BRIEF & CONCIERGE DESK
         ========================================== */}
      <section className="contact-main" aria-label="Trip planning inquiry">
        <div className="container contact-main__grid">
          {/* Left Form Column */}
          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: EXPO_EASE }}
          >
            <AnimatePresence mode="wait">
              {submittedData ? (
                <motion.div
                  key="submitted-state"
                  className="contact-success"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EXPO_EASE }}
                >
                  <span className="contact-success__badge">
                    Brief Received
                  </span>

                  <h2 className="contact-success__title">
                    Thank you, {submittedData.name}. Your route brief is with
                    our desk.
                  </h2>

                  <p className="contact-success__desc">
                    Our destination specialist for{' '}
                    <strong>{submittedData.destination}</strong> (
                    {submittedData.tripStyle}) will reach out on{' '}
                    <strong>{submittedData.phone}</strong> within 24 hours with
                    a custom day-by-day proposal.
                  </p>

                  <div className="contact-success__actions">
                    <a
                      href={buildWhatsAppUrl(submittedData)}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-success__btn contact-success__btn--primary"
                    >
                      <span>Fast-Track on WhatsApp</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="contact-success__btn contact-success__btn--outline"
                    >
                      Plan Another Trip
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="inquiry-form"
                  className="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Step 1: Trip Style Selector */}
                  <div className="contact-form__group">
                    <span className="contact-form__label">
                      01. What kind of journey are you planning?
                    </span>

                    <div
                      className="contact-form__pills"
                      role="radiogroup"
                      aria-label="Select trip style"
                    >
                      {TRIP_STYLES.map((style) => {
                        const isActive = tripStyle === style;
                        return (
                          <button
                            key={style}
                            type="button"
                            role="radio"
                            aria-checked={isActive}
                            onClick={() => setTripStyle(style)}
                            className={`contact-pill ${
                              isActive ? 'contact-pill--active' : ''
                            }`}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="contact-trip-style-bg"
                                className="contact-pill__bg"
                                transition={{
                                  type: 'spring',
                                  stiffness: 400,
                                  damping: 32,
                                }}
                              />
                            )}
                            <span className="contact-pill__text">{style}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Traveler & Destination Details */}
                  <div className="contact-form__fields">
                    <div className="field">
                      <label htmlFor="contact-name" className="field__label">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Aarav Mehta"
                        className={`field__input ${
                          errors.name ? 'field__input--error' : ''
                        }`}
                        required
                      />
                      {errors.name && (
                        <span className="field__error">{errors.name}</span>
                      )}
                    </div>

                    <div className="field">
                      <label htmlFor="contact-phone" className="field__label">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className={`field__input ${
                          errors.phone ? 'field__input--error' : ''
                        }`}
                        required
                      />
                      {errors.phone && (
                        <span className="field__error">{errors.phone}</span>
                      )}
                    </div>

                    <div className="field">
                      <label htmlFor="contact-email" className="field__label">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`field__input ${
                          errors.email ? 'field__input--error' : ''
                        }`}
                      />
                      {errors.email && (
                        <span className="field__error">{errors.email}</span>
                      )}
                    </div>

                    <div className="field">
                      <label
                        htmlFor="contact-destination"
                        className="field__label"
                      >
                        Preferred Destination
                      </label>
                      <select
                        id="contact-destination"
                        name="destination"
                        value={formData.destination}
                        onChange={handleChange}
                        className="field__input field__select"
                      >
                        {DESTINATION_OPTIONS.map((dest) => (
                          <option key={dest} value={dest}>
                            {dest}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="contact-month" className="field__label">
                        Preferred Month / Dates
                      </label>
                      <input
                        id="contact-month"
                        name="travelMonth"
                        type="text"
                        value={formData.travelMonth}
                        onChange={handleChange}
                        placeholder="e.g. Oct 2026 • 6 Days"
                        className="field__input"
                      />
                    </div>

                    <div className="field">
                      <label
                        htmlFor="contact-travelers"
                        className="field__label"
                      >
                        Travelers
                      </label>
                      <input
                        id="contact-travelers"
                        name="travelers"
                        type="text"
                        value={formData.travelers}
                        onChange={handleChange}
                        placeholder="e.g. 2 Adults, 1 Child"
                        className="field__input"
                      />
                    </div>
                  </div>

                  {/* Step 3: Notes */}
                  <div className="field">
                    <label htmlFor="contact-notes" className="field__label">
                      Pace, Stays &amp; Special Requests
                    </label>
                    <textarea
                      id="contact-notes"
                      name="notes"
                      rows="3"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Tell us about boutique stay preferences, senior travelers, celebrations, or must-see experiences..."
                      className="field__input field__textarea"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="contact-form__actions">
                    <button
                      type="submit"
                      className="contact-form__submit"
                    >
                      <span>Send Trip Brief</span>
                      <span aria-hidden="true">↗</span>
                    </button>

                    <a
                      href={buildWhatsAppUrl(formData)}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-form__whatsapp"
                    >
                      <span>Chat on WhatsApp</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Direct Concierge Info Column */}
          <motion.aside
            className="concierge-card"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: EXPO_EASE }}
            aria-label="Direct concierge contact details"
          >
            <div className="concierge-card__top">
              <span className="concierge-card__kicker">Direct Desk</span>
              <h2 className="concierge-card__title">
                Prefer speaking directly with a planner?
              </h2>
              <p className="concierge-card__sub">
                Our senior travel specialists are available seven days a week
                for quick consultations and live itinerary walkthroughs.
              </p>
            </div>

            <div className="concierge-card__channels">
              <div className="channel-item">
                <span className="channel-item__label">Call or WhatsApp</span>
                <a href="tel:+919876543210" className="channel-item__val">
                  +91 98765 43210
                </a>
              </div>

              <div className="channel-item">
                <span className="channel-item__label">Itinerary Desk</span>
                <a
                  href="mailto:concierge@kairostravels.in"
                  className="channel-item__val channel-item__val--email"
                >
                  concierge@kairostravels.in
                </a>
              </div>

              <div className="channel-item">
                <span className="channel-item__label">Studios &amp; Hours</span>
                <span className="channel-item__text">
                  New Delhi • Mumbai
                  <br />
                  Mon – Sun, 9:00 AM – 9:00 PM IST
                </span>
              </div>
            </div>

            <div className="concierge-card__next">
              <h3 className="concierge-card__next-title">What Happens Next</h3>
              <ul className="concierge-card__list">
                {NEXT_STEPS.map((step, idx) => (
                  <li key={idx}>
                    <span className="concierge-card__num">0{idx + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>
      </section>
    </div>
  );
};

export default Contact;