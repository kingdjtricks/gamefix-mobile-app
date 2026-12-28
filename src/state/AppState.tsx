import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { isNativePlatform } from '../lib/nativeBridge'
import {
  clearSession,
  createSession,
  markAccountDeleted,
  readPreviewStoreBuild,
  readPushEnabled,
  readSession,
  writePreviewStoreBuild,
  writePushEnabled,
  writeSession,
  type GameFixSession,
  type SignInMethod,
} from '../lib/session'
import { isNativeStoreBuild } from '../lib/storeCompliance'

interface AppStateValue {
  session: GameFixSession | null
  nativePlatform: boolean
  previewStoreBuild: boolean
  storeBuild: boolean
  pushEnabled: boolean
  signIn: (input: { displayName: string; emailOrUsername: string; method: SignInMethod }) => void
  signOut: () => void
  deleteAccount: () => void
  setPreviewStoreBuild: (enabled: boolean) => void
  setPushEnabled: (enabled: boolean) => void
}

const AppStateContext = createContext<AppStateValue | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<GameFixSession | null>(() => readSession())
  const [previewStoreBuild, setPreviewStoreBuildState] = useState(() => readPreviewStoreBuild())
  const [pushEnabled, setPushEnabledState] = useState(() => readPushEnabled())
  const nativePlatform = isNativePlatform()
  const isProduction = import.meta.env.PROD

  const storeBuild = isNativeStoreBuild({
    isNativePlatform: nativePlatform,
    previewStoreBuild,
    isProduction,
  })

  useEffect(() => {
    document.documentElement.dataset.storeBuild = storeBuild ? '1' : '0'
    document.documentElement.dataset.native = nativePlatform ? '1' : '0'
  }, [storeBuild, nativePlatform])

  const value = useMemo<AppStateValue>(
    () => ({
      session,
      nativePlatform,
      previewStoreBuild,
      storeBuild,
      pushEnabled,
      signIn: (input) => {
        const next = createSession(input)
        writeSession(next)
        setSession(next)
      },
      signOut: () => {
        clearSession()
        setSession(null)
      },
      deleteAccount: () => {
        markAccountDeleted()
        setSession(null)
        setPushEnabledState(true)
      },
      setPreviewStoreBuild: (enabled) => {
        writePreviewStoreBuild(enabled)
        setPreviewStoreBuildState(enabled)
      },
      setPushEnabled: (enabled) => {
        writePushEnabled(enabled)
        setPushEnabledState(enabled)
      },
    }),
    [session, nativePlatform, previewStoreBuild, storeBuild, pushEnabled],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState(): AppStateValue {
  const value = useContext(AppStateContext)
  if (!value) throw new Error('useAppState must be used within AppStateProvider')
  return value
}
