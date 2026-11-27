import { useState } from 'react';
import {
  FaGithub,
  FaLinkedinIn,
  FaPaperPlane,
  FaCheckCircle,
  FaUserTie,
} from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { PERSONAL_INFO } from '../data/portfolioData';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Contact section ("Let's Work Together") with validated glassmorphic form
 * and direct email / GitHub / LinkedIn cards.
 */
function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please add a subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-badge">Get In Touch</span>
          <h2 className="section-title">
            Let&apos;s Work <span className="gradient-text">Together</span>
          </h2>
          <p className="section-subtitle">
            Have a full-stack role, internship, or project idea in mind? Send a message
            or connect directly via email, GitHub, or LinkedIn.
          </p>
        </div>

        <div className="contact__grid">
          {/* Contact Form */}
          <form
            className="glass-card contact__form reveal"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="contact__row">
              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`contact__input ${
                    errors.name ? 'contact__input--error' : ''
                  }`}
                />
                {errors.name && (
                  <span className="contact__error">{errors.name}</span>
                )}
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={`contact__input ${
                    errors.email ? 'contact__input--error' : ''
                  }`}
                />
                {errors.email && (
                  <span className="contact__error">{errors.email}</span>
                )}
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-subject" className="contact__label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Project collaboration / Hiring inquiry"
                value={formData.subject}
                onChange={handleChange}
                className={`contact__input ${
                  errors.subject ? 'contact__input--error' : ''
                }`}
              />
              {errors.subject && (
                <span className="contact__error">{errors.subject}</span>
              )}
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Tell me about your project or opportunity..."
                value={formData.message}
                onChange={handleChange}
                className={`contact__input contact__textarea ${
                  errors.message ? 'contact__input--error' : ''
                }`}
              />
              {errors.message && (
                <span className="contact__error">{errors.message}</span>
              )}
            </div>

            <button type="submit" className="btn-primary contact__submit">
              <FaPaperPlane aria-hidden="true" />
              <span>Send Message</span>
            </button>

            {submitted && (
              <div className="contact__success" role="status">
                <FaCheckCircle aria-hidden="true" />
                <span>
                  Thank you for reaching out! Your message has been recorded. You can
                  also email me directly at{' '}
                  <a href={`mailto:${PERSONAL_INFO.email}`}>
                    {PERSONAL_INFO.email}
                  </a>
                  .
                </span>
              </div>
            )}
          </form>

          {/* Direct Contact Info Panel */}
          <aside className="glass-card contact__info reveal">
            <div className="contact__info-header">
              <span className="contact__info-badge">
                <FaUserTie aria-hidden="true" /> Open to Opportunities
              </span>
              <h3 className="contact__info-name">{PERSONAL_INFO.fullName}</h3>
              <p className="contact__info-role gradient-text">
                {PERSONAL_INFO.role}
              </p>
              <p className="contact__info-text">
                Feel free to reach out for software developer positions, MERN stack
                collaborations, or freelance web projects.
              </p>
            </div>

            <div className="contact__channels">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="contact__channel-card"
              >
                <span className="contact__channel-icon">
                  <MdEmail />
                </span>
                <span className="contact__channel-meta">
                  <span className="contact__channel-label">Email</span>
                  <span className="contact__channel-value">
                    {PERSONAL_INFO.email}
                  </span>
                </span>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel-card"
              >
                <span className="contact__channel-icon">
                  <FaGithub />
                </span>
                <span className="contact__channel-meta">
                  <span className="contact__channel-label">GitHub</span>
                  <span className="contact__channel-value">
                    github.com/korraraju
                  </span>
                </span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel-card"
              >
                <span className="contact__channel-icon">
                  <FaLinkedinIn />
                </span>
                <span className="contact__channel-meta">
                  <span className="contact__channel-label">LinkedIn</span>
                  <span className="contact__channel-value">
                    Korra Kamaraju
                  </span>
                </span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Contact;

