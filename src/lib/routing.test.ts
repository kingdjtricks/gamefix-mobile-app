import { describe, expect, it } from 'vitest'
import { ESPORTS_HOME_URL, ESPORTS_SIGNIN_URL, getEsportsUrl, getPlatformUrl, isMobileClient } from './routing'

describe('mobile Esports /signin deep-link routing', () => {
  it('sends native apps straight to the Esports sign-in page', () => {
    expect(getEsportsUrl({ isNative: true, isMobile: true })).toBe(ESPORTS_SIGNIN_URL)
    expect(
      getPlatformUrl('esports', {
        userAgent: 'Mozilla/5.0',
        viewportWidth: 1280,
        isNative: true,
        nativeStoreBuild: true,
      }),
    ).toBe(ESPORTS_SIGNIN_URL)
  })

  it('sends mobile browsers to /signin and keeps desktop/web on the homepage', () => {
    expect(isMobileClient({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', viewportWidth: 390, isNative: false })).toBe(true)
    expect(getEsportsUrl({ isNative: false, isMobile: true })).toBe(ESPORTS_SIGNIN_URL)
    expect(getEsportsUrl({ isNative: false, isMobile: false })).toBe(ESPORTS_HOME_URL)
    expect(
      getPlatformUrl('esports', {
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        viewportWidth: 1280,
        isNative: false,
        nativeStoreBuild: false,
      }),
    ).toBe(ESPORTS_HOME_URL)
  })
})
