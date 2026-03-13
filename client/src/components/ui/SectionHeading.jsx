export default function SectionHeading({ label, title, subtitle, className = '' }) {
  return (
    <div className={`mb-14 ${className}`}>
      {label && (
        <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">
          {label}
        </p>
      )}
      <h2 className="text-3xl font-semibold text-text-primary tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-text-secondary max-w-xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
