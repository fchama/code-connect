import { ClipboardIcon } from '../../components/atoms/icons'
import { AuthSwitchPrompt } from '../../components/molecules/AuthSwitchPrompt'
import { LoginForm, type LoginFormValues } from '../../components/organisms/LoginForm'
import { SocialLogin, type SocialProvider } from '../../components/organisms/SocialLogin'
import { AuthTemplate } from '../../components/templates/AuthTemplate'

export function LoginPage() {
  // TODO: replace with the API auth call once the backend exposes it.
  function handleLogin({ login, remember }: LoginFormValues) {
    console.info('login', { login, remember })
  }

  // TODO: start the OAuth flow for the chosen provider.
  function handleSocialLogin(provider: SocialProvider) {
    console.info('social login', provider)
  }

  return (
    <AuthTemplate
      bannerSrc="/banner-login.png"
      bannerAlt="Desenvolvedora sorrindo em frente ao computador"
      title="Login"
      subtitle="Boas-vindas! Faça seu login."
    >
      <LoginForm onSubmit={handleLogin} />
      <SocialLogin onSelect={handleSocialLogin} />
      <AuthSwitchPrompt
        question="Ainda não tem conta?"
        linkText="Crie seu cadastro!"
        to="/signup"
        icon={<ClipboardIcon />}
      />
    </AuthTemplate>
  )
}
