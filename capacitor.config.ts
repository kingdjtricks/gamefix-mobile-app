import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'ca.mensainvestments.gamefix',
  appName: 'GameFix',
  webDir: 'dist',
  backgroundColor: '#0B0B0F',
  loggingBehavior: 'debug',
  server: {
    androidScheme: 'https',
    allowNavigation: [
      'gamefixbets.com',
      '*.gamefixbets.com',
      'www.gamefixbets.com',
      'gamefixesports.com',
      '*.gamefixesports.com',
      'www.gamefixesports.com',
      'gamefixgames.com',
      '*.gamefixgames.com',
      'www.gamefixgames.com',
      'gamefix.gifts',
      '*.gamefix.gifts',
      'www.gamefix.gifts',
    ],
  },
  ios: {
    contentInset: 'automatic',
    preferredContentMode: 'mobile',
    backgroundColor: '#0B0B0F',
    scheme: 'GameFix',
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#0B0B0F',
    appendUserAgent: 'GameFixNative/1.0 Capacitor',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      launchAutoHide: true,
      backgroundColor: '#0B0B0F',
      showSpinner: false,
      androidSplashResourceName: 'splash',
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#0B0B0F',
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
    SignInWithApple: {
      clientId: 'ca.mensainvestments.gamefix',
      redirectURI: 'https://gamefix.gifts/auth/apple/callback',
      scopes: 'email name',
    },
  },
}

export default config
