import type { ReactNode } from 'react'

export type DividerProps = {
  children?: ReactNode
  className?: string
}

export function Divider({ children, className = '' }: DividerProps) {
  return (
    <div className={`flex items-center gap-4 text-text ${className}`}>
      <span aria-hidden="true" className="h-px flex-1 bg-text/60" />
      {children && <span className="text-sm">{children}</span>}
      <span aria-hidden="true" className="h-px flex-1 bg-text/60" />
    </div>
  )
}
