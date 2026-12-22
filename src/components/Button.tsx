import type { ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps {
  label?: string
  children?: ReactNode
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  disabled?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  className?: string
  ariaLabel?: string
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-brand text-white shadow-[0_7px_16px_rgba(37,103,127,0.18)] hover:bg-brand-dark hover:shadow-[0_10px_22px_rgba(37,103,127,0.24)]',
  secondary:
    'border-[#dce5e8] bg-white text-navy hover:border-[#c6d6db] hover:bg-[#f8fbfb]',
  outline:
    'border-brand/40 bg-transparent text-brand hover:border-brand hover:bg-brand/5',
  text:
    'min-h-8 border-transparent bg-transparent px-0 text-brand shadow-none hover:translate-y-0 hover:text-brand-dark',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] gap-2 px-3.5 text-xs',
  md: 'min-h-[46px] gap-2.5 px-5 text-[13px]',
  lg: 'min-h-[52px] gap-3 px-6 text-sm',
}

export function Button({
  label,
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className = '',
  ariaLabel,
}: ButtonProps) {
  const isText = variant === 'text'
  const baseClasses = [
    'inline-flex cursor-pointer items-center justify-center rounded-[7px] border font-bold transition-all duration-150',
    'hover:-translate-y-0.5 active:translate-y-0',
    'disabled:pointer-events-none disabled:opacity-55',
    variantClasses[variant],
    isText ? 'gap-2 text-[13px]' : sizeClasses[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {leftIcon}
      {children ?? label}
      {rightIcon}
    </>
  )

  if (href && !disabled) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={baseClasses}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={baseClasses}
    >
      {content}
    </button>
  )
}
