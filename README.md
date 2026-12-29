# GameFix App

Unified GameFix mobile and desktop shell for **Mensa Investments Inc.**

One GameFix ID wraps the four live platforms:

- GameFix Bets — [gamefixbets.com](https://www.gamefixbets.com/)
- GameFix Esports — [gamefixesports.com](https://gamefixesports.com/)
- GameFix Games — [gamefixgames.com](https://gamefixgames.com/)
- GameFix Gifts — [gamefix.gifts](https://gamefix.gifts/)

This codebase is the native/store shell. It does **not** redesign the live Bets, Games, or Gifts sites. Those properties load as-is inside the outer GameFix chrome.

Play responsibly • Informational sports analytics & entertainment

## Stack

- Vite + React + TypeScript
- Capacitor iOS and Android (`ca.mensainvestments.gamefix`)
- Microsoft Store / PWABuilder (`public/manifest.webmanifest` + `public/sw.js`)

## Local development

Use Node 22+ for the web app. Capacitor 9 CLI commands (`npx cap add`, `npx cap sync`) need Node 24+.

```bash
npm install
npm run icons
npm run dev
```

Open `http://localhost:5173`.

Reviewer / team preview:

1. Landing screen is the first view.
2. Tap **Preview the app** to inspect the full shell immediately.
3. **Continue with GameFix ID** accepts Email or Username for the local shell session.
4. **Sign in with Apple** is wired to the native Apple Sign-In plugin. Production Apple credentials are added later by Mensa; they are not required to inspect the shell.

Useful scripts:

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

## App shell behavior

- Landing shows the umbrella GameFix wordmark, with the rotating crest underneath cycling Bets → Esports → Games → Gifts every 10 seconds. Sign-in shows the wordmark only. Per-platform shields stay on the hub cards and tab bar.
- After sign-in or preview, the Home Hub shows a 2×2 launcher and the persistent 4-tab bar.
- **Bets / Games / Gifts** load the live mobile sites inside the shell.
- **Esports** on mobile or native jumps to `https://gamefixesports.com/signin`. Desktop/web keeps the normal Esports homepage.
- Shared Profile shows XP and VIP tier only, linked platforms, push notifications, legal/support rows, and in-app Delete Account.
- Wallet / BDC is a separate web-only route.

## Store-build compliance

`isNativeStoreBuild()` uses `Capacitor.isNativePlatform()`.

In Apple App Store and Google Play builds the shell:

- hides crypto / BDC wallet balances, cash-out UI, and BDC earning prompts
- passes `?nativeStore=1` to the live Bets, Games, and Gifts URLs
- appends the Capacitor user-agent token `GameFixNative/1.0 Capacitor`

A non-production browser toggle on Profile can preview the same gating. Production web keeps the Wallet route available.

Microsoft Store / PWA follows the web feature set, including the separate Wallet route.

## Android (Google Play, API 36)

Requirements: JDK 21+, Android Studio, Android SDK with **compileSdk / targetSdk 36**.

```bash
npm run build
npx cap add android   # first time only
npx cap sync android
npx cap open android
```

Confirm `android/variables.gradle`:

```gradle
minSdkVersion = 24
compileSdkVersion = 36
targetSdkVersion = 36
```

Then assemble a Play-ready bundle from Android Studio or:

```bash
cd android
./gradlew bundleRelease
```

Package name: `ca.mensainvestments.gamefix`

## iOS (Apple App Store)

iOS packaging requires a Mac with Xcode. Generate the project on any OS, then open it on macOS once the Mensa Apple Team ID is live:

```bash
npm run build
npx cap add ios   # first time only
npx cap sync ios
npx cap open ios
```

In Xcode:

1. Set the Team to the Mensa Investments Inc. Apple Developer team.
2. Confirm bundle ID `ca.mensainvestments.gamefix`.
3. Enable **Sign in with Apple** and Push Notifications capabilities.
4. Add the production Apple Services ID / key when Mensa credentials are issued. Do not commit secrets.

`Sign in with Apple` is required because the shell also offers GameFix ID login.

## Microsoft Store (PWABuilder)

1. `npm run build` and host the `dist/` folder over HTTPS.
2. Open [PWABuilder](https://www.pwabuilder.com/) and enter the hosted URL.
3. Confirm the manifest, service worker, and generated icons from the official GameFix shield.
4. Package for the Microsoft Store.

The service worker caches the GameFix shell and serves `offline.html` when the network is unavailable. Live platform sites still load from their own origins.

## Native WebView / browser bridge

- Browser preview uses an embedded iframe plus an **Open** fallback if a live site cannot be framed.
- Capacitor `server.allowNavigation` permits the four GameFix hosts.
- Native builds append `GameFixNative/1.0 Capacitor` and keep the 4-tab shell around the live pages.
- `@capacitor/browser` opens a live URL outside the shell when needed.

## Store-review compliance checklist

- [ ] First screen is GameFix landing / SSO, with Sign in with Apple above GameFix ID.
- [ ] Preview / browse path works without production secrets.
- [ ] Shared Profile shows XP and VIP tier only. No wallet balance on Profile.
- [ ] Wallet / BDC UI is absent in iOS and Android store builds.
- [ ] Delete Account is prominent, in-app, and clears the local GameFix ID session.
- [ ] Privacy Policy, Terms of Service, and Support • Mensa Investments Inc. are reachable.
- [ ] Copy uses “Play responsibly • Informational sports analytics & entertainment”.
- [ ] Shell UI uses GameFix red (`#E11D2E` / `#DC2626`) and charcoal (`#0B0B0F` / `#14141A`).
- [ ] Android `targetSdk` and `compileSdk` are 36.
- [ ] Microsoft Store package is generated from the PWA manifest and service worker.

## Credentials still owned by Mensa

Do not block local review on these. Add them when the store accounts are ready:

- Apple Team ID, Sign in with Apple Services ID, and APNs key
- Google Play signing key
- Microsoft Partner Center publisher identity
- Optional `VITE_APPLE_CLIENT_ID` and `VITE_APPLE_REDIRECT_URI` for web Apple Sign-In
