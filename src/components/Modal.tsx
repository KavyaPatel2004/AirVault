import { useEffect, useId } from 'react'
import type { ReactNode } from 'react'
import { X } from 'lucide-react'

export type ModalSize = 'sm' | 'md' | 'lg'

export interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  eyebrow?: string
  icon?: ReactNode
  size?: ModalSize
  closeLabel?: string
  children: ReactNode
  footer?: ReactNode
}

const sizeClasses: Record<ModalSize, string> = {
  sm: 'max-w-[400px]',
  md: 'max-w-[480px]',
  lg: 'max-w-[600px]',
}

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  icon,
  size = 'md',
  closeLabel = 'Close dialog',
  children,
  footer,
}: ModalProps) {
  const titleId = useId()

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[#112727]/50 p-4 backdrop-blur-[4px] sm:p-6"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative w-full rounded-[14px] border border-[#e9eeeb] bg-white p-6 shadow-[0_28px_80px_rgba(10,32,31,0.24)] sm:p-8 ${sizeClasses[size]}`}
      >
        <button
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
          className="absolute top-3.5 right-3.5 grid h-9 w-9 cursor-pointer place-items-center rounded-full border-0 bg-[#f1f5f2] text-[#697870] transition-colors hover:bg-[#e3ebe6] hover:text-navy"
        >
          <X size={19} aria-hidden="true" />
        </button>

        {icon && (
          <span className="grid h-12 w-12 place-items-center rounded-[10px] bg-[#eaf3ed] text-trade">
            {icon}
          </span>
        )}

        {eyebrow && (
          <p className="mt-5 mb-0 text-[10px] font-extrabold tracking-[0.9px] text-[#5b8c76] uppercase">
            {eyebrow}
          </p>
        )}

        <h2
          id={titleId}
          className={`mb-2.5 pr-8 text-2xl leading-tight font-bold tracking-tight text-navy sm:text-[26px] ${
            eyebrow ? 'mt-2' : icon ? 'mt-4' : 'mt-0'
          }`}
        >
          {title}
        </h2>

        <div className="text-[13px] leading-relaxed text-[#64736d]">
          {children}
        </div>

        {footer && (
          <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            {footer}
          </div>
        )}
      </section>
    </div>
  )
}
