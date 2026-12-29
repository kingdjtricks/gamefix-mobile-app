import { useEffect, useMemo, useState } from 'react'
import { PLATFORM_BY_ID, type PlatformId } from '../lib/platforms'
import { getPlatformUrl, readClientContext } from '../lib/routing'
import { openExternalUrl } from '../lib/nativeBridge'
import { useAppState } from '../state/AppState'

export function PlatformWebView({ platformId }: { platformId: PlatformId }) {
  const platform = PLATFORM_BY_ID[platformId]
  const { nativePlatform, storeBuild } = useAppState()
  const [viewportWidth, setViewportWidth] = useState(() => (typeof window === 'undefined' ? 390 : window.innerWidth))
  const [loaded, setLoaded] = useState(false)
  const [timedOut, setTimedOut] = useState(false)

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const url = useMemo(() => {
    const client = readClientContext({
      viewportWidth,
      isNative: nativePlatform,
    })
    return getPlatformUrl(platformId, { ...client, nativeStoreBuild: storeBuild })
  }, [platformId, viewportWidth, nativePlatform, storeBuild])

  useEffect(() => {
    setLoaded(false)
    setTimedOut(false)
    const timer = window.setTimeout(() => setTimedOut(true), 8000)
    return () => window.clearTimeout(timer)
  }, [url])

  return (
    <section className="platform-frame" aria-label={`${platform.title} live site`}>
      <div className="platform-toolbar">
        <div>
          <strong>{platform.title}</strong>
          <span>{url.replace('https://', '')}</span>
        </div>
        <button type="button" className="ghost-btn" onClick={() => void openExternalUrl(url)}>
          Open
        </button>
      </div>
      {!loaded && (
        <div className="platform-loading">
          <img src={platform.logo} alt="" />
          <p>Loading {platform.domain}…</p>
        </div>
      )}
      <iframe
        key={url}
        className={loaded ? 'platform-iframe is-ready' : 'platform-iframe'}
        title={`${platform.title} live mobile site`}
        src={url}
        referrerPolicy="no-referrer-when-downgrade"
        allow="clipboard-read; clipboard-write; fullscreen; payment"
        onLoad={() => setLoaded(true)}
      />
      {timedOut && !loaded && (
        <div className="platform-fallback">
          <img src={platform.logo} alt="" />
          <h2>{platform.title}</h2>
          <p>
            The live {platform.domain} site is wrapped by the GameFix native shell. If this preview cannot embed the
            page, open it directly. Native iOS and Android builds load the same URL in the Capacitor WebView.
          </p>
          <button type="button" className="primary-btn" onClick={() => void openExternalUrl(url)}>
            Open {platform.domain}
          </button>
        </div>
      )}
    </section>
  )
}
