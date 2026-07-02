import { useState } from 'react';
import {
  FiMapPin, FiPhone, FiMail, FiClock,
  FiLinkedin, FiTwitter, FiFacebook, FiInstagram,
  FiSend, FiCheckCircle,
} from 'react-icons/fi';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import { useInView } from '../hooks/useInView';

function Reveal({ children, className = 'reveal', delay = '' }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`${className}${delay ? ` reveal-delay-${delay}` : ''}${inView ? ' visible' : ''}`}>
      {children}
    </div>
  );
}

const CONTACT_INFO = [
  {
    icon: <FiMapPin />,
    label: 'Head Office',
    value: '1200 Corporate Blvd, Suite 400\nNew York, NY 10001, USA',
  },
  {
    icon: <FiPhone />,
    label: 'Phone',
    value: '+1 (800) 639-8742\n+1 (212) 555-0199',
  },
  {
    icon: <FiMail />,
    label: 'Email',
    value: 'hello@nexuscorp.com\nsupport@nexuscorp.com',
  },
  {
    icon: <FiClock />,
    label: 'Business Hours',
    value: 'Mon–Fri: 8:00 AM – 7:00 PM ET\nWeekend: Emergency only',
  },
];

const OFFICE_HOURS = [
  { day: 'Monday – Thursday', time: '8:00 AM – 7:00 PM ET' },
  { day: 'Friday', time: '8:00 AM – 6:00 PM ET' },
  { day: 'Saturday', time: 'By appointment' },
  { day: 'Sunday', time: null },
];

const SOCIALS = [
  { icon: <FiLinkedin />, name: 'LinkedIn', handle: '@NexusCorp', color: '#0A66C2', href: '#' },
  { icon: <FiTwitter />, name: 'Twitter / X', handle: '@NexusCorp', color: '#000000', href: '#' },
  { icon: <FiFacebook />, name: 'Facebook', handle: 'NexusCorp', color: '#1877F2', href: '#' },
  { icon: <FiInstagram />, name: 'Instagram', handle: '@nexuscorp.global', color: '#E1306C', href: '#' },
];

const OFFICES = [
  { city: 'New York', flag: '🇺🇸' },
  { city: 'London', flag: '🇬🇧' },
  { city: 'Singapore', flag: '🇸🇬' },
  { city: 'Dubai', flag: '🇦🇪' },
  { city: 'Sydney', flag: '🇦🇺' },
  { city: 'Toronto', flag: '🇨🇦' },
];

const SERVICES_OPTIONS = [
  'Business Strategy Consulting',
  'Digital Transformation',
  'Technology Solutions',
  'Market Research & Analytics',
  'Operations Optimization',
  'Leadership Development',
  'General Inquiry',
];

