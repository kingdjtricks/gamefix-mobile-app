import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { TabBar } from './TabBar'
import { TopBar } from './TopBar'
import { useAppState } from '../state/AppState'

export function ShellLayout() {
  const { session } = useAppState()
  const location = useLocation()
  const platformRoute = /^\/(bets|esports|games|gifts)$/.test(location.pathname)

  if (!session) return <Navigate to="/" replace />

  return (
    <div className={platformRoute ? 'app-shell is-platform' : 'app-shell'}>
      {!platformRoute && <TopBar />}
      <div className="app-body">
        <Outlet />
      </div>
      <TabBar />
    </div>
  )
}
