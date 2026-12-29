import { Link, Navigate } from 'react-router-dom'
import { shouldShowWallet } from '../lib/storeCompliance'
import { useAppState } from '../state/AppState'

export function WalletScreen() {
  const { session, storeBuild } = useAppState()

  if (!session) return <Navigate to="/" replace />
  if (!shouldShowWallet(storeBuild)) return <Navigate to="/profile" replace />

  return (
    <main className="wallet-screen">
      <p className="eyebrow">WALLET</p>
      <span className="web-only-pill">Web only</span>
      <p className="wallet-lock">Separate authenticated screen. Requires sign in.</p>
      <section className="wallet-card">
        <span>GAMEFIX WALLET • BDC BALANCE</span>
        <strong>•••• BDC</strong>
        <p>Placeholder • balance hidden in mockup. Available on Web — gamefixbets.com / account page.</p>
      </section>
      <h2>Recent credits</h2>
      <ul className="credit-list">
        <li>
          <span>Activity bonus</span>
          <strong>•• BDC</strong>
        </li>
        <li>
          <span>Gifts reward</span>
          <strong>•• BDC</strong>
        </li>
        <li>
          <span>Referral</span>
          <strong>•• BDC</strong>
        </li>
      </ul>
      <p className="store-note">
        Hidden in store builds. Apple App Store and Google Play builds do not show this screen, gated by
        Capacitor.isNativePlatform().
      </p>
      <Link to="/profile" className="text-link">
        Back to Profile
      </Link>
    </main>
  )
}
