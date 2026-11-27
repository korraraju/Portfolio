import { useState, useEffect } from 'react';
import {
  FaDownload,
  FaGithub,
  FaLinkedinIn,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
} from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { SiMongodb } from 'react-icons/si';
import { PERSONAL_INFO } from '../data/portfolioData';
import profilePhoto from '../assets/profile.jpg';
import './Hero.css';

/**
 * Hero section featuring two-column layout:
 * Left: greeting, cycling typing animation, bio, resume CTA, social icons.
 * Right: neon-rimmed circular portrait with floating tech stack badges.
 *
 * NOTE: To swap in a higher-resolution portrait later, replace
 * `src/assets/profile.jpg` with your new image file (keep the same filename
 * or update the import above). The `.hero__photo` CSS uses `object-fit: cover`
 * and `object-position: center top` so your face stays centered without stretching.
 */
function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = PERSONAL_INFO.typingRoles;

  // Typewriter animation cycling through developer roles
  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        const nextLength = isDeleting
          ? displayText.length - 1
          : displayText.length + 1;
        setDisplayText(currentRole.slice(0, nextLength));
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles]);

  const floatingBadges = [
    {
      name: 'JavaScript',
      icon: <FaJs />,
      className: 'hero__badge--js',
      color: '#f7df1e',
    },
    {
      name: 'HTML5',
      icon: <FaHtml5 />,
      className: 'hero__badge--html',
      color: '#e34f26',
    },
    {
      name: 'React',
      icon: <FaReact />,
      className: 'hero__badge--react',
      color: '#61dafb',
    },
    {
      name: 'CSS3',
      icon: <FaCss3Alt />,
      className: 'hero__badge--css',
      color: '#2965f1',
    },
    {
      name: 'Node.js',
      icon: <FaNodeJs />,
      className: 'hero__badge--node',
      color: '#5fa04e',
    },
    {
      name: 'MongoDB',
      icon: <SiMongodb />,
      className: 'hero__badge--mongo',
      color: '#47a248',
    },
  ];

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        {/* LEFT COLUMN */}
        <div className="hero__content">
          <span className="hero__eyebrow">Welcome to my portfolio</span>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="hero__name">{PERSONAL_INFO.heroName}</span>
          </h1>

          <div className="hero__typing-wrap" aria-live="polite">
            <span className="gradient-text hero__typing-text">{displayText}</span>
            <span className="hero__cursor" aria-hidden="true">
              |
            </span>
          </div>

          <p className="hero__description">{PERSONAL_INFO.heroDescription}</p>

          <div className="hero__actions">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Korra_Raju_Resume.pdf"
              className="btn-primary hero__resume-btn"
            >
              <FaDownload aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <div className="hero__socials" aria-label="Social Media Links">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-btn"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-btn"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="hero__social-btn"
                aria-label="Send Email via Gmail"
                title={`Email ${PERSONAL_INFO.email}`}
              >
                <MdEmail />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="hero__visual">
          <div className="hero__orbit-stage">
            {/* Soft neon radial aura behind portrait */}
            <div className="hero__aura" aria-hidden="true" />

            {/* Circular neon border & portrait */}
            <div className="hero__photo-ring">
              <div className="hero__photo-inner">
                <img
                  src={profilePhoto}
                  alt="Korra Raju (Kamaraju) — Full Stack Developer"
                  className="hero__photo"
                />
              </div>
            </div>

            {/* Floating Tech Stack Badges */}
            {floatingBadges.map((badge) => (
              <div
                key={badge.name}
                className={`hero__badge ${badge.className}`}
                title={badge.name}
                aria-label={badge.name}
              >
                <span
                  className="hero__badge-icon"
                  style={{ color: badge.color }}
                >
                  {badge.icon}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

