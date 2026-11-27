import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import './Navbar.css';

/**
 * Fixed glassmorphic navigation bar with scroll-spy highlighting
 * and responsive mobile drawer menu.
 */
function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Brand Logo: Name in gradient, </> in coral-pink */}
        <a href="#home" className="navbar__logo" aria-label="Kamaraju Home">
          <span className="gradient-text">{PERSONAL_INFO.brandName}</span>
          <span className="navbar__logo-tag">{PERSONAL_INFO.brandTag}</span>
        </a>

        {/* Desktop & Mobile Navigation Links */}
        <nav
          className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}
          aria-label="Primary Navigation"
        >
          <ul className="navbar__list">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id} className="navbar__item">
                  <a
                    href={`#${link.id}`}
                    className={`navbar__link ${
                      isActive ? 'navbar__link--active' : ''
                    }`}
                    onClick={handleLinkClick}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className="navbar__toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;

