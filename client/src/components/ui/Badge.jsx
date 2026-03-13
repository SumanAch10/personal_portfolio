export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`
        inline-block font-mono text-xs px-2.5 py-1
        bg-surface-2 text-text-secondary
        border border-[#2a2a2a] rounded
        ${className}
      `}
    >
      {children}
    </span>
  )
}
