import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { TextLink } from './TextLink'

describe('TextLink', () => {
  it('renders a router link to the given path', () => {
    render(
      <MemoryRouter>
        <TextLink to="/signup" variant="accent">
          Crie seu cadastro!
        </TextLink>
      </MemoryRouter>,
    )

    const link = screen.getByRole('link', { name: 'Crie seu cadastro!' })
    expect(link).toHaveAttribute('href', '/signup')
    expect(link).toHaveClass('text-accent')
  })
})
