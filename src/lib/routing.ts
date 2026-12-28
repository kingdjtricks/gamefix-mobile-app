import { PLATFORM_BY_ID, type PlatformId } from './platforms'
import { shouldPassNativeStoreFlag } from './storeCompliance'

export const ESPORTS_HOME_URL = 'https://gamefixesports.com/'
export const ESPORTS_SIGNIN_URL = 'https://gamefixesports.com/signin'
export const MOBILE_VIEWPORT_MAX = 768
export const NATIVE_USER_AGENT_TOKEN = 'GameFixNative/1.0 Capacitor'

export interface ClientContext {
  userAgent: string
  viewportWidth: number
  isNative: boolean
}

export interface PlatformUrlContext extends ClientContext {
  nativeStoreBuild: boolean
}

export function isMobileClient(context: ClientContext): boolean {
  if (context.isNative) return true
  if (context.viewportWidth > 0 && context.viewportWidth < MOBILE_VIEWPORT_MAX) return true
  return /Android|iPhone|iPad|iPod|Mobile|IEMobile|Opera Mini/i.test(context.userAgent)
}

export function getEsportsUrl(context: Pick<ClientContext, 'isNative'> & { isMobile: boolean }): string {
  if (context.isNative || context.isMobile) return ESPORTS_SIGNIN_URL
  return ESPORTS_HOME_URL
}

export function withNativeStoreFlag(url: string, nativeStoreBuild: boolean): string {
  if (!shouldPassNativeStoreFlag(nativeStoreBuild)) return url
  const parsed = new URL(url)
  parsed.searchParams.set('nativeStore', '1')
  return parsed.toString()
}

export function getPlatformBaseUrl(platformId: PlatformId, context: ClientContext): string {
  if (platformId === 'esports') {
    return getEsportsUrl({
      isNative: context.isNative,
      isMobile: isMobileClient(context),
    })
  }
  return PLATFORM_BY_ID[platformId].homeUrl
}

export function getPlatformUrl(platformId: PlatformId, context: PlatformUrlContext): string {
  const baseUrl = getPlatformBaseUrl(platformId, context)
  const shouldFlag = platformId === 'bets' || platformId === 'gifts' || platformId === 'games'
  return withNativeStoreFlag(baseUrl, shouldFlag && context.nativeStoreBuild)
}

export function readClientContext(overrides: Partial<ClientContext> = {}): ClientContext {
  const userAgent = overrides.userAgent ?? (typeof navigator === 'undefined' ? '' : navigator.userAgent)
  const viewportWidth =
    overrides.viewportWidth ?? (typeof window === 'undefined' ? 1280 : window.innerWidth)
  const isNative = overrides.isNative ?? false
  return { userAgent, viewportWidth, isNative }
}
