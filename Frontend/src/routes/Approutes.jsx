import { Routes, Route } from 'react-router-dom';

// Jaise-jaise pages bante jayenge, in imports ko uncomment karte jana:
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import Packages from '../pages/Packages/Packages';
import Destinations from '../pages/Destinations/Destinations';
import Contact from '../pages/Contact/Contact';

const Approutes = () => {
  return (
    <Routes>
      {/* Travel Agency Routes — ek-ek karke uncomment kar lena */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/packages" element={<Packages />} />
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/contact" element={<Contact />} />

      {/* Temporary fallback jab tak Home page uncomment nahi hota */}
      <Route
      
        path="*"
        element={
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            Travel Agency Setup Ready — Ab next step batao!
          </div>
        }
      />
    </Routes>
  );
};

export default Approutes;