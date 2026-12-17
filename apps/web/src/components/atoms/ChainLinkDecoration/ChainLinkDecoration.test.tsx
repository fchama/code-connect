import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ChainLinkDecoration } from './ChainLinkDecoration'

describe('ChainLinkDecoration', () => {
  it('is hidden from assistive technology and accepts a className', () => {
    const { container } = render(<ChainLinkDecoration className="absolute" />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveClass('absolute')
  })
})
