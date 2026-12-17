import type { FormEvent } from 'react'
import { Button } from '../../atoms/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { ArrowRightIcon } from '../../atoms/icons'
import { TextLink } from '../../atoms/TextLink'
import { FormField } from '../../molecules/FormField'

export type LoginFormValues = {
  login: string
  password: string
  remember: boolean
}

export type LoginFormProps = {
  onSubmit: (values: LoginFormValues) => void
  forgotPasswordPath?: string
}

export function LoginForm({ onSubmit, forgotPasswordPath = '/forgot-password' }: LoginFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onSubmit({
      login: String(data.get('login') ?? ''),
      password: String(data.get('password') ?? ''),
      remember: data.get('remember') === 'on',
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FormField
        label="Email ou usuário"
        name="login"
        placeholder="usuario123"
        autoComplete="username"
        required
      />
      <div className="flex flex-col gap-2">
        <FormField
          label="Senha"
          name="password"
          type="password"
          placeholder="******"
          autoComplete="current-password"
          required
        />
        <div className="flex items-center justify-between">
          <Checkbox label="Lembrar-me" name="remember" />
          <TextLink to={forgotPasswordPath}>Esqueci a senha</TextLink>
        </div>
      </div>
      <Button type="submit" fullWidth icon={<ArrowRightIcon />} className="mt-4">
        Login
      </Button>
    </form>
  )
}
