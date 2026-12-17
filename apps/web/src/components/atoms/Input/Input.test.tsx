import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Input } from './Input'

describe('Input', () => {
  it('forwards props and accepts typing', async () => {
    render(<Input aria-label="Usuário" placeholder="usuario123" />)

    const input = screen.getByRole('textbox', { name: 'Usuário' })
    expect(input).toHaveAttribute('placeholder', 'usuario123')

    await userEvent.type(input, 'ana')
    expect(input).toHaveValue('ana')
  })
})
