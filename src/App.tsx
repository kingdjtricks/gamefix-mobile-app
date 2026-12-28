import { Navigate, Route, Routes } from 'react-router-dom'
import { PlatformWebView } from './components/PlatformWebView'
import { ShellLayout } from './components/ShellLayout'
import { AuthFormScreen } from './screens/AuthFormScreen'
import { HomeHubScreen } from './screens/HomeHubScreen'
import { LandingScreen } from './screens/LandingScreen'
import { ProfileScreen } from './screens/ProfileScreen'
import { WalletScreen } from './screens/WalletScreen'
import { useAppState } from './state/AppState'

export default function App() {
  const { session } = useAppState()

  return (
    <Routes>
      <Route path="/" element={session ? <Navigate to="/home" replace /> : <LandingScreen />} />
      <Route path="/signin" element={session ? <Navigate to="/home" replace /> : <AuthFormScreen mode="signin" />} />
      <Route path="/create" element={session ? <Navigate to="/home" replace /> : <AuthFormScreen mode="create" />} />
      <Route element={<ShellLayout />}>
        <Route path="/home" element={<HomeHubScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/wallet" element={<WalletScreen />} />
        <Route path="/bets" element={<PlatformWebView platformId="bets" />} />
        <Route path="/esports" element={<PlatformWebView platformId="esports" />} />
        <Route path="/games" element={<PlatformWebView platformId="games" />} />
        <Route path="/gifts" element={<PlatformWebView platformId="gifts" />} />
      </Route>
      <Route path="*" element={<Navigate to={session ? '/home' : '/'} replace />} />
    </Routes>
  )
}
