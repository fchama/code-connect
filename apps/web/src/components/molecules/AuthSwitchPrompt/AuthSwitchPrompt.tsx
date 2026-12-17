import type { ReactNode } from 'react'
import { TextLink } from '../../atoms/TextLink'

export type AuthSwitchPromptProps = {
  question: string
  linkText: string
  to: string
  icon?: ReactNode
}

export function AuthSwitchPrompt({ question, linkText, to, icon }: AuthSwitchPromptProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <p className="text-sm text-text">{question}</p>
      <TextLink to={to} variant="accent" icon={icon}>
        {linkText}
      </TextLink>
    </div>
  )
}
