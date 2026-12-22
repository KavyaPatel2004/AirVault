import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Button } from './Button'
import { Logo } from './Logo'
import type { NavLinkItem } from './types'

export interface HeaderProps {
  navLinks: NavLinkItem[]
  brandName?: string
  logoHref?: string
  secondaryActionLabel?: string
  onSecondaryAction?: () => void
  ctaLabel?: string
  ctaHref?: string
  onCtaClick?: () => void
}

export function Header({
  navLinks,
  brandName = 'AirVault',
  logoHref = '#home',
  secondaryActionLabel = 'Trade account',
  onSecondaryAction,
  ctaLabel = 'Get trade access',
  ctaHref,
  onCtaClick,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-30 border-b border-[#e8eef0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] w-full max-w-[1160px] items-center justify-between gap-4 px-4 sm:px-6 md:h-[76px]">
        <Logo brandName={brandName} href={logoHref} />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex lg:gap-9"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-semibold text-[#536171] transition-colors duration-150 hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2.5 sm:gap-4 lg:ml-0 lg:gap-5">
          {secondaryActionLabel && onSecondaryAction && (
            <button
              type="button"
              onClick={() => {
                closeMenu()
                onSecondaryAction()
              }}
              className="hidden cursor-pointer border-0 bg-transparent p-0 text-[13px] font-semibold text-[#536171] transition-colors duration-150 hover:text-brand md:inline-flex"
            >
              {secondaryActionLabel}
            </button>
          )}

          {ctaLabel && (
            <Button
              label={ctaLabel}
              href={ctaHref}
              onClick={() => {
                closeMenu()
                onCtaClick?.()
              }}
              size="sm"
              rightIcon={<ArrowRight size={15} aria-hidden="true" className="hidden sm:inline" />}
              className="px-3 text-[11px] sm:min-h-[41px] sm:px-4 sm:text-[13px]"
            />
          )}

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-md border border-transparent bg-transparent text-navy transition-colors hover:bg-surface lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute inset-x-4 top-[62px] z-40 flex flex-col rounded-[10px] border border-[#e3ebe6] bg-white p-2 shadow-[0_18px_40px_rgba(25,57,45,0.14)] lg:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-md px-3.5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-surface hover:text-brand"
            >
              {link.label}
            </a>
          ))}

          {secondaryActionLabel && onSecondaryAction && (
            <button
              type="button"
              onClick={() => {
                closeMenu()
                onSecondaryAction()
              }}
              className="mt-1 cursor-pointer rounded-md border-t border-[#edf2ef] bg-transparent px-3.5 pt-3.5 pb-2.5 text-left text-sm font-semibold text-brand transition-colors hover:bg-surface"
            >
              {secondaryActionLabel}
            </button>
          )}
        </nav>
      )}
    </header>
  )
}
