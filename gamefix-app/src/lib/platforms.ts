export type PlatformId = 'bets' | 'esports' | 'games' | 'gifts'

export interface PlatformDefinition {
  id: PlatformId
  shortName: string
  title: string
  domain: string
  logo: string
  blurb: string
  homeUrl: string
}

export const PLATFORMS: PlatformDefinition[] = [
  {
    id: 'bets',
    shortName: 'Bets',
    title: 'GameFix Bets',
    domain: 'gamefixbets.com',
    logo: '/logos/gamefix-bets-logo.png',
    blurb: 'Analytics & Picks',
    homeUrl: 'https://www.gamefixbets.com/',
  },
  {
    id: 'esports',
    shortName: 'Esports',
    title: 'GameFix Esports',
    domain: 'gamefixesports.com',
    logo: '/logos/gamefix-esports-logo.png',
    blurb: 'Tournaments & Brackets',
    homeUrl: 'https://gamefixesports.com/',
  },
  {
    id: 'games',
    shortName: 'Games',
    title: 'GameFix Games',
    domain: 'gamefixgames.com',
    logo: '/logos/gamefix-games-shield.png',
    blurb: 'Game Store & Deals',
    homeUrl: 'https://gamefixgames.com/',
  },
  {
    id: 'gifts',
    shortName: 'Gifts',
    title: 'GameFix Gifts',
    domain: 'gamefix.gifts',
    logo: '/logos/gamefix-gifts-shield.png',
    blurb: 'Rewards & VIP Club',
    homeUrl: 'https://gamefix.gifts/',
  },
]

export const PLATFORM_BY_ID: Record<PlatformId, PlatformDefinition> = {
  bets: PLATFORMS[0],
  esports: PLATFORMS[1],
  games: PLATFORMS[2],
  gifts: PLATFORMS[3],
}

export function isPlatformId(value: string): value is PlatformId {
  return value === 'bets' || value === 'esports' || value === 'games' || value === 'gifts'
}
