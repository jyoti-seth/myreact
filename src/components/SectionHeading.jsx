export default function SectionHeading({
  label,
  title,
  subtitle,
  center = false,
  light = false,
}) {
  return (
    <div className={`section-heading${center ? ' section-heading--center' : ''}`}>
      {label && (
        <p className={`label${light ? ' label--light' : ''}`}>{label}</p>
      )}
      <h2 className="display-md" style={{ color: light ? '#fff' : undefined }}>
        {title}
      </h2>
      {subtitle && (
        <p className="subheading" style={{ color: light ? 'rgba(255,255,255,0.6)' : undefined }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
