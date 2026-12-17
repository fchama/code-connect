import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthTemplate } from './AuthTemplate'

describe('AuthTemplate', () => {
  it('renders the banner, heading, subtitle and content', () => {
    render(
      <AuthTemplate
        bannerSrc="/banner-login.png"
        bannerAlt="Pessoa programando"
        title="Login"
        subtitle="Boas-vindas! Faça seu login."
      >
        <p>conteúdo</p>
      </AuthTemplate>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByText('Boas-vindas! Faça seu login.')).toBeInTheDocument()
    expect(screen.getByAltText('Pessoa programando')).toHaveAttribute('src', '/banner-login.png')
    expect(screen.getByText('conteúdo')).toBeInTheDocument()
  })
})
