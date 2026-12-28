import { isNativePlatform } from './nativeBridge'

export interface AppleSignInResult {
  user: string
  email: string | null
  displayName: string
}

const APPLE_CLIENT_ID = import.meta.env.VITE_APPLE_CLIENT_ID as string | undefined
const APPLE_REDIRECT_URI = import.meta.env.VITE_APPLE_REDIRECT_URI as string | undefined

export function appleSignInConfigured(): boolean {
  return Boolean(APPLE_CLIENT_ID && APPLE_REDIRECT_URI)
}

export async function signInWithApple(): Promise<AppleSignInResult> {
  const clientId = APPLE_CLIENT_ID || 'ca.mensainvestments.gamefix'
  const redirectURI = APPLE_REDIRECT_URI || (typeof window === 'undefined' ? 'https://gamefix.gifts/' : window.location.origin)

  if (isNativePlatform() || appleSignInConfigured()) {
    const { SignInWithApple } = await import('@capacitor-community/apple-sign-in')
    const result = await SignInWithApple.authorize({
      clientId,
      redirectURI,
      scopes: 'email name',
    })
    const given = result.response.givenName ?? ''
    const family = result.response.familyName ?? ''
    const displayName = `${given} ${family}`.trim() || result.response.email || 'GameFix ID'
    return {
      user: result.response.user || 'apple-user',
      email: result.response.email,
      displayName,
    }
  }

  throw new Error('APPLE_SIGN_IN_UNCONFIGURED')
}
