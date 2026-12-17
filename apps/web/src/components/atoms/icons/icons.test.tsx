import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ArrowRightIcon } from './ArrowRightIcon'
import { ClipboardIcon } from './ClipboardIcon'

describe('icons', () => {
  it.each([
    ['ArrowRightIcon', ArrowRightIcon],
    ['ClipboardIcon', ClipboardIcon],
  ])('%s renders a decorative svg that accepts props', (_, Icon) => {
    const { container } = render(<Icon className="text-accent" />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveClass('text-accent')
  })
})
