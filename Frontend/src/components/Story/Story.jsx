import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Story.scss';

gsap.registerPlugin(ScrollTrigger);

const EXPO_EASE = [0.16, 1, 0.3, 1];

const STORY_IMAGE =
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=85';

const HEADLINE_LINES = [
  'Travel should feel',
  'personal, never packaged.',
];

const STORY_PILLARS = [
  {
    num: '01',
    title: 'Slow & Intentional',
    desc: 'Fewer hotel hops, deeper local immersion, and mornings without a rush.',
  },
  {
    num: '02',
    title: 'Vetted On-Ground',
    desc: 'Every stay, driver, and hidden trail is personally tested by our team.',
  },
];

const contentStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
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
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.75, ease: EXPO_EASE },
  },
};

const imageReveal = {
  hidden: {
    clipPath: 'inset(10% 0% 10% 0% round 20px)',
    opacity: 0,
  },
  visible: {
    clipPath: 'inset(0% 0% 0% 0% round 20px)',
    opacity: 1,
    transition: { duration: 1, ease: EXPO_EASE },
  },
};

const Story = () => {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const imgRef = useRef(null);

  // Subtle scroll-linked parallax inside the story visual frame
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imgRef.current && frameRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.1, yPercent: -5 },
          {
            scale: 1,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: frameRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="story" aria-labelledby="story-heading">
      <div className="container story__grid">
        {/* Left Editorial Visual */}
        <motion.div
          ref={frameRef}
          className="story__visual"
          variants={imageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="story__frame">
            <img
              ref={imgRef}
              src={STORY_IMAGE}
              alt="Quiet mountain lake reflection representing thoughtful slow travel"
              className="story__img"
              loading="lazy"
            />
            <div className="story__scrim" aria-hidden="true" />

            <div className="story__note">
              <span className="story__note-year">EST. 2018</span>
              <span className="story__note-text">
                Crafted in India for curious travelers worldwide
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Storytelling Narrative */}
        <motion.div
          className="story__content"
          variants={contentStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div className="story__eyebrow" variants={fadeUp}>
            <span className="story__eyebrow-dot" aria-hidden="true" />
            <span>Our Story</span>
          </motion.div>

          <h2 id="story-heading" className="story__title">
            {HEADLINE_LINES.map((line, idx) => (
              <span key={idx} className="story__title-mask">
                <motion.span
                  className={`story__title-line ${
                    idx === 1 ? 'story__title-line--accent' : ''
                  }`}
                  variants={lineReveal}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p className="story__lead" variants={fadeUp}>
            Kairos began with a simple frustration: most holidays felt like
            rushed checklists—crowded buses, rigid schedules, and zero room to
            actually breathe in a new place.
          </motion.p>

          <motion.p className="story__body" variants={fadeUp}>
            We set out to build a travel house that listens first. Whether it is
            watching sunrise over Dal Lake from a quiet heritage houseboat or
            tracing coastal lanes in Amalfi, every itinerary is shaped around
            your rhythm, your company, and the moments you want to remember.
          </motion.p>

          {/* Clean Two-Column Philosophy Pillars */}
          <motion.div className="story__pillars" variants={fadeUp}>
            {STORY_PILLARS.map((item) => (
              <div key={item.num} className="story__pillar">
                <div className="story__pillar-head">
                  <span className="story__pillar-num">{item.num}</span>
                  <h3 className="story__pillar-title">{item.title}</h3>
                </div>
                <p className="story__pillar-desc">{item.desc}</p>
              </div>
            ))}
          </motion.div>

          {/* Explore CTA -> /about */}
          <motion.div className="story__actions" variants={fadeUp}>
            <Link to="/about" className="story__cta">
              <span className="story__cta-fill" aria-hidden="true" />
              <span className="story__cta-text">Explore Our Story</span>
              <span className="story__cta-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;