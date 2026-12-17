import type { ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

export type TextLinkVariant = 'underline' | 'accent'

export type TextLinkProps = LinkProps & {
  variant?: TextLinkVariant
  icon?: ReactNode
}

const variantClasses: Record<TextLinkVariant, string> = {
  underline: 'text-sm text-text underline underline-offset-2 hover:text-accent',
  accent: 'text-lg text-accent hover:underline',
}

export function TextLink({
  variant = 'underline',
  icon,
  className = '',
  children,
  ...rest
}: TextLinkProps) {
  return (
    <Link
      className={`inline-flex items-center gap-3 ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {children}
      {icon}
    </Link>
  )
}
