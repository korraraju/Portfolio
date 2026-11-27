import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { PROJECTS } from '../data/projects';
import './Projects.css';

/**
 * Projects section rendering glassmorphism project cards with
 * preview artwork, tech stack tags, Live Demo, and GitHub Code buttons.
 */
function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-badge">Featured Work</span>
          <h2 className="section-title">
            My Recent <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Full-stack and frontend web applications crafted with clean architecture,
            responsive UI, and practical real-world workflows.
          </p>
        </div>

        <div className="projects__grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="glass-card projects__card reveal">
              <div className="projects__media">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="projects__image"
                  loading="lazy"
                />
                <div className="projects__media-overlay" aria-hidden="true" />
              </div>

              <div className="projects__body">
                <h3 className="projects__title">{project.title}</h3>
                <p className="projects__description">{project.description}</p>

                <ul className="projects__tags" aria-label="Technologies used">
                  {project.tech.map((tag) => (
                    <li key={tag} className="projects__tag">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="projects__actions">
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary projects__btn"
                  >
                    <FaExternalLinkAlt aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline projects__btn"
                  >
                    <FaGithub aria-hidden="true" />
                    <span>GitHub Code</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

