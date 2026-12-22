import { Phone } from 'lucide-react'

export interface StickyCallButtonProps {
  label?: string
  href?: string
  onClick?: () => void
  ariaLabel?: string
  mobileOnly?: boolean
  className?: string
}

export function StickyCallButton({
  label = 'Call trade desk',
  href,
  onClick,
  ariaLabel,
  mobileOnly = false,
  className = '',
}: StickyCallButtonProps) {
  const visibilityClasses = mobileOnly ? 'inline-flex md:hidden' : 'inline-flex'

  const classes = [
    'fixed right-4 bottom-4 z-20 cursor-pointer items-center gap-2 rounded-full bg-trade px-4 py-3 text-xs font-bold text-white shadow-[0_10px_28px_rgba(21,51,41,0.28)] transition-all duration-150',
    'hover:-translate-y-0.5 hover:bg-trade-dark sm:right-5 sm:bottom-5 sm:px-5 sm:py-3.5 sm:text-[13px]',
    visibilityClasses,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (!href && onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel ?? label}
        className={classes}
      >
        <Phone size={16} aria-hidden="true" />
        <span>{label}</span>
      </button>
    )
  }

  if (!href) return null

  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel ?? label}
      className={classes}
    >
      <Phone size={16} aria-hidden="true" />
      <span>{label}</span>
    </a>
  )
}
