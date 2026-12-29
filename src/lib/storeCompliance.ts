export interface NativeStoreBuildInput {
  isNativePlatform: boolean
  previewStoreBuild?: boolean
  isProduction?: boolean
}

/**
 * Apple App Store and Google Play builds hide crypto / BDC wallet balances,
 * cash-out UI, and BDC earning prompts. Native Capacitor iOS/Android is always
 * treated as a store build. Browser builds can opt into a non-production preview
 * toggle so reviewers can inspect the gated shell.
 */
export function isNativeStoreBuild(input: NativeStoreBuildInput): boolean {
  if (input.isNativePlatform) return true
  const isProduction = input.isProduction ?? false
  if (!isProduction && input.previewStoreBuild) return true
  return false
}

export function shouldShowWallet(storeBuild: boolean): boolean {
  return !storeBuild
}

export function shouldHideBdcUi(storeBuild: boolean): boolean {
  return storeBuild
}

export function shouldPassNativeStoreFlag(storeBuild: boolean): boolean {
  return storeBuild
}
