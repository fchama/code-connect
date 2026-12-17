export type SocialLoginButtonProps = {
  iconSrc: string
  label: string
  onClick?: () => void
}

export function SocialLoginButton({ iconSrc, label, onClick }: SocialLoginButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex cursor-pointer flex-col items-center gap-1 rounded-md p-1 text-xs text-text transition hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
    >
      <img src={iconSrc} alt="" aria-hidden="true" className="size-8" />
      {label}
    </button>
  )
}
