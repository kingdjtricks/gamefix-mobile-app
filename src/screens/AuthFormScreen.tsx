import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppState'

interface AuthFormScreenProps {
  mode: 'signin' | 'create'
}

export function AuthFormScreen({ mode }: AuthFormScreenProps) {
  const navigate = useNavigate()
  const { signIn } = useAppState()
  const [identity, setIdentity] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = identity.trim()
    if (!trimmed || password.trim().length < 4) {
      setError('Enter an email or username and a password with at least 4 characters.')
      return
    }
    signIn({
      displayName: trimmed.includes('@') ? trimmed.split('@')[0] : trimmed,
      emailOrUsername: trimmed,
      method: 'gamefix',
    })
    navigate('/home')
  }

  return (
    <main className="auth-screen">
      <img
        className="auth-logo"
        src="/gamefix-wordmark-800.png"
        srcSet="/gamefix-wordmark-800.png 800w, /gamefix-wordmark.png 1600w"
        sizes="(min-width: 900px) 420px, 84vw"
        alt="GameFix"
      />
      <h1>{mode === 'signin' ? 'Continue with GameFix ID' : 'Create a GameFix ID'}</h1>
      <p className="auth-lead">
        Esports login accepts username or email. Bets, Games, and Gifts currently sign in with email on each live site.
      </p>
      <form onSubmit={onSubmit} className="auth-form">
        <label>
          Email or Username
          <input
            value={identity}
            onChange={(event) => setIdentity(event.target.value)}
            autoComplete="username"
            placeholder="Email or Username"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
            placeholder="Password"
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" className="primary-btn">
          {mode === 'signin' ? 'Sign in' : 'Create GameFix ID'}
        </button>
      </form>
      <p className="create-row">
        {mode === 'signin' ? (
          <>
            New here? <Link to="/create">Create a GameFix ID</Link>
          </>
        ) : (
          <>
            Already have an ID? <Link to="/signin">Continue with GameFix ID</Link>
          </>
        )}
      </p>
      <Link to="/" className="text-link">
        Back to landing
      </Link>
      <p className="legal-footer">Play responsibly • Informational sports analytics & entertainment</p>
    </main>
  )
}
