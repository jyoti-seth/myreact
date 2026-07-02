import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight, FiPlus,
  FiTrendingUp, FiCpu, FiBarChart2, FiUsers, FiRefreshCw, FiLayers,
  FiCheckCircle, FiClock, FiDollarSign, FiTarget, FiZap, FiShield,
  FiAward, FiGlobe,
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

const SERVICES = [
  {
    icon: <FiTrendingUp />,
    title: 'Business Strategy Consulting',
    desc: 'Comprehensive strategic planning, competitive positioning, and growth frameworks built on deep market intelligence. We define your north star and architect the path to reach it.',
    tags: ['Growth Strategy', 'Market Entry', 'M&A Advisory'],
  },
  {
    icon: <FiCpu />,
    title: 'Digital Transformation',
    desc: 'Full-scope digital overhauls that modernize legacy infrastructure, digitize operations, and embed innovation capabilities into your organization\'s core.',
    tags: ['Process Digitization', 'Cloud Migration', 'AI Integration'],
  },
  {
    icon: <FiLayers />,
    title: 'Technology Solutions',
    desc: 'Scalable enterprise architecture, custom software development, and technology ecosystems designed to support growth at any volume.',
    tags: ['Enterprise Architecture', 'Custom Development', 'Systems Integration'],
  },
  {
    icon: <FiBarChart2 />,
    title: 'Market Research & Analytics',
    desc: 'Advanced analytics, competitive intelligence, and consumer research that turns data into decisive strategic action.',
    tags: ['Market Sizing', 'Consumer Insights', 'Predictive Analytics'],
  },
  {
    icon: <FiRefreshCw />,
    title: 'Operations Optimization',
    desc: 'Lean methodology, process reengineering, and organizational design that eliminates friction and accelerates velocity across every function.',
    tags: ['Process Redesign', 'Lean Six Sigma', 'Cost Reduction'],
  },
  {
    icon: <FiUsers />,
    title: 'Leadership Development',
    desc: 'Bespoke executive coaching, leadership programs, and organizational development designed to build the bench strength your future demands.',
    tags: ['Executive Coaching', 'Team Development', 'Change Management'],
  },
];

const BENEFITS = [
  { icon: <FiCheckCircle />, title: 'Measurable Outcomes', desc: 'Every engagement is anchored to KPIs agreed upon before day one.' },
  { icon: <FiClock />, title: 'Fast Time-to-Value', desc: 'Quick-win identification in week one. Structural improvements by month three.' },
  { icon: <FiDollarSign />, title: 'Strong ROI', desc: 'Clients average 4.8x return on their NexusCorp investment within 24 months.' },
  { icon: <FiTarget />, title: 'Precision Targeting', desc: 'Solutions scoped to your exact situation — no off-the-shelf playbooks.' },
  { icon: <FiShield />, title: 'Risk Mitigation', desc: 'Structured risk management built into every phase of delivery.' },
  { icon: <FiZap />, title: 'Execution Speed', desc: 'Senior-led teams move with urgency and accountability at every stage.' },
  { icon: <FiGlobe />, title: 'Global Perspective', desc: 'Local expertise backed by cross-industry, cross-geography pattern recognition.' },
  { icon: <FiAward />, title: 'Sustained Impact', desc: 'We build internal capability so our impact outlasts our engagement.' },
];

