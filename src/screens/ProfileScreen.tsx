import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DeleteAccountDialog } from '../components/DeleteAccountDialog'
import { PLATFORMS } from '../lib/platforms'
import { isNativePlatform } from '../lib/nativeBridge'
import { shouldShowWallet } from '../lib/storeCompliance'
import { useAppState } from '../state/AppState'

export function ProfileScreen() {
  const navigate = useNavigate()
  const { session, storeBuild, pushEnabled, setPushEnabled, previewStoreBuild, setPreviewStoreBuild, signOut, deleteAccount } =
    useAppState()
  const [confirmDelete, setConfirmDelete] = useState(false)
  const showWallet = shouldShowWallet(storeBuild)
  const showDevToggle = !import.meta.env.PROD && !isNativePlatform()

  if (!session) return null

  const togglePush = async () => {
    const next = !pushEnabled
    setPushEnabled(next)
    if (!next) return
    try {
      if (isNativePlatform()) {
        const { PushNotifications } = await import('@capacitor/push-notifications')
        await PushNotifications.requestPermissions()
      } else if ('Notification' in window) {
        await Notification.requestPermission()
      }
    } catch {
      // Permission prompts can be declined; the toggle still stores the preference.
    }
  }

  return (
    <main className="profile-screen">
      <p className="eyebrow">PROFILE</p>
      <section className="profile-id-card">
        <div className="avatar-lg">{session.displayName.slice(0, 1).toUpperCase()}</div>
        <div>
          <strong>GameFix ID</strong>
          <span>{session.emailOrUsername} • synced across all 4 platforms</span>
        </div>
        <em>{session.vipTier}</em>
      </section>

      <section className="xp-card">
        <div className="xp-card-head">
          <span>XP & VIP Tier</span>
          <strong>XP: {session.xp.toLocaleString()}</strong>
        </div>
        <div className="xp-meter" aria-hidden="true">
          <span style={{ width: '62%' }} />
        </div>
        <p>Non-monetary rank • shared across Bets, Esports, Games & Gifts</p>
      </section>

      {showWallet ? (
        <Link to="/wallet" className="wallet-link">
          <span>Wallet & BDC balance</span>
          <small>Web only • separate authenticated screen</small>
          <strong>Web only</strong>
        </Link>
      ) : (
        <p className="store-note">Wallet, crypto, and BDC balances stay hidden in Apple and Google store builds.</p>
      )}

      <h2>Linked Platforms</h2>
      <ul className="linked-list">
        {PLATFORMS.map((platform) => (
          <li key={platform.id}>
            <img src={platform.logo} alt="" />
            <div>
              <strong>{platform.title}</strong>
              <span>{platform.domain}</span>
            </div>
            <em>Linked</em>
          </li>
        ))}
      </ul>

      <h2>Settings & Legal</h2>
      <div className="settings-list">
        <button type="button" className="settings-row" onClick={() => void togglePush()}>
          <span>Push Notifications</span>
          <i className={pushEnabled ? 'toggle is-on' : 'toggle'} />
        </button>
        <a className="settings-row" href="https://www.gamefixbets.com/privacy" target="_blank" rel="noreferrer">
          <span>Privacy Policy</span>
        </a>
        <a className="settings-row" href="https://www.gamefixbets.com/terms" target="_blank" rel="noreferrer">
          <span>Terms of Service</span>
        </a>
        <a className="settings-row" href="https://gamefixesports.com/support" target="_blank" rel="noreferrer">
          <span>Support • Mensa Investments Inc.</span>
        </a>
        {showDevToggle && (
          <button type="button" className="settings-row" onClick={() => setPreviewStoreBuild(!previewStoreBuild)}>
            <span>Preview store-build compliance</span>
            <i className={previewStoreBuild ? 'toggle is-on' : 'toggle'} />
          </button>
        )}
      </div>

      <button type="button" className="delete-btn" onClick={() => setConfirmDelete(true)}>
        Delete Account
        <small>Permanent • in-app</small>
      </button>
      <p className="legal-footer">Play responsibly • Informational sports analytics & entertainment</p>

      <button type="button" className="text-link signout-btn" onClick={() => { signOut(); navigate('/') }}>
        Sign out
      </button>

      <DeleteAccountDialog
        open={confirmDelete}
        onCancel={() => setConfirmDelete(false)}
        onConfirm={() => {
          deleteAccount()
          setConfirmDelete(false)
          navigate('/')
        }}
      />
    </main>
  )
}
