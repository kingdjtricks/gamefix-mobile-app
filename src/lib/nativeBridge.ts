import { Capacitor } from '@capacitor/core'
import { NATIVE_USER_AGENT_TOKEN } from './routing'

export function isNativePlatform(): boolean {
  try {
    return Capacitor.isNativePlatform()
  } catch {
    return false
  }
}

export function getNativePlatformName(): string {
  try {
    return Capacitor.getPlatform()
  } catch {
    return 'web'
  }
}

export function nativeUserAgent(): string {
  const current = typeof navigator === 'undefined' ? '' : navigator.userAgent
  if (current.includes('GameFixNative')) return current
  return `${current} ${NATIVE_USER_AGENT_TOKEN}`.trim()
}

export async function openExternalUrl(url: string): Promise<void> {
  if (isNativePlatform()) {
    const { Browser } = await import('@capacitor/browser')
    await Browser.open({ url })
    return
  }
  window.open(url, '_blank', 'noopener,noreferrer')
}

export async function initNativeChrome(): Promise<void> {
  if (!isNativePlatform()) return

  try {
    const { StatusBar, Style } = await import('@capacitor/status-bar')
    await StatusBar.setStyle({ style: Style.Dark })
    await StatusBar.setBackgroundColor({ color: '#0B0B0F' })
  } catch {
    // Status bar plugin is optional in browser preview.
  }

  try {
    const { SplashScreen } = await import('@capacitor/splash-screen')
    await SplashScreen.hide()
  } catch {
    // Splash plugin is optional in browser preview.
  }
}
