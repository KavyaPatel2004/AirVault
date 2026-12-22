import { ArrowRight, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { Logo } from './Logo'
import type { NavLinkItem } from './types'

export interface FooterProps {
  navLinks?: NavLinkItem[]
  brandName?: string
  description?: string
  companyName?: string
  address?: string
  abn?: string
  phone?: string
  phoneHref?: string
  supportHref?: string
  supportLabel?: string
}

const currentYear = new Date().getFullYear()

const defaultNavLinks: NavLinkItem[] = [
  { label: 'Product range', href: '#products' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Delivery', href: '#delivery' },
]

export function Footer({
  navLinks = defaultNavLinks,
  brandName = 'AirVault',
  description = 'HVAC spare parts, air filtration media, compressors, fan motors, and refrigeration brassware for licensed Australian tradespeople.',
  companyName = 'Advanced Air Parts Pty Ltd',
  address = 'Guildford, NSW 2161, Australia',
  abn,
  phone,
  phoneHref,
  supportHref = '#contact',
  supportLabel = 'Trade support',
}: FooterProps) {

  return (
    <footer id="about" className="bg-forest pt-10 pb-20 text-[#bdc9c4] sm:pt-12 md:pb-0">
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.75fr_1.1fr_auto] lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo brandName={brandName} tone="light" />
            <p className="mt-3.5 max-w-[320px] text-xs leading-relaxed text-[#aebdb6]">
              {description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5">
            <h3 className="mb-1 text-xs font-bold tracking-wide text-white uppercase">
              Explore
            </h3>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-[#b5c3bd] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col items-start gap-2.5">
            <h3 className="mb-1 text-xs font-bold tracking-wide text-white uppercase">
              {companyName}
            </h3>
            <span className="inline-flex items-start gap-1.5 text-xs text-[#b5c3bd]">
              <MapPin size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-[#9ac5a5]" />
              {address}
            </span>
            {abn && <span className="text-xs font-medium text-[#d1ddd7]">{abn}</span>}
            <a
              href={supportHref}
              className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#a7ceae] transition-colors hover:text-white"
            >
              {supportLabel} <ArrowRight size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-start lg:items-end lg:self-center">
            {phone && phoneHref && (
              <a
                href={phoneHref}
                className="inline-flex items-center gap-2 rounded-[7px] border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-white/30 hover:bg-white/10"
              >
                <Phone size={15} aria-hidden="true" className="text-[#a7ceae]" />
                <span>{phone}</span>
              </a>
            )}
            <span className="text-[11px] text-[#91a49b]">Mon–Fri · Guildford Trade Counter</span>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-4 text-[11px] text-[#91a49b] sm:flex-row sm:items-center">
          <span>
            © {currentYear} {companyName}. All rights reserved.
            {abn && <> · {abn}</>}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={15} aria-hidden="true" className="text-[#9ac5a5]" />
            Trade supply for licensed professionals
          </span>
        </div>
      </div>
    </footer>
  )
}
