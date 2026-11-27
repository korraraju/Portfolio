import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import './Footer.css';

/**
 * Footer featuring developer name & role, quick navigation links,
 * real clickable social/email links, and copyright.
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            <span className="gradient-text">{PERSONAL_INFO.brandName}</span>
            <span className="footer__logo-tag">{PERSONAL_INFO.brandTag}</span>
          </a>
          <p className="footer__name">{PERSONAL_INFO.fullName}</p>
          <p className="footer__role">{PERSONAL_INFO.role}</p>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="footer__email"
          >
            {PERSONAL_INFO.email}
          </a>
        </div>

        <nav className="footer__nav" aria-label="Footer Quick Links">
          <h3 className="footer__heading">Quick Links</h3>
          <ul className="footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="footer__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__social-col">
          <h3 className="footer__heading">Connect</h3>
          <div className="footer__socials">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-btn"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-btn"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="footer__social-btn"
              aria-label="Email Korra Raju"
              title="Send Email"
            >
              <MdEmail />
            </a>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__copyright">
          &copy; {currentYear} {PERSONAL_INFO.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