const BUDGETS = [
  'Under $50,000',
  '$50,000 – $150,000',
  '$150,000 – $500,000',
  '$500,000+',
  'Not yet determined',
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  return (
    <>
      <PageHero
        page="Contact"
        title="Let's work together"
        subtitle="Tell us about your challenge and we'll connect you with the right senior principal within one business day."
      />

      {/* ── Contact Form + Info ───────────────────────────── */}
      <section className="section section--light">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: 'clamp(2rem,5vw,4rem)' }}>

            {/* Form */}
            <Reveal className="reveal-left">
              <div className="contact-form">
                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                    <div style={{ fontSize: '3rem', color: 'var(--color-accent)', marginBottom: '1rem' }}>
                      <FiCheckCircle style={{ display: 'inline-block' }} />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--slate-800)', marginBottom: '0.75rem' }}>
                      Message received!
                    </h3>
                    <p style={{ fontSize: '0.9375rem', color: 'var(--slate-500)', lineHeight: 1.75 }}>
                      Thank you for reaching out. A senior member of our team will review your inquiry and respond within one business day.
                    </p>
                    <button
                      className="btn btn--outline"
                      style={{ marginTop: '1.75rem' }}
                      onClick={() => setSubmitted(false)}
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.375rem', fontWeight: 700, color: 'var(--slate-800)', marginBottom: '0.375rem' }}>
                      Start the conversation
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)', marginBottom: '1.75rem' }}>
                      All fields marked * are required.
                    </p>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="firstName">First Name *</label>
                        <input id="firstName" type="text" className="form-input" placeholder="Alexandra" required />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="lastName">Last Name *</label>
                        <input id="lastName" type="text" className="form-input" placeholder="Chen" required />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="email">Work Email *</label>
                        <input id="email" type="email" className="form-input" placeholder="a.chen@company.com" required />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="phone">Phone Number</label>
                        <input id="phone" type="tel" className="form-input" placeholder="+1 (800) 000-0000" />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="company">Company *</label>
                        <input id="company" type="text" className="form-input" placeholder="Your company name" required />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="role">Your Role</label>
                        <input id="role" type="text" className="form-input" placeholder="CEO, VP Strategy, etc." />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="service">Service of Interest *</label>
                        <select id="service" className="form-select" defaultValue="" required>
                          <option value="" disabled>Select a service</option>
                          {SERVICES_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="budget">Estimated Budget</label>
                        <select id="budget" className="form-select" defaultValue="">
                          <option value="">Select range</option>
                          {BUDGETS.map((b) => (
                            <option key={b} value={b}>{b}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="message">Message *</label>
                      <textarea
                        id="message"
                        className="form-textarea"
                        placeholder="Tell us about your challenge, current situation, and the outcome you're hoping to achieve..."
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn--primary btn--lg"
                      style={{ width: '100%', justifyContent: 'center' }}
                      disabled={loading}
                    >
                      {loading ? 'Sending…' : <>Send Message <FiSend /></>}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>

            {/* Info */}
            <Reveal className="reveal-right">
              <div>
                <p className="label" style={{ marginBottom: '0.75rem' }}>Contact Details</p>
                <h2 className="display-md" style={{ marginBottom: '1.5rem' }}>We're here to help</h2>

                {CONTACT_INFO.map(({ icon, label, value }) => (
                  <div key={label} className="contact-info__item">
                    <div className="contact-info__icon" aria-hidden="true">{icon}</div>
                    <div>
                      <p className="contact-info__label">{label}</p>
                      <p className="contact-info__value" style={{ whiteSpace: 'pre-line' }}>{value}</p>
                    </div>
                  </div>
                ))}

                <div className="office-hours">
                  <p className="office-hours__title">
                    <FiClock style={{ color: 'var(--color-accent)' }} />
                    Business Hours (ET)
                  </p>
                  {OFFICE_HOURS.map(({ day, time }) => (
                    <div key={day} className="office-hours__row">
                      <span className="office-hours__day">{day}</span>
                      {time
                        ? <span className="office-hours__time">{time}</span>
                        : <span className="office-hours__closed">Closed</span>
                      }
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Map & Global Offices ─────────────────────────── */}
      <section className="section section--white">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="Our Locations"
              title="Offices around the world"
              subtitle="12 offices across 4 continents — always close enough to be on-site when it matters."
              center
            />
          </Reveal>

          <Reveal>
            <div className="map-placeholder" role="img" aria-label="NexusCorp global office locations map">
              <div className="map-placeholder__pin">📍</div>
              <p className="map-placeholder__text">NexusCorp Global HQ</p>
              <p className="map-placeholder__address">1200 Corporate Blvd, Suite 400<br />New York, NY 10001</p>
            </div>
          </Reveal>

          <Reveal>
            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: '1rem',
              justifyContent: 'center', marginTop: '2.5rem',
            }}>
              {OFFICES.map(({ city, flag }) => (
                <div key={city} style={{
                  display: 'flex', alignItems: 'center', gap: '0.625rem',
                  padding: '0.75rem 1.25rem', background: 'var(--slate-100)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.9375rem', fontWeight: 600, color: 'var(--slate-700)',
                }}>
                  <span>{flag}</span>
                  {city}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Social Links ─────────────────────────────────── */}
      <section className="section section--light">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 'clamp(2rem,5vw,5rem)' }}>
            <Reveal className="reveal-left">
              <SectionHeading
                label="Stay Connected"
                title="Follow us across platforms"
                subtitle="Insights on strategy, leadership, and digital transformation — published weekly across our channels."
              />
            </Reveal>
            <Reveal className="reveal-right">
              <div className="social-links-grid">
                {SOCIALS.map(({ icon, name, handle, color, href }) => (
                  <a
                    key={name}
                    href={href}
                    className="social-link-card"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`NexusCorp on ${name}`}
                  >
                    <span
                      className="social-link-card__icon"
                      style={{ color }}
                      aria-hidden="true"
                    >
                      {icon}
                    </span>
                    <div>
                      <p className="social-link-card__name">{name}</p>
                      <p className="social-link-card__handle">{handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
