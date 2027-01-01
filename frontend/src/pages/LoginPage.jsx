import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Show, SignIn, UserButton, useUser } from '@clerk/react'
import loginIllustration from '../images/loginPageImage.png'
import './LoginPage.css'

const LoginPage = () => {
  const navigate = useNavigate()
  const { isLoaded, isSignedIn } = useUser()

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      navigate('/home', { replace: true })
    }
  }, [isLoaded, isSignedIn, navigate])

  return (
    <main className="login-page">
      <section className="login-visual" aria-label="TalentFind illustration">
        <div className="brand"><span className="brand-mark"></span><span>TalentFind</span></div>
        <img src={loginIllustration} alt="Person working at a desk" />
      </section>

      <section className="login-panel">
        <div className="login-content">
          <Show when="signed-out">
            <h1>Welcome to TalentFind !!</h1>
            <p className="login-subtitle">An Embedded professional/ leadership development Platform</p>
            <SignIn
              routing="hash"
              forceRedirectUrl="/home"
              appearance={{
                elements: {
                  rootBox: 'clerk-login-root',
                  card: 'clerk-login-card',
                  headerTitle: 'clerk-login-hidden',
                  headerSubtitle: 'clerk-login-hidden',
                  socialButtonsBlockButton: 'clerk-login-social',
                  formFieldInput: 'clerk-login-input',
                  formButtonPrimary: 'clerk-login-submit',
                  footerActionLink: 'clerk-login-link',
                },
              }}
            />
          </Show>
          <Show when="signed-in">
            <div className="signed-in-user"><p>You’re signed in.</p><UserButton /></div>
          </Show>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
