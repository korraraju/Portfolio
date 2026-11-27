import { FaGraduationCap, FaRocket, FaCode } from 'react-icons/fa';
import { ABOUT_INFO, PERSONAL_INFO } from '../data/portfolioData';
import profileAvatar from '../assets/profile.jpg';
import './About.css';

/**
 * About Me section in a glassmorphism layout featuring the developer avatar,
 * education details, career objective, and engineering interests.
 */
function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-badge">Get To Know Me</span>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            {ABOUT_INFO.headline}
          </p>
        </div>

        <div className="glass-card about__card reveal">
          <div className="about__top">
            <div className="about__avatar-wrap">
              {/* Same portrait asset cropped cleanly to center top */}
              <img
                src={profileAvatar}
                alt={`${PERSONAL_INFO.fullName} avatar`}
                className="about__avatar"
              />
            </div>

            <div className="about__intro-block">
              <h3 className="about__name">{PERSONAL_INFO.fullName}</h3>
              <p className="about__role gradient-text">{PERSONAL_INFO.role}</p>
              <p className="about__text">{ABOUT_INFO.intro}</p>
            </div>
          </div>

          <div className="about__details-grid">
            <div className="about__detail-box">
              <div className="about__detail-icon">
                <FaRocket />
              </div>
              <div>
                <h4 className="about__detail-title">Career Objective</h4>
                <p className="about__detail-desc">{ABOUT_INFO.careerObjective}</p>
              </div>
            </div>

            <div className="about__detail-box">
              <div className="about__detail-icon">
                <FaCode />
              </div>
              <div>
                <h4 className="about__detail-title">Passion &amp; Interests</h4>
                <p className="about__detail-desc">{ABOUT_INFO.passion}</p>
              </div>
            </div>
          </div>

          <div className="about__highlights">
            {ABOUT_INFO.highlights.map((item) => (
              <div key={item.label} className="about__highlight-item">
                <span className="about__highlight-label">
                  <FaGraduationCap aria-hidden="true" /> {item.label}
                </span>
                <span className="about__highlight-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

