import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('renders its label and icon, and calls onClick', async () => {
    const onClick = vi.fn()
    render(
      <Button icon={<span data-testid="icon" />} onClick={onClick}>
        Login
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Login' })
    expect(button).toHaveAttribute('type', 'button')
    expect(screen.getByTestId('icon')).toBeInTheDocument()

    await userEvent.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('stretches when fullWidth is set', () => {
    render(<Button fullWidth>Login</Button>)
    expect(screen.getByRole('button')).toHaveClass('w-full')
  })
})
