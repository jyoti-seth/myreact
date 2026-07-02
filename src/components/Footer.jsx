import { Link } from 'react-router-dom';
import {
  FiZap, FiMail, FiPhone, FiMapPin,
  FiLinkedin, FiTwitter, FiFacebook, FiInstagram, FiYoutube,
  FiArrowRight,
} from 'react-icons/fi';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/about#team', label: 'Our Team' },
  { to: '/about#timeline', label: 'Our Journey' },
];

const SERVICE_LINKS = [
  { to: '/services', label: 'Business Strategy' },
  { to: '/services', label: 'Digital Transformation' },
  { to: '/services', label: 'Technology Solutions' },
  { to: '/services', label: 'Market Analytics' },
  { to: '/services', label: 'Operations Optimization' },
  { to: '/services', label: 'Leadership Development' },
];

const SOCIALS = [
  { icon: <FiLinkedin />, href: '#', label: 'LinkedIn' },
  { icon: <FiTwitter />, href: '#', label: 'Twitter' },
  { icon: <FiFacebook />, href: '#', label: 'Facebook' },
  { icon: <FiInstagram />, href: '#', label: 'Instagram' },
  { icon: <FiYoutube />, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const handleNewsletter = (e) => {
    e.preventDefault();
    e.target.reset();
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div>
            <Link to="/" className="navbar__logo" style={{ color: 'white' }}>
              <span className="navbar__logo-icon"><FiZap /></span>
              Nexus<span>Corp</span>
            </Link>
            <p className="footer__brand-desc">
              We partner with forward-thinking enterprises to unlock growth through strategic clarity, operational excellence, and digital transformation.
            </p>
            <div className="footer__socials">
              {SOCIALS.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="footer__social-link"
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="footer__col-title">Quick Links</p>
            <ul className="footer__links">
              {QUICK_LINKS.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to} className="footer__link">
                    <FiArrowRight style={{ fontSize: '0.75rem', opacity: 0.5 }} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="footer__col-title">Services</p>
            <ul className="footer__links">
              {SERVICE_LINKS.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to} className="footer__link">
                    <FiArrowRight style={{ fontSize: '0.75rem', opacity: 0.5 }} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <p className="footer__col-title">Get In Touch</p>
            <div className="footer__contact-item">
              <FiMapPin className="footer__contact-icon" />
              <span>1200 Corporate Blvd, Suite 400<br />New York, NY 10001</span>
            </div>
            <div className="footer__contact-item">
              <FiPhone className="footer__contact-icon" />
              <span>+1 (800) 639-8742</span>
            </div>
            <div className="footer__contact-item">
              <FiMail className="footer__contact-icon" />
              <span>hello@nexuscorp.com</span>
            </div>

            <p className="footer__col-title" style={{ marginTop: '1.75rem' }}>Newsletter</p>
            <p className="footer__newsletter-desc">
              Monthly insights on strategy, leadership, and digital innovation.
            </p>
            <form className="footer__newsletter-form" onSubmit={handleNewsletter}>
              <input
                type="email"
                placeholder="Your email"
                className="footer__newsletter-input"
                required
                aria-label="Newsletter email"
              />
              <button type="submit" className="footer__newsletter-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; {new Date().getFullYear()} NexusCorp. All rights reserved.</span>
          <div className="footer__bottom-links">
            <a href="#" className="footer__bottom-link">Privacy Policy</a>
            <a href="#" className="footer__bottom-link">Terms of Service</a>
            <a href="#" className="footer__bottom-link">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
