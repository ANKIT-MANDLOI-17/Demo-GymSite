import { useRef, useState } from 'react';
import { CLUB_INFO, INTEREST_OPTIONS, NAV_LINKS } from '../data/gymData';
import { ArrowUpRightIcon, CheckIcon, HaldenMark } from './Icons';
import './ContactFooter.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactFooter({
  selectedInterest,
  selectedNote,
  onInterestChange,
  onNoteChange,
  onClearPreselection,
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const messageRef = useRef(null);
  const summaryRef = useRef(null);

  const interestValue = INTEREST_OPTIONS.includes(selectedInterest)
    ? selectedInterest
    : INTEREST_OPTIONS[0];
  const messageValue = selectedNote || '';

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === 'interest') {
      onInterestChange?.(value);
      return;
    }
    if (name === 'message') {
      onNoteChange?.(value);
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Enter your full name (at least 2 characters).';
    }
    if (!trimmedEmail) {
      nextErrors.email = 'Enter an email address so we can show confirmation details.';
    } else if (!EMAIL_RE.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address, such as name@example.com.';
    }
    if (trimmedPhone && trimmedPhone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter a valid phone number with at least 7 digits, or leave blank.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(null);
      if (nextErrors.fullName) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      return;
    }

    setErrors({});
    setSubmitted({
      name: formData.fullName.trim(),
      email: formData.email.trim(),
      interest: interestValue,
    });
    setFormData({
      fullName: '',
      email: '',
      phone: '',
    });
    onClearPreselection?.();
    requestAnimationFrame(() => summaryRef.current?.focus());
  };

  return (
    <footer id="contact" className="contact-footer surface-dark">
      <div className="container">
        <div className="contact-grid">
          {/* Left: Fictional Club Info */}
          <div className="contact-info">
            <h2 className="section-title contact-info__title">Visit the club</h2>
            <p className="section-lead">
              Walk in for a tour during weekday hours or submit an enquiry below to preview how
              membership onboarding works.
            </p>

            <dl className="contact-details">
              <div className="contact-details__row">
                <dt>Address</dt>
                <dd>
                  {CLUB_INFO.addressLine1}
                  <br />
                  {CLUB_INFO.addressLine2}
                </dd>
              </div>
              <div className="contact-details__row">
                <dt>Phone</dt>
                <dd className="tabular-nums">
                  <a href={`tel:${CLUB_INFO.phone.replace(/[^\d+]/g, '')}`} className="contact-link">
                    {CLUB_INFO.phone}
                  </a>
                </dd>
              </div>
              <div className="contact-details__row">
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${CLUB_INFO.email}`} className="contact-link">
                    {CLUB_INFO.email}
                  </a>
                </dd>
              </div>
              <div className="contact-details__row">
                <dt>Hours</dt>
                <dd className="contact-hours">
                  {CLUB_INFO.hours.map((slot) => (
                    <div key={slot.days} className="contact-hours__line tabular-nums">
                      <span>{slot.days}</span>
                      <span>{slot.time}</span>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="contact-socials">
              <span className="contact-socials__label">Social channels</span>
              <ul className="contact-socials__list">
                {CLUB_INFO.socials.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link"
                    >
                      <span>{social.name}</span>
                      <ArrowUpRightIcon size={15} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <p className="contact-fictional-note">
              All club details — street address, phone number, email domain, coaches, and pricing —
              are fictional placeholders created for this frontend demonstration.
            </p>
          </div>

          {/* Right: Frontend-only Validated Enquiry Form */}
          <div className="contact-form-wrap">
            <h3 className="contact-form__heading">Membership enquiry</h3>
            <p className="contact-form__sub">
              Frontend demonstration only — submissions are validated in your browser and never
              sent to a server.
            </p>

            {submitted && (
              <div
                ref={summaryRef}
                tabIndex={-1}
                className="form-status form-status--success"
                role="status"
                aria-live="polite"
              >
                <CheckIcon size={18} />
                <div>
                  <strong>Enquiry validated for {submitted.name}</strong>
                  <p>
                    Selected interest: {submitted.interest}. This is a frontend demonstration — no
                    message was transmitted to a server and no email will be sent to{' '}
                    {submitted.email}.
                  </p>
                </div>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="fullName" className="form-label">
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Jordan Rivera…"
                  value={formData.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
                  required
                />
                {errors.fullName && (
                  <p id="fullName-error" className="form-error" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="email" className="form-label">
                    Email address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    spellCheck={false}
                    placeholder="you@example.com…"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    required
                  />
                  {errors.email && (
                    <p id="email-error" className="form-error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="phone" className="form-label">
                    Phone <span className="form-optional">(optional)</span>
                  </label>
                  <input
                    ref={phoneRef}
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(312) 555-0148…"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className={`form-input tabular-nums ${errors.phone ? 'form-input--error' : ''}`}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="form-error" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="interest" className="form-label">
                  Program or membership
                </label>
                <select
                  id="interest"
                  name="interest"
                  value={interestValue}
                  onChange={handleChange}
                  className="form-input form-select"
                >
                  {INTEREST_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="message" className="form-label">
                  Training goals <span className="form-optional">(optional)</span>
                </label>
                <textarea
                  ref={messageRef}
                  id="message"
                  name="message"
                  rows={4}
                  autoComplete="off"
                  placeholder="Share your preferred training window, experience level, or goals…"
                  value={messageValue}
                  onChange={handleChange}
                  className="form-input form-textarea"
                />
              </div>

              <button type="submit" className="btn btn-primary form-submit">
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-brand">
            <HaldenMark size={22} />
            <span className="footer-wordmark" translate="no">
              Halden Athletic Club
            </span>
          </div>

          <nav aria-label="Footer navigation" className="footer-nav">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="footer-nav__link">
                {link.label}
              </a>
            ))}
          </nav>

          <p className="footer-copy tabular-nums">
            © 2026 Halden Athletic Club (Fictional Demonstration)
          </p>
        </div>
      </div>
    </footer>
  );
}
