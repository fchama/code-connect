import { AuthSwitchPrompt } from '../../components/molecules/AuthSwitchPrompt'
import { AuthTemplate } from '../../components/templates/AuthTemplate'

// Placeholder: the signup form is not implemented yet.
export function SignupPage() {
  return (
    <AuthTemplate
      bannerSrc="/banner-signup.png"
      bannerAlt="Desenvolvedora concentrada em frente ao notebook"
      title="Cadastro"
      subtitle="Em breve você poderá criar sua conta por aqui."
    >
      <AuthSwitchPrompt question="Já tem conta?" linkText="Faça seu login!" to="/login" />
    </AuthTemplate>
  )
}
