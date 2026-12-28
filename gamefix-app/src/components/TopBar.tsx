import { Link } from 'react-router-dom'
import { useAppState } from '../state/AppState'

export function TopBar() {
  const { session } = useAppState()
  if (!session) return null

  return (
    <header className="top-bar">
      <Link to="/home" className="top-brand" aria-label="GameFix Home Hub">
        <img src="/logos/gamefix-bets-logo.png" alt="" />
        <span>
          GAME<span>FIX</span>
        </span>
      </Link>
      <div className="top-meta">
        <div className="xp-badge" aria-label={`Shared XP ${session.xp}, ${session.vipTier}`}>
          <span>XP: {session.xp.toLocaleString()}</span>
          <strong>{session.vipTier}</strong>
        </div>
        <Link to="/profile" className="avatar-btn" aria-label="Open shared profile">
          {session.displayName.slice(0, 1).toUpperCase()}
        </Link>
      </div>
    </header>
  )
}
