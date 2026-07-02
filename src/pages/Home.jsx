import { Link } from 'react-router-dom';
import {
  FiArrowRight, FiPlay,
  FiTrendingUp, FiCpu, FiBarChart2, FiUsers,
  FiAward, FiShield, FiGlobe, FiRefreshCw,
  FiStar,
  FiTarget, FiCheckCircle, FiZap, FiLayers,
} from 'react-icons/fi';
import { useInView } from '../hooks/useInView';
import { useCountUp } from '../hooks/useCountUp';
import SectionHeading from '../components/SectionHeading';

/* ── Stat counter item ──────────────────────────────────── */
function StatItem({ value, suffix, label }) {
  const [ref, inView] = useInView();
  const count = useCountUp(value, 2200, inView);
  return (
    <div className="stats-section__item" ref={ref}>
      <div className="stats-section__number">
        {count}<span className="stats-section__suffix">{suffix}</span>
      </div>
      <p className="stats-section__label">{label}</p>
    </div>
  );
}

/* ── Services data ──────────────────────────────────────── */
const SERVICES = [
  {
    icon: <FiTrendingUp />,
    title: 'Business Strategy',
    desc: 'Data-driven strategic frameworks that align your vision with measurable growth outcomes.',
  },
  {
    icon: <FiCpu />,
    title: 'Digital Transformation',
    desc: 'End-to-end digital overhauls that modernize operations and unlock competitive advantage.',
  },
  {
    icon: <FiBarChart2 />,
    title: 'Market Analytics',
    desc: 'Actionable intelligence derived from advanced analytics, forecasting, and market research.',
  },
  {
    icon: <FiUsers />,
    title: 'Leadership Development',
    desc: 'Executive coaching and leadership programs that build high-performing, resilient teams.',
  },
  {
    icon: <FiRefreshCw />,
    title: 'Operations Optimization',
    desc: 'Lean process redesign that eliminates waste, reduces cost, and accelerates delivery.',
  },
  {
    icon: <FiLayers />,
    title: 'Technology Solutions',
    desc: 'Scalable technology architecture designed for enterprise performance and long-term scale.',
  },
];

/* ── Why Choose Us data ─────────────────────────────────── */
const WHY_US = [
  {
    icon: <FiAward />,
    title: 'Proven Track Record',
    desc: 'Over 500 successful engagements across 40+ industries. Our results speak louder than promises.',
    num: '01',
  },
  {
    icon: <FiTarget />,
    title: 'Results-First Approach',
    desc: 'We define success metrics upfront and hold ourselves accountable to every milestone.',
    num: '02',
  },
  {
    icon: <FiShield />,
    title: 'Trusted by Enterprises',
    desc: 'Fortune 500 companies and scaling startups alike rely on our discretion, expertise, and integrity.',
    num: '03',
  },
  {
    icon: <FiGlobe />,
    title: 'Global Reach, Local Insight',
    desc: 'Offices across 12 countries with cultural fluency that unlocks opportunities in every market.',
    num: '04',
  },
];

/* ── Testimonials data ──────────────────────────────────── */
const TESTIMONIALS = [
  {
    text: 'NexusCorp transformed our digital operations in 18 months. Revenue grew 42% while we cut operational costs by nearly a third. An exceptional partner.',
    name: 'James Miller',
    role: 'CEO, TechVenture Inc.',
    avatar: 'https://picsum.photos/seed/james/80/80',
  },
  {
    text: 'Their strategic insights were a turning point for GlobalMart\'s expansion into Southeast Asia. Precise, culturally informed, and deeply analytical.',
    name: 'Maria Santos',
    role: 'COO, GlobalMart',
    avatar: 'https://picsum.photos/seed/maria/80/80',
  },
  {
    text: 'Outstanding ROI from day one. NexusCorp\'s approach to leadership development changed how our executive team makes decisions under pressure.',
    name: 'Robert Chang',
    role: 'Founder, StartupBridge',
    avatar: 'https://picsum.photos/seed/robert/80/80',
  },
];

/* ── Client logos data ──────────────────────────────────── */
const CLIENTS = [
  { name: 'Stellarex', icon: <FiZap /> },
  { name: 'VertexCo', icon: <FiLayers /> },
  { name: 'Meridian', icon: <FiGlobe /> },
  { name: 'Orbis AG', icon: <FiTarget /> },
  { name: 'Pinnacle', icon: <FiAward /> },
  { name: 'CoreAxis', icon: <FiBarChart2 /> },
  { name: 'Luminary', icon: <FiStar /> },
];

