import { Wind } from 'lucide-react'

export interface LogoProps {
  brandName?: string
  href?: string
  tone?: 'dark' | 'light'
  className?: string
}

export function Logo({
  brandName = 'AirVault',
  href = '#home',
  tone = 'dark',
  className = '',
}: LogoProps) {
  const textColor = tone === 'light' ? 'text-white' : 'text-navy'

  return (
    <a
      href={href}
      aria-label={`${brandName} home`}
      className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[20px] font-extrabold tracking-tight sm:text-[22px] ${textColor} ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="grid h-9 w-9 place-items-center rounded-[10px_10px_10px_3px] bg-brand text-white shadow-sm"
      >
        <Wind size={21} strokeWidth={2.5} />
      </span>
      <span>
        {brandName}
        <span className="text-accent">.</span>
      </span>
    </a>
  )
}
