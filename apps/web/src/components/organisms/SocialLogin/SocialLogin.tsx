import { Divider } from '../../atoms/Divider'
import { SocialLoginButton } from '../../molecules/SocialLoginButton'

export type SocialProvider = 'github' | 'google'

const providers: { id: SocialProvider; label: string; iconSrc: string }[] = [
  { id: 'github', label: 'Github', iconSrc: '/github.svg' },
  { id: 'google', label: 'Gmail', iconSrc: '/gmail.svg' },
]

export type SocialLoginProps = {
  onSelect: (provider: SocialProvider) => void
  title?: string
}

export function SocialLogin({ onSelect, title = 'ou entre com outras contas' }: SocialLoginProps) {
  return (
    <section aria-label={title} className="flex flex-col items-center gap-3">
      <Divider className="w-full">{title}</Divider>
      <ul className="flex gap-6">
        {providers.map((provider) => (
          <li key={provider.id}>
            <SocialLoginButton
              iconSrc={provider.iconSrc}
              label={provider.label}
              onClick={() => onSelect(provider.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
