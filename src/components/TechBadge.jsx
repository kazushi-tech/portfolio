export default function TechBadge({ label, size = 'sm' }) {
  return (
    <span className={size === 'lg' ? 'tech-badge-lg' : 'tech-badge'}>
      {label}
    </span>
  )
}