/* ── Reveal wrapper ─────────────────────────────────────── */
function Reveal({ children, className = 'reveal', delay = '' }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`${className}${delay ? ` reveal-delay-${delay}` : ''}${inView ? ' visible' : ''}`}>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero__grid-overlay" aria-hidden="true" />
        <div className="hero__glow-1" aria-hidden="true" />
        <div className="hero__glow-2" aria-hidden="true" />

        <div className="container">
          <div className="hero__inner">
            <div className="hero__content">
              <div className="hero__label">
                <FiZap aria-hidden="true" />
                Trusted by 150+ enterprises worldwide
              </div>
              <h1 className="display-xl hero__title">
                We Build the<br />
                Future of <span className="hero__title-highlight">Business</span>
              </h1>
              <p className="hero__description">
                NexusCorp partners with ambitious organizations to deliver strategy, digital transformation, and technology solutions that create measurable, lasting impact.
              </p>
              <div className="hero__actions">
                <Link to="/contact" className="btn btn--primary btn--lg">
                  Start Your Journey <FiArrowRight />
                </Link>
                <Link to="/about" className="btn btn--outline-light btn--lg">
                  <FiPlay style={{ fontSize: '0.875rem' }} /> Our Story
                </Link>
              </div>

              <div className="hero__stats">
                {[
                  { num: '11+', label: 'Years of Excellence' },
                  { num: '500+', label: 'Projects Delivered' },
                  { num: '150+', label: 'Enterprise Clients' },
                  { num: '98%', label: 'Client Satisfaction' },
                ].map(({ num, label }) => (
                  <div key={label} className="hero__stat-item">
                    <div className="hero__stat-number">{num}</div>
                    <div className="hero__stat-label">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero__visual" aria-hidden="true">
              <div className="hero__image-wrapper">
                <img
                  src="https://picsum.photos/seed/corporate1/800/640"
                  alt="NexusCorp team in action"
                  className="hero__image"
                  loading="eager"
                />
              </div>
              <div className="hero__float-card hero__float-card--1">
                <p className="hero__float-card-label">Revenue Growth</p>
                <p className="hero__float-card-value">+42%</p>
                <p className="hero__float-card-sub">Average client increase</p>
              </div>
              <div className="hero__float-card hero__float-card--2">
                <p className="hero__float-card-label">Project Success</p>
                <p className="hero__float-card-value">98.2%</p>
                <p className="hero__float-card-sub">On-time delivery rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── About Preview ────────────────────────────────── */}
      <section className="section section--white">
        <div className="container">
          <div className="grid-2">
            <Reveal className="reveal-left">
              <div className="about-preview__content">
                <p className="label">Who We Are</p>
                <h2 className="display-md" style={{ margin: '0.75rem 0 1.25rem' }}>
                  A decade of transforming ambition into achievement
                </h2>
                <p className="about-preview__body">
                  Founded in 2015, NexusCorp has grown from a boutique consultancy into a globally recognized firm. We combine rigorous analytical thinking with a human-centered approach to deliver transformations that stick — not just for quarters, but for decades.
                </p>
                <p className="about-preview__body">
                  Our team of 200+ strategists, engineers, and industry specialists operates at the intersection of business acumen and technological innovation, ensuring every engagement is shaped by both vision and execution capacity.
                </p>

                <div className="about-preview__metrics">
                  {[
                    { num: '200+', label: 'Expert Consultants' },
                    { num: '12', label: 'Global Offices' },
                    { num: '40+', label: 'Industries Served' },
                    { num: '$2B+', label: 'Value Created' },
                  ].map(({ num, label }) => (
                    <div key={label} className="about-preview__metric">
                      <div className="about-preview__metric-number">{num}</div>
                      <div className="about-preview__metric-label">{label}</div>
                    </div>
                  ))}
                </div>

                <Link to="/about" className="btn btn--outline" style={{ marginTop: '0.5rem' }}>
                  Our Full Story <FiArrowRight />
                </Link>
              </div>
            </Reveal>

            <Reveal className="reveal-right">
              <div className="about-preview__image">
                <img
                  src="https://picsum.photos/seed/office2/700/520"
                  alt="Our headquarters"
                  className="about-preview__img"
                  loading="lazy"
                />
                <div className="about-preview__badge">
                  <div className="about-preview__badge-num">11</div>
                  <div className="about-preview__badge-text">Years of<br />Excellence</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────── */}
      <section className="section section--light">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="What We Do"
              title="Services built for scale"
              subtitle="From strategic planning to full-scale digital transformation, our services are designed to move organizations from where they are to where they need to be."
              center
            />
          </Reveal>
          <div className="grid-3">
            {SERVICES.map(({ icon, title, desc }, i) => (
              <Reveal key={title} delay={((i % 3) + 1).toString()}>
                <div className="service-card">
                  <div className="service-card__icon" aria-hidden="true">{icon}</div>
                  <h3 className="service-card__title">{title}</h3>
                  <p className="service-card__desc">{desc}</p>
                  <Link to="/services" className="service-card__link">
                    Learn more <FiArrowRight />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────── */}
      <section className="section section--dark">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <Reveal className="reveal-left">
              <SectionHeading
                label="Why NexusCorp"
                title="The difference is in how we think"
                subtitle="We don't just deliver reports — we embed with your teams, challenge assumptions, and drive change from the inside out."
                light
              />
              <Link to="/about" className="btn btn--outline-light" style={{ marginTop: '0.5rem' }}>
                Meet Our Team <FiArrowRight />
              </Link>
            </Reveal>

            <div className="why-us__grid">
              {WHY_US.map(({ icon, title, desc, num }, i) => (
                <Reveal key={title} delay={(i + 1).toString()}>
                  <div className="why-us__card">
                    <span className="why-us__number" aria-hidden="true">{num}</span>
                    <div className="why-us__icon" aria-hidden="true">{icon}</div>
                    <h3 className="why-us__title">{title}</h3>
                    <p className="why-us__desc">{desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────── */}
      <section className="stats-section section">
        <span className="stats-section__bg-num stats-section__bg-num--1" aria-hidden="true">10</span>
        <span className="stats-section__bg-num stats-section__bg-num--2" aria-hidden="true">+</span>
        <div className="container">
          <div className="stats-section__grid">
            <StatItem value={500} suffix="+" label="Projects Completed" />
            <StatItem value={150} suffix="+" label="Enterprise Clients" />
            <StatItem value={42} suffix="%" label="Avg. Revenue Uplift" />
            <StatItem value={98} suffix="%" label="Client Retention Rate" />
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────── */}
      <section className="section section--white">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="Client Stories"
              title="What our clients say"
              subtitle="The measure of our success is the success of the organizations we serve."
              center
            />
          </Reveal>
          <div className="grid-3">
            {TESTIMONIALS.map(({ text, name, role, avatar }, i) => (
              <Reveal key={name} delay={(i + 1).toString()}>
                <article className="testimonial-card">
                  <div className="testimonial-card__quote-icon" aria-hidden="true">"</div>
                  <div className="testimonial-card__stars" aria-label="5 stars">
                    {Array(5).fill(null).map((_, j) => <FiStar key={j} style={{ fill: 'currentColor' }} />)}
                  </div>
                  <p className="testimonial-card__text">{text}</p>
                  <div className="testimonial-card__author">
                    <img src={avatar} alt={name} className="testimonial-card__avatar" loading="lazy" />
                    <div>
                      <p className="testimonial-card__name">{name}</p>
                      <p className="testimonial-card__role">{role}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Clients ──────────────────────────────────────── */}
      <section className="section section--light" style={{ paddingTop: '3.5rem', paddingBottom: '3.5rem' }}>
        <div className="container">
          <Reveal>
            <p className="label" style={{ textAlign: 'center', marginBottom: '2rem' }}>
              Trusted by industry leaders
            </p>
          </Reveal>
          <Reveal>
            <div className="clients__row">
              {CLIENTS.map(({ name, icon }) => (
                <div key={name} className="clients__item">
                  <span className="clients__item-icon" aria-hidden="true">{icon}</span>
                  {name}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="cta-banner">
        <div className="cta-banner__glow" aria-hidden="true" />
        <div className="container">
          <div className="cta-banner__inner">
            <Reveal>
              <p className="label label--light" style={{ marginBottom: '1rem' }}>Ready to begin?</p>
              <h2 className="display-lg cta-banner__title">
                Let's build something<br />remarkable together
              </h2>
              <p className="cta-banner__subtitle">
                Schedule a complimentary strategy session with our senior consultants and discover the growth levers hidden within your business.
              </p>
              <div className="cta-banner__actions">
                <Link to="/contact" className="btn btn--primary btn--lg">
                  Book a Strategy Call <FiArrowRight />
                </Link>
                <Link to="/services" className="btn btn--outline-light btn--lg">
                  Explore Services
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
