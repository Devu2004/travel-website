import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Approutes from './routes/Approutes';

// Jab Navbar aur Footer ban jayenge tab inhe uncomment kar lena
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const { pathname } = useLocation();
  const lenisRef = useRef(null);

  // Smooth scrolling (Lenis + GSAP ScrollTrigger sync)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Route change hone par page top par reset hoga
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
          <Approutes />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;