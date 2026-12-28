import { NavLink } from 'react-router-dom'
import { PLATFORMS } from '../lib/platforms'

const ICONS: Record<string, string> = {
  bets: 'M4 18V8m5 10V4m5 14v-7m5 7V10',
  esports: 'M8 14a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm8 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8ZM7 10h2m6 0h2M8 12h0',
  games: 'M7 9h10a4 4 0 0 1 0 8H7a4 4 0 0 1 0-8Zm2 4h2m-1-1v2m6-1h.01M16 13h.01',
  gifts: 'M4 10h16v10H4V10Zm8 0v10M4 10l3-4h4l1 4m8 0-3-4h-4l-1 4',
}

export function TabBar() {
  return (
    <nav className="tab-bar" aria-label="GameFix platforms">
      {PLATFORMS.map((platform) => (
        <NavLink
          key={platform.id}
          to={`/${platform.id}`}
          className={({ isActive }) => (isActive ? 'tab-item is-active' : 'tab-item')}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={ICONS[platform.id]} />
          </svg>
          <span>{platform.shortName}</span>
        </NavLink>
      ))}
    </nav>
  )
}
