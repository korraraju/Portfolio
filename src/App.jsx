import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import { NAV_LINKS } from './data/portfolioData';

/**
 * Root Portfolio Application
 * Coordinates scroll-spy active navigation state and global scroll-reveal animations.
 */
function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Scroll-spy for top navigation links
    const navIds = NAV_LINKS.map((link) => link.id);
    const sections = navIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const handleScrollSpy = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';

      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    handleScrollSpy();

    // Scroll-reveal observer for `.reveal` elements
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScrollSpy);
      revealObserver.disconnect();
    };
  }, []);

  return (
    <div className="app-shell">
      <div className="app-grid-overlay" aria-hidden="true" />
      <Navbar activeSection={activeSection} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;

