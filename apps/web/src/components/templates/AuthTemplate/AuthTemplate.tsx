import type { ReactNode } from 'react'
import { ChainLinkDecoration } from '../../atoms/ChainLinkDecoration'

export type AuthTemplateProps = {
  bannerSrc: string
  bannerAlt: string
  title: string
  subtitle?: string
  children: ReactNode
}

/** Shared layout for the auth pages (login, signup): banner on the left, content on the right. */
export function AuthTemplate({ bannerSrc, bannerAlt, title, subtitle, children }: AuthTemplateProps) {
  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-page px-4 py-10">
      <ChainLinkDecoration className="absolute -top-10 left-[7%] w-[26rem] max-md:hidden" />
      <ChainLinkDecoration className="absolute right-[7%] -bottom-32 w-[26rem] max-md:hidden" />

      <main className="relative z-10 flex w-full max-w-5xl gap-16 rounded-4xl bg-surface p-6 md:px-20 md:py-14">
        <img
          src={bannerSrc}
          alt={bannerAlt}
          className="hidden w-[26rem] shrink-0 object-cover md:block"
        />
        <div className="flex w-full max-w-xs flex-col gap-8 max-md:mx-auto max-md:max-w-sm">
          <header className="flex flex-col gap-8">
            <h1 className="text-3xl font-semibold text-text">{title}</h1>
            {subtitle && <p className="text-xl text-text">{subtitle}</p>}
          </header>
          {children}
        </div>
      </main>
    </div>
  )
}
