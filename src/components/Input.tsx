import { useId } from 'react'
import type { ReactNode } from 'react'

export type InputType = 'text' | 'search' | 'email' | 'tel' | 'password' | 'number'

export interface InputProps {
  label: string
  value: string
  onChange: (value: string) => void
  type?: InputType
  id?: string
  name?: string
  placeholder?: string
  helperText?: string
  error?: string
  required?: boolean
  disabled?: boolean
  hideLabel?: boolean
  icon?: ReactNode
  autoComplete?: string
  className?: string
  inputClassName?: string
}

export function Input({
  label,
  value,
  onChange,
  type = 'text',
  id,
  name,
  placeholder,
  helperText,
  error,
  required = false,
  disabled = false,
  hideLabel = false,
  icon,
  autoComplete,
  className = '',
  inputClassName = '',
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const hasMessage = Boolean(error || helperText)

  const borderClasses = error
    ? 'border-red-400 focus-within:border-red-500 focus-within:ring-3 focus-within:ring-red-500/15'
    : 'border-[#dce5e2] focus-within:border-brand focus-within:ring-3 focus-within:ring-brand/15'

  return (
    <div className={`flex flex-col gap-1.5 ${className}`.trim()}>
      <label
        htmlFor={inputId}
        className={
          hideLabel
            ? 'sr-only'
            : 'text-xs font-semibold tracking-wide text-navy'
        }
      >
        {label}
        {required && !hideLabel && (
          <span className="ml-0.5 text-red-600" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div
        className={`flex h-11 w-full items-center gap-2.5 rounded-[7px] border bg-white px-3 transition-all duration-150 ${borderClasses} ${
          disabled ? 'cursor-not-allowed bg-slate-50 opacity-70' : ''
        }`.trim()}
      >
        {icon && (
          <span className="shrink-0 text-[#869790]" aria-hidden="true">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={hasMessage ? messageId : undefined}
          className={`w-full min-w-0 border-0 bg-transparent text-[13px] text-navy placeholder:text-[#92a09a] focus:outline-none disabled:cursor-not-allowed ${inputClassName}`.trim()}
        />
      </div>

      {hasMessage && (
        <p
          id={messageId}
          role={error ? 'alert' : undefined}
          className={`m-0 text-[11px] leading-snug ${
            error ? 'font-medium text-red-600' : 'text-[#6c7d76]'
          }`}
        >
          {error || helperText}
        </p>
      )}
    </div>
  )
}
