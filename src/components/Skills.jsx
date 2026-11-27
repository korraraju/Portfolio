import { useEffect, useRef, useState } from 'react';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaCode,
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostman,
} from 'react-icons/si';
import { BiBrain } from 'react-icons/bi';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import './Skills.css';

const SKILL_ICON_MAP = {
  html: { icon: <FaHtml5 />, color: '#e34f26' },
  css: { icon: <FaCss3Alt />, color: '#2965f1' },
  js: { icon: <FaJs />, color: '#f7df1e' },
  react: { icon: <FaReact />, color: '#61dafb' },
  bootstrap: { icon: <FaBootstrap />, color: '#7952b3' },
  tailwind: { icon: <SiTailwindcss />, color: '#38bdf8' },
  node: { icon: <FaNodeJs />, color: '#5fa04e' },
  express: { icon: <SiExpress />, color: '#e2d9f3' },
  mongodb: { icon: <SiMongodb />, color: '#47a248' },
  mysql: { icon: <SiMysql />, color: '#4479a1' },
  python: { icon: <FaPython />, color: '#ffd43b' },
  ai: { icon: <BiBrain />, color: '#ff5c8a' },
  git: { icon: <FaGitAlt />, color: '#f05032' },
  github: { icon: <FaGithub />, color: '#ffffff' },
  vscode: { icon: <FaCode />, color: '#38bdf8' },
  postman: { icon: <SiPostman />, color: '#ff6c37' },
};

/**
 * Technical Skills section displaying categorized glass cards
 * with animated progress bars that fill when scrolled into view.
 */
function Skills() {
  const sectionRef = useRef(null);
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateBars(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="section skills">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-badge">Tech Stack &amp; Expertise</span>
          <h2 className="section-title">
            My Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">
            Technologies, frameworks, databases, and developer tools I use to build
            modern full-stack applications.
          </p>
        </div>

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((category) => (
            <article key={category.id} className="glass-card skills__card reveal">
              <h3 className="skills__category-title">{category.title}</h3>

              <div className="skills__list">
                {category.skills.map((skill) => {
                  const meta = SKILL_ICON_MAP[skill.iconKey] || {
                    icon: <FaCode />,
                    color: '#c77dff',
                  };

                  return (
                    <div key={skill.name} className="skills__item">
                      <div className="skills__item-header">
                        <span className="skills__item-label">
                          <span
                            className="skills__item-icon"
                            style={{ color: meta.color }}
                            aria-hidden="true"
                          >
                            {meta.icon}
                          </span>
                          <span>{skill.name}</span>
                        </span>
                        <span className="skills__item-percent">{skill.level}%</span>
                      </div>

                      <div
                        className="skills__bar-track"
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${skill.name} proficiency`}
                      >
                        <div
                          className="skills__bar-fill"
                          style={{
                            width: animateBars ? `${skill.level}%` : '0%',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

