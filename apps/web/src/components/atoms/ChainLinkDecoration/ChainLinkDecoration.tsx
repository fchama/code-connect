export type ChainLinkDecorationProps = {
  className?: string
}

/** Decorative interlocked links drawn in the page background. */
export function ChainLinkDecoration({ className = '' }: ChainLinkDecorationProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 440 520"
      fill="none"
      stroke="currentColor"
      strokeWidth="46"
      className={`pointer-events-none text-decor ${className}`}
    >
      <rect x="23" y="143" width="204" height="354" rx="102" />
      <rect x="213" y="23" width="204" height="354" rx="102" />
    </svg>
  )
}
