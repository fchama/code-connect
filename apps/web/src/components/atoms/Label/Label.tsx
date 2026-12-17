import type { LabelHTMLAttributes } from 'react'

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement>

export function Label({ className = '', children, ...rest }: LabelProps) {
  return (
    <label className={`block text-lg text-text ${className}`} {...rest}>
      {children}
    </label>
  )
}