const FAQS = [
  {
    q: 'What industries do you serve?',
    a: 'NexusCorp operates across 40+ industries including financial services, technology, healthcare, retail, manufacturing, energy, and professional services. Our cross-sector experience allows us to bring best practices from adjacent industries that in-house teams rarely encounter.',
  },
  {
    q: 'How long does a typical engagement take?',
    a: 'Engagement length varies by scope. Strategy assessments typically run 6–12 weeks. Full transformation programs typically span 6–18 months. We design delivery timelines collaboratively to align with your business cycles and objectives.',
  },
  {
    q: 'How is your pricing structured?',
    a: 'We offer three commercial models: fixed-fee project engagements, a monthly retainer model for ongoing advisory, and a hybrid model with a fixed base plus performance incentives tied to agreed outcomes. We recommend the structure best suited to the nature of your engagement.',
  },
  {
    q: 'Do you offer ongoing support after project completion?',
    a: 'Yes. Most clients transition to our Advisory Retainer after an initial engagement. This provides continued access to senior principals, quarterly strategic reviews, and on-demand support. Approximately 70% of NexusCorp engagements extend or renew.',
  },
  {
    q: 'How do you measure the success of an engagement?',
    a: 'We define success metrics jointly at the outset and track them throughout. Typical metrics include revenue impact, cost reduction, operational KPIs, and satisfaction scores. We publish our performance data annually and have maintained a 98% satisfaction rate since 2018.',
  },
  {
    q: 'Who leads day-to-day on our engagement?',
    a: 'Every engagement is led by a Principal or Managing Director who remains actively involved from kickoff through close. We do not delegate leadership to junior staff. Your senior point of contact is also your primary delivery lead.',
  },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button
        className={`faq-item__question${open ? ' open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {q}
        <FiPlus className="faq-item__icon" aria-hidden="true" />
      </button>
      <div className={`faq-item__answer${open ? ' open' : ''}`} aria-hidden={!open}>
        <p className="faq-item__answer-inner">{a}</p>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <>
      <PageHero
        page="Services"
        title="What we do best"
        subtitle="Six practice areas. One commitment: to deliver measurable results that transform how your organization competes and performs."
      />

      {/* ── Services Grid ─────────────────────────────────── */}
      <section className="section section--light">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="Our Practice Areas"
              title="End-to-end transformation capabilities"
              subtitle="From strategy to execution — every service is anchored by senior expertise and a relentless focus on your outcomes."
              center
            />
          </Reveal>
          <div className="grid-3">
            {SERVICES.map(({ icon, title, desc, tags }, i) => (
              <Reveal key={title} delay={((i % 3) + 1).toString()}>
                <div className="services-grid__card">
                  <div className="services-grid__icon" aria-hidden="true">{icon}</div>
                  <h3 className="services-grid__title">{title}</h3>
                  <p className="services-grid__desc">{desc}</p>
                  <div className="services-grid__tags">
                    {tags.map((tag) => (
                      <span key={tag} className="services-grid__tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits ─────────────────────────────────────── */}
      <section className="section section--dark">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <Reveal className="reveal-left">
              <SectionHeading
                label="Why It Works"
                title="The NexusCorp difference"
                subtitle="Working with us isn't just about getting a project done — it's about gaining a strategic advantage that compounds over time."
                light
              />
              <img
                src="https://picsum.photos/seed/team2/700/420"
                alt="NexusCorp consultants at work"
                style={{ borderRadius: 'var(--radius-lg)', width: '100%', height: '280px', objectFit: 'cover', marginTop: '1.5rem' }}
                loading="lazy"
              />
            </Reveal>
            <Reveal className="reveal-right">
              <div className="benefits-grid">
                {BENEFITS.map(({ icon, title, desc }, i) => (
                  <div key={title} className="benefit-item">
                    <div className="benefit-item__check" aria-hidden="true">{icon}</div>
                    <div>
                      <p className="benefit-item__title">{title}</p>
                      <p className="benefit-item__desc">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────── */}
      <section className="section section--white">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="How We Work"
              title="A structured path to results"
              subtitle="Our four-phase delivery model ensures every engagement progresses with clarity, accountability, and measurable momentum."
              center
            />
          </Reveal>
          <div className="grid-4">
            {[
              { step: '01', title: 'Discovery', desc: 'Deep diagnosis of your organization, market, and competitive landscape. No assumptions.' },
              { step: '02', title: 'Strategy Design', desc: 'Co-developed strategic roadmap with clear objectives, priorities, and success metrics.' },
              { step: '03', title: 'Execution', desc: 'Embedded delivery teams driving change alongside your people, week by week.' },
              { step: '04', title: 'Sustainability', desc: 'Knowledge transfer, capability building, and ongoing advisory to lock in gains.' },
            ].map(({ step, title, desc }, i) => (
              <Reveal key={step} delay={(i + 1).toString()}>
                <div style={{
                  padding: '2rem',
                  background: 'var(--slate-100)',
                  borderRadius: 'var(--radius)',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  <span style={{
                    position: 'absolute', top: '0.75rem', right: '1rem',
                    fontFamily: 'var(--font-display)', fontSize: '3.5rem',
                    fontWeight: 800, color: 'rgba(37,99,235,0.08)',
                    userSelect: 'none', lineHeight: 1,
                  }} aria-hidden="true">{step}</span>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Phase {step}
                  </p>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 700, color: 'var(--slate-800)', marginBottom: '0.5rem' }}>
                    {title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)', lineHeight: 1.7 }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section className="section section--light">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: '4rem' }}>
            <Reveal className="reveal-left">
              <SectionHeading
                label="FAQ"
                title="Questions we hear most often"
                subtitle="Straight answers about how we work, what to expect, and how we're different."
              />
              <div style={{ marginTop: '1.5rem', padding: '1.5rem 1.75rem', background: 'var(--white)', borderRadius: 'var(--radius)', borderLeft: '4px solid var(--color-accent)', boxShadow: 'var(--shadow-sm)' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--slate-800)', marginBottom: '0.5rem' }}>
                  Still have questions?
                </p>
                <p style={{ fontSize: '0.9375rem', color: 'var(--slate-500)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                  Our senior team is happy to answer any questions you have before starting an engagement.
                </p>
                <Link to="/contact" className="btn btn--primary btn--sm">
                  Talk to an Expert <FiArrowRight />
                </Link>
              </div>
            </Reveal>
            <Reveal className="reveal-right">
              <div className="faq-list">
                {FAQS.map(({ q, a }) => (
                  <FaqItem key={q} q={q} a={a} />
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
              <p className="label label--light" style={{ marginBottom: '1rem' }}>Start today</p>
              <h2 className="display-lg cta-banner__title">
                The right service, delivered<br />at the right time
              </h2>
              <p className="cta-banner__subtitle">
                Not sure which service fits your needs? Tell us where you're stuck and we'll recommend the engagement model that makes the most sense.
              </p>
              <div className="cta-banner__actions">
                <Link to="/contact" className="btn btn--primary btn--lg">
                  Request a Consultation <FiArrowRight />
                </Link>
                <Link to="/about" className="btn btn--outline-light btn--lg">
                  About NexusCorp
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
