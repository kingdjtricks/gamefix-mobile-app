import { describe, expect, it } from 'vitest'
import { getPlatformUrl } from './routing'
import { isNativeStoreBuild, shouldHideBdcUi, shouldShowWallet } from './storeCompliance'

describe('isNativeStoreBuild store-compliance gating', () => {
  it('treats Capacitor native iOS/Android as a store build', () => {
    expect(isNativeStoreBuild({ isNativePlatform: true })).toBe(true)
    expect(shouldShowWallet(true)).toBe(false)
    expect(shouldHideBdcUi(true)).toBe(true)
  })

  it('keeps wallet UI available on web unless a non-production preview toggle is on', () => {
    expect(isNativeStoreBuild({ isNativePlatform: false, previewStoreBuild: false, isProduction: false })).toBe(false)
    expect(shouldShowWallet(false)).toBe(true)
    expect(isNativeStoreBuild({ isNativePlatform: false, previewStoreBuild: true, isProduction: false })).toBe(true)
    expect(isNativeStoreBuild({ isNativePlatform: false, previewStoreBuild: true, isProduction: true })).toBe(false)
  })

  it('passes nativeStore=1 to Bets and Gifts only in store builds', () => {
    const storeUrl = getPlatformUrl('gifts', {
      userAgent: 'Mozilla/5.0',
      viewportWidth: 390,
      isNative: true,
      nativeStoreBuild: true,
    })
    const webUrl = getPlatformUrl('bets', {
      userAgent: 'Mozilla/5.0',
      viewportWidth: 1280,
      isNative: false,
      nativeStoreBuild: false,
    })
    expect(storeUrl).toContain('nativeStore=1')
    expect(webUrl).not.toContain('nativeStore=1')
  })
})
