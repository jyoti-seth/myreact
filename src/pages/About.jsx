import { Link } from 'react-router-dom';
import {
  FiArrowRight, FiEye, FiTarget, FiHeart,
  FiLinkedin, FiTwitter, FiGlobe,
  FiCheckCircle, FiUsers, FiAward, FiZap,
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

const MVV = [
  {
    icon: <FiTarget />,
    title: 'Our Mission',
    body: 'To empower organizations with the strategic clarity and operational capability needed to thrive in rapidly changing markets — delivering outcomes that endure beyond the engagement.',
  },
  {
    icon: <FiEye />,
    title: 'Our Vision',
    body: 'A world where every ambitious organization, regardless of size or geography, has access to the caliber of strategic insight that creates generational competitive advantage.',
  },
  {
    icon: <FiHeart />,
    title: 'Our Values',
    body: 'Integrity without compromise. Intellectual honesty even when uncomfortable. Client success as the only measure of our own. These are not aspirations — they are non-negotiables.',
  },
];

const VALUES = [
  { icon: <FiCheckCircle />, title: 'Radical Transparency', desc: 'We speak plainly, share findings fully, and never massage data to protect relationships.' },
  { icon: <FiZap />, title: 'Bias for Action', desc: 'Insights without execution are overhead. We build momentum from the first week on-site.' },
  { icon: <FiUsers />, title: 'Client-First Culture', desc: 'Every decision is tested against one question: does this serve our client\'s long-term interests?' },
  { icon: <FiAward />, title: 'Excellence as Standard', desc: 'We hold work to the standard we would be proud to present at the boardroom of any company on earth.' },
];

const TEAM = [
  {
    name: 'Alexandra Chen',
    role: 'CEO & Founder',
    bio: 'Former McKinsey Partner with 20+ years across tech, finance, and healthcare.',
    img: 'https://picsum.photos/seed/alex1/400/400',
  },
  {
    name: 'Marcus Williams',
    role: 'Chief Technology Officer',
    bio: 'Ex-Google engineering lead. Architect of enterprise transformation at scale.',
    img: 'https://picsum.photos/seed/marc2/400/400',
  },
  {
    name: 'Sarah Johnson',
    role: 'Head of Strategy',
    bio: 'Wharton MBA. Led $500M+ growth initiatives across North American markets.',
    img: 'https://picsum.photos/seed/sara3/400/400',
  },
  {
    name: 'David Kim',
    role: 'Lead Consultant',
    bio: 'Operational excellence specialist with deep expertise in Lean and Six Sigma.',
    img: 'https://picsum.photos/seed/dav4/400/400',
  },
];

const TIMELINE = [
  { year: '2015', title: 'NexusCorp Founded', desc: 'Alexandra Chen founded NexusCorp in New York with a team of 8 former Big 4 consultants, focused on mid-market strategy advisory.' },
  { year: '2017', title: 'International Expansion', desc: 'Opened offices in London, Singapore, and Dubai — growing to 60 professionals serving clients across 5 continents.' },
  { year: '2019', title: '100+ Enterprise Clients', desc: 'Crossed the milestone of 100 active enterprise clients, including our first Fortune 50 engagement with a global financial institution.' },
  { year: '2021', title: 'Digital Services Launch', desc: 'Launched our Digital Transformation practice, hiring 80+ engineers and product strategists to meet growing demand for end-to-end digitization.' },
  { year: '2023', title: 'Global Recognition Award', desc: 'Named one of the "Top 25 Most Innovative Consulting Firms" by Consulting Magazine for the second consecutive year.' },
  { year: '2025', title: '500+ Projects Completed', desc: 'Celebrated delivering 500 completed engagements with an industry-leading 98% client satisfaction score and $2B+ in documented client value.' },
];

export default function About() {
  return (
    <>
      <PageHero
        page="About Us"
        title="Built on trust. Driven by results."
        subtitle="Since 2015, NexusCorp has been the strategic partner of choice for organizations that refuse to accept the status quo."
      />

      {/* ── Company Story ─────────────────────────────────── */}
      <section className="section section--white" id="story">
        <div className="container">
          <div className="grid-2">
            <Reveal className="reveal-left">
              <div>
                <p className="label" style={{ marginBottom: '0.75rem' }}>Our Story</p>
                <h2 className="display-md" style={{ marginBottom: '1.5rem' }}>
                  From a boardroom idea to a global firm
                </h2>
                <p className="company-story__body">
                  NexusCorp was born out of a simple observation: too many smart organizations were stuck — not because they lacked ideas, but because they lacked the right frameworks, talent, and conviction to execute. Our founder, Alexandra Chen, left a senior partnership at McKinsey with one goal: to build a firm that would prioritize client outcomes over billable hours.
                </p>
                <p className="company-story__body">
                  Today, NexusCorp operates from 12 offices across four continents, serving companies from ambitious Series B startups to multi-billion-dollar enterprises. Our model is simple — we embed deeply, think rigorously, and measure everything.
                </p>
                <p className="company-story__body">
                  Every engagement is led by a senior principal who stays involved from kickoff to close. No bait-and-switch. No junior teams left to sink or swim. Just committed, experienced professionals focused on one thing: your success.
                </p>
                <Link to="/contact" className="btn btn--primary" style={{ marginTop: '1.5rem' }}>
                  Work With Us <FiArrowRight />
                </Link>
              </div>
            </Reveal>
            <Reveal className="reveal-right">
              <img
                src="https://picsum.photos/seed/story1/700/480"
                alt="NexusCorp founding team"
                className="company-story__img"
                loading="lazy"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Mission / Vision / Values ─────────────────────── */}
      <section className="section section--light">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="What Drives Us"
              title="Purpose, vision, and values"
              subtitle="The principles that have guided us from day one — and will continue to define every decision we make."
              center
            />
          </Reveal>
          <div className="grid-3">
            {MVV.map(({ icon, title, body }, i) => (
              <Reveal key={title} delay={(i + 1).toString()}>
                <div className="mvv-card">
                  <div className="mvv-card__icon" aria-hidden="true">{icon}</div>
                  <h3 className="mvv-card__title">{title}</h3>
                  <p className="mvv-card__body">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Values list */}
          <div className="grid-2" style={{ marginTop: '4rem', alignItems: 'start' }}>
            <Reveal className="reveal-left">
              <img
                src="https://picsum.photos/seed/values1/700/480"
                alt="NexusCorp values in action"
                className="company-story__img"
                loading="lazy"
              />
            </Reveal>
            <Reveal className="reveal-right">
              <p className="label" style={{ marginBottom: '0.75rem' }}>How We Operate</p>
              <h2 className="display-md" style={{ marginBottom: '0.5rem' }}>The principles that never bend</h2>
              <p className="subheading" style={{ marginBottom: '0.5rem' }}>
                Our culture is built around a few deeply held beliefs about what good consulting looks like.
              </p>
              <div className="values-list">
                {VALUES.map(({ icon, title, desc }) => (
                  <div key={title} className="value-item">
                    <div className="value-item__icon" aria-hidden="true">{icon}</div>
                    <div>
                      <p className="value-item__title">{title}</p>
                      <p className="value-item__desc">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Team ─────────────────────────────────────────── */}
      <section className="section section--white" id="team">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="The People"
              title="Meet the leadership team"
              subtitle="Experienced principals who've been on the front lines of transformation — and stay that way throughout every engagement."
              center
            />
          </Reveal>
          <div className="grid-4">
            {TEAM.map(({ name, role, bio, img }, i) => (
              <Reveal key={name} delay={(i + 1).toString()}>
                <article className="team-card">
                  <div className="team-card__image-wrapper">
                    <img src={img} alt={name} className="team-card__img" loading="lazy" />
                    <div className="team-card__overlay">
                      <a href="#" className="team-card__social" aria-label={`${name} on LinkedIn`}>
                        <FiLinkedin />
                      </a>
                      <a href="#" className="team-card__social" aria-label={`${name} on Twitter`}>
                        <FiTwitter />
                      </a>
                      <a href="#" className="team-card__social" aria-label={`${name} website`}>
                        <FiGlobe />
                      </a>
                    </div>
                  </div>
                  <div className="team-card__body">
                    <p className="team-card__name">{name}</p>
                    <p className="team-card__role">{role}</p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--slate-500)', marginTop: '0.625rem', lineHeight: 1.6 }}>
                      {bio}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ─────────────────────────────────────── */}
      <section className="section section--dark" id="timeline">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <Reveal className="reveal-left">
              <SectionHeading
                label="Our Journey"
                title="A decade of milestones"
                subtitle="From a small advisory firm to a globally recognized powerhouse — every step shaped by the clients who trusted us to lead."
                light
              />
              <div style={{ marginTop: '1.5rem', padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
                  "Building NexusCorp has been the most challenging and rewarding experience of my career. Every milestone in this timeline represents not just our growth, but the growth of every client who trusted us with their ambitions."
                </p>
                <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--white)', marginTop: '1rem' }}>
                  — Alexandra Chen, CEO & Founder
                </p>
              </div>
            </Reveal>

            <Reveal className="reveal-right">
              <div className="timeline">
                {TIMELINE.map(({ year, title, desc }) => (
                  <div key={year} className="timeline__item">
                    <div className="timeline__dot" />
                    <p className="timeline__year">{year}</p>
                    <p className="timeline__title">{title}</p>
                    <p className="timeline__desc">{desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="cta-banner">
        <div className="cta-banner__glow" aria-hidden="true" />
        <div className="container">
          <div className="cta-banner__inner">
            <Reveal>
              <p className="label label--light" style={{ marginBottom: '1rem' }}>Join our client list</p>
              <h2 className="display-lg cta-banner__title">
                Ready to write your<br />next chapter?
              </h2>
              <p className="cta-banner__subtitle">
                Every great transformation begins with a conversation. Let's talk about where you are and where you want to be.
              </p>
              <div className="cta-banner__actions">
                <Link to="/contact" className="btn btn--primary btn--lg">
                  Get in Touch <FiArrowRight />
                </Link>
                <Link to="/services" className="btn btn--outline-light btn--lg">
                  View Services
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
