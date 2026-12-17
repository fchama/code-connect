import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { FormField } from './FormField'

describe('FormField', () => {
  it('associates the label with its input and forwards input props', async () => {
    render(<FormField label="Email ou usuário" name="login" placeholder="usuario123" required />)

    const input = screen.getByLabelText('Email ou usuário')
    expect(input).toHaveAttribute('name', 'login')
    expect(input).toHaveAttribute('placeholder', 'usuario123')
    expect(input).toBeRequired()

    await userEvent.type(input, 'ana')
    expect(input).toHaveValue('ana')
  })
})
