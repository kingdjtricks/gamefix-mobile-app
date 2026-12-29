import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CrestCarousel } from '../components/CrestCarousel'
import { PLATFORMS } from '../lib/platforms'
import { signInWithApple } from '../lib/appleSignIn'
import { useAppState } from '../state/AppState'

export function LandingScreen() {
  const navigate = useNavigate()
  const { signIn } = useAppState()
  const [appleNote, setAppleNote] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const enterPreview = () => {
    signIn({
      displayName: 'GameFix Preview',
      emailOrUsername: 'preview',
      method: 'preview',
    })
    navigate('/home')
  }

  const handleApple = async () => {
    setBusy(true)
    setAppleNote(null)
    try {
      const result = await signInWithApple()
      signIn({
        displayName: result.displayName,
        emailOrUsername: result.email || result.user,
        method: 'apple',
      })
      navigate('/home')
    } catch (error) {
      const message = error instanceof Error ? error.message : ''
      if (message === 'APPLE_SIGN_IN_UNCONFIGURED') {
        setAppleNote(
          'Sign in with Apple is wired for the iOS Capacitor build. Mensa Apple credentials can be added later. Use Preview the app or GameFix ID to inspect the shell now.',
        )
      } else {
        setAppleNote('Apple Sign-In could not be completed. Use GameFix ID or Preview the app to continue.')
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="landing">
      <h1 className="landing-wordmark">
        <img
          src="/gamefix-wordmark-800.png"
          srcSet="/gamefix-wordmark-800.png 800w, /gamefix-wordmark.png 1600w"
          sizes="(min-width: 900px) 520px, 88vw"
          alt="GameFix"
        />
      </h1>
      <CrestCarousel />
      <p className="tagline">One App. Every GameFix Platform.</p>

      <div className="shield-grid">
        {PLATFORMS.map((platform) => (
          <article key={platform.id} className="shield-card">
            <img src={platform.logo} alt={platform.title} />
            <strong>{platform.shortName}</strong>
            <span>{platform.domain}</span>
          </article>
        ))}
      </div>

      <button type="button" className="apple-btn" onClick={() => void handleApple()} disabled={busy}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M16.7 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.2-2.6-.1 0-2.4-.9-2.4-3.9ZM14.8 6.3c.6-.8 1.1-1.9.9-3-1 .1-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.2-.5 2.9-1.4Z" />
        </svg>
        Sign in with Apple
      </button>

      <Link to="/signin" className="primary-btn continue-btn">
        Continue with GameFix ID
        <small>Email or Username</small>
      </Link>

      <p className="create-row">
        New here? <Link to="/create">Create a GameFix ID</Link>
      </p>

      <button type="button" className="preview-btn" onClick={enterPreview}>
        Preview the app
      </button>

      {appleNote && <p className="inline-note">{appleNote}</p>}

      <p className="legal-footer">Play responsibly • Informational sports analytics & entertainment</p>
    </main>
  )
}
