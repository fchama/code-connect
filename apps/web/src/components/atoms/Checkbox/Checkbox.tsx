import { useId, type InputHTMLAttributes } from 'react'

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string
}

export function Checkbox({ label, id, className = '', ...rest }: CheckboxProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="relative inline-flex size-6 shrink-0">
        <input
          id={inputId}
          type="checkbox"
          className="peer size-6 cursor-pointer appearance-none rounded border border-accent bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          {...rest}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute inset-0 hidden p-1 text-accent peer-checked:block"
        >
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      <label htmlFor={inputId} className="cursor-pointer text-sm text-input">
        {label}
      </label>
    </div>
  )
}
