import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';

export default function PageHero({ title, subtitle, page }) {
  return (
    <section className="page-hero">
      <div className="page-hero__grid-overlay" aria-hidden="true" />
      <div className="page-hero__glow" aria-hidden="true" />
      <div className="container">
        <div className="page-hero__breadcrumb" aria-label="Breadcrumb">
          <Link to="/" style={{ color: 'inherit', transition: 'color 0.2s' }}>Home</Link>
          <FiChevronRight className="page-hero__breadcrumb-sep" />
          <span className="page-hero__breadcrumb-current">{page}</span>
        </div>
        <h1 className="display-lg page-hero__title">{title}</h1>
        {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}
