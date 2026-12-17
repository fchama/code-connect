import type { InputHTMLAttributes } from 'react'

export type InputProps = InputHTMLAttributes<HTMLInputElement>

export function Input({ className = '', ...rest }: InputProps) {
  return (
    <input
      className={`w-full rounded bg-input px-4 py-2 text-base text-surface placeholder:text-surface/80 focus:outline-2 focus:outline-offset-2 focus:outline-accent ${className}`}
      {...rest}
    />
  )
}
