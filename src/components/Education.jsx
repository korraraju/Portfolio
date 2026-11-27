import { FaGraduationCap, FaCertificate, FaAward } from 'react-icons/fa';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import './Education.css';

const ICON_BY_TYPE = {
  Education: <FaGraduationCap />,
  Certification: <FaCertificate />,
  Achievement: <FaAward />,
};

/**
 * Vertical animated timeline showcasing education, certifications,
 * and key technical milestones.
 */
function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-badge">Academic Journey</span>
          <h2 className="section-title">
            Education &amp; <span className="gradient-text">Certificates</span>
          </h2>
          <p className="section-subtitle">
            Academic background, professional certifications, and achievements. Replace
            bracketed placeholders with your exact academic details.
          </p>
        </div>

        <div className="timeline">
          {EDUCATION_TIMELINE.map((item) => (
            <div key={item.id} className="timeline__item reveal">
              <div className="timeline__marker" aria-hidden="true">
                {ICON_BY_TYPE[item.type] || <FaGraduationCap />}
              </div>

              <div className="glass-card timeline__card">
                <div className="timeline__meta">
                  <span className="timeline__type">{item.type}</span>
                  <span className="timeline__period">{item.period}</span>
                </div>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__institution">{item.institution}</p>
                <p className="timeline__desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;

