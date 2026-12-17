import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { LoginPage } from './LoginPage'

describe('LoginPage', () => {
  it('renders the login form, social login and signup link', () => {
    render(<RouterProvider router={createMemoryRouter([{ path: '/', element: <LoginPage /> }])} />)

    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute('href', '/signup')
  })

  it('navigates to the signup page', async () => {
    const router = createMemoryRouter([
      { path: '/login', element: <LoginPage /> },
      { path: '/signup', element: <p>signup</p> },
    ], { initialEntries: ['/login'] })
    render(<RouterProvider router={router} />)

    await userEvent.click(screen.getByRole('link', { name: 'Crie seu cadastro!' }))

    expect(screen.getByText('signup')).toBeInTheDocument()
  })
})
