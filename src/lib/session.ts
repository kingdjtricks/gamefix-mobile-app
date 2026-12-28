export type SignInMethod = 'apple' | 'gamefix' | 'preview'

export interface GameFixSession {
  id: string
  displayName: string
  emailOrUsername: string
  method: SignInMethod
  xp: number
  vipTier: string
  createdAt: string
}

const SESSION_KEY = 'gamefix.session'
const STORE_PREVIEW_KEY = 'gamefix.previewStoreBuild'
const PUSH_KEY = 'gamefix.pushNotifications'
const DELETED_KEY = 'gamefix.accountDeleted'

export const SAMPLE_XP = 2450
export const SAMPLE_VIP_TIER = 'VIP Tier'

function canUseStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function readSession(): GameFixSession | null {
  if (!canUseStorage()) return null
  const raw = window.localStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as GameFixSession
  } catch {
    return null
  }
}

export function writeSession(session: GameFixSession): void {
  if (!canUseStorage()) return
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  window.localStorage.removeItem(DELETED_KEY)
}

export function clearSession(): void {
  if (!canUseStorage()) return
  window.localStorage.removeItem(SESSION_KEY)
}

export function createSession(input: {
  displayName: string
  emailOrUsername: string
  method: SignInMethod
}): GameFixSession {
  return {
    id: `gfx_${Math.random().toString(36).slice(2, 10)}`,
    displayName: input.displayName,
    emailOrUsername: input.emailOrUsername,
    method: input.method,
    xp: SAMPLE_XP,
    vipTier: SAMPLE_VIP_TIER,
    createdAt: new Date().toISOString(),
  }
}

export function readPreviewStoreBuild(): boolean {
  if (!canUseStorage()) return false
  return window.localStorage.getItem(STORE_PREVIEW_KEY) === '1'
}

export function writePreviewStoreBuild(enabled: boolean): void {
  if (!canUseStorage()) return
  if (enabled) window.localStorage.setItem(STORE_PREVIEW_KEY, '1')
  else window.localStorage.removeItem(STORE_PREVIEW_KEY)
}

export function readPushEnabled(): boolean {
  if (!canUseStorage()) return true
  const raw = window.localStorage.getItem(PUSH_KEY)
  return raw === null ? true : raw === '1'
}

export function writePushEnabled(enabled: boolean): void {
  if (!canUseStorage()) return
  window.localStorage.setItem(PUSH_KEY, enabled ? '1' : '0')
}

export function markAccountDeleted(): void {
  if (!canUseStorage()) return
  window.localStorage.setItem(DELETED_KEY, '1')
  clearSession()
  window.localStorage.removeItem(PUSH_KEY)
}

export function wasAccountDeleted(): boolean {
  if (!canUseStorage()) return false
  return window.localStorage.getItem(DELETED_KEY) === '1'
}
