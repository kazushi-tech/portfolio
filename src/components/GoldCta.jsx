export default function GoldCta({ children, href, variant = 'gold', ...props }) {
  const cls = variant === 'gold' ? 'btn-gold' : 'btn-ghost'

  if (href) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
