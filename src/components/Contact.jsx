import { useRef, useState } from 'react';
import { AlertCircle, Check, Copy, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);
  const timerRef = useRef(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setAnnouncement('Email address copied to clipboard.');
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const syncFieldState = (field, shouldAnnounce = false) => {
    if (!field?.validity) return;
    const isInvalid = !field.validity.valid;
    const errorMessage = field.validationMessage || 'Please complete this field.';

    setErrors((prev) => {
      if (isInvalid) {
        return { ...prev, [field.name]: true };
      }
      if (!prev[field.name]) return prev;
      const next = { ...prev };
      delete next[field.name];
      return next;
    });

    field.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');
    if (isInvalid) {
      field.classList.add('user-invalid-fallback');
      field.classList.remove('user-valid-fallback');
      if (shouldAnnounce) {
        clearTimeout(timerRef.current);
        setAnnouncement('');
        timerRef.current = setTimeout(() => {
          setAnnouncement(`${field.labels?.[0]?.textContent || field.name}: ${errorMessage}`);
        }, 400);
      }
    } else {
      field.classList.remove('user-invalid-fallback');
      field.classList.add('user-valid-fallback');
    }
  };

  const handleBlur = (e) => {
    const el = e.target;
    if (el.matches('input, textarea') && (el.value.length > 0 || el.dataset.touched === 'true')) {
      el.dataset.touched = 'true';
      syncFieldState(el, true);
    }
  };

  const handleInput = (e) => {
    const el = e.target;
    if (el.matches('input, textarea') && el.getAttribute('aria-invalid') === 'true') {
      syncFieldState(el, false);
    }
    if (formStatus) setFormStatus('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const fields = Array.from(form.querySelectorAll('input, textarea'));
    let firstInvalid = null;

    fields.forEach((field) => {
      field.dataset.touched = 'true';
      syncFieldState(field, false);
      if (!field.validity.valid && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      setAnnouncement('Please fix the highlighted fields before sending your message.');
      return;
    }

    const formData = new FormData(form);
    const senderName = String(formData.get('name') || '').trim();
    const senderEmail = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const subject = encodeURIComponent(`Data Analyst Portfolio Inquiry from ${senderName}`);
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormStatus(
      `Your email app should open with a draft addressed to ${PROFILE.email}. You can also email directly using the card on the left.`
    );
    setAnnouncement('Email draft prepared in your default mail client.');
  };

  return (
    <section
      id="contact"
      className="section section-dark grid-bg-dark"
      tabIndex={-1}
      aria-labelledby="contact-heading"
    >
      <div className="container reveal-scroll">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Let's connect about entry-level Data Analyst roles"
          subtitle="Open to opportunities, internships, and conversations around data analysis, visualization, and reporting."
        />

        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-item">
              <a className="contact-item-main" href={`mailto:${PROFILE.email}`}>
                <span className="contact-icon" aria-hidden="true">
                  <Mail size={20} />
                </span>
                <span>
                  <span className="contact-label">Email</span>
                  <span className="contact-value">{PROFILE.email}</span>
                </span>
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              className="contact-item"
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="contact-item-main">
                <span className="contact-icon" aria-hidden="true">
                  <Linkedin size={20} />
                </span>
                <span>
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">{PROFILE.linkedinDisplay}</span>
                </span>
              </div>
            </a>

            <a className="contact-item" href={`tel:${PROFILE.phoneHref}`}>
              <div className="contact-item-main">
                <span className="contact-icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <span>
                  <span className="contact-label">Phone</span>
                  <span className="contact-value mono-num">{PROFILE.phone}</span>
                </span>
              </div>
            </a>

            <div className="contact-item">
              <div className="contact-item-main">
                <span className="contact-icon" aria-hidden="true">
                  <MapPin size={20} />
                </span>
                <span>
                  <span className="contact-label">Location</span>
                  <span className="contact-value">{PROFILE.location}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3 className="contact-form-title">Send a quick message</h3>
            <p className="contact-form-note">
              This form prepares a pre-filled email draft to {PROFILE.email} using your default email app.
            </p>

            <form ref={formRef} onSubmit={handleSubmit} noValidate aria-label="Contact message form">
              <div className="form-field">
                <label htmlFor="contact-name">
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  onBlur={handleBlur}
                  onInput={handleInput}
                />
                <span id="contact-name-error" className="form-error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>Error: Please enter your name (at least 2 characters).</span>
                </span>
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">
                  Email address <span aria-hidden="true">*</span>
                </label>
                <span id="contact-email-hint" className="form-hint">
                  Format: you@example.com
                </span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={
                    errors.email ? 'contact-email-hint contact-email-error' : 'contact-email-hint'
                  }
                  onBlur={handleBlur}
                  onInput={handleInput}
                />
                <span id="contact-email-error" className="form-error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>Error: Enter a valid email address in the format you@example.com.</span>
                </span>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  onBlur={handleBlur}
                  onInput={handleInput}
                />
                <span id="contact-message-error" className="form-error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>Error: Please write a message of at least 10 characters.</span>
                </span>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={16} aria-hidden="true" />
                <span>Compose Email Draft</span>
              </button>

              {formStatus && (
                <p className="form-status" role="status">
                  {formStatus}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Single polite live region for validation & clipboard announcements */}
      <div className="visually-hidden" aria-live="polite">
        {announcement}
      </div>
    </section>
  );
}
