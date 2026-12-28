import type { PlatformId } from './platforms'

export const CREST_INTERVAL_MS = 10_000

export const CREST_ORDER: PlatformId[] = ['bets', 'esports', 'games', 'gifts']

export function normalizeCrestIndex(index: number, length = CREST_ORDER.length): number {
  if (length <= 0) return 0
  return ((index % length) + length) % length
}

export function nextCrestIndex(index: number, length = CREST_ORDER.length): number {
  return normalizeCrestIndex(index + 1, length)
}

export function crestAt(index: number): PlatformId {
  return CREST_ORDER[normalizeCrestIndex(index)]
}

export function crestSequence(steps: number, startIndex = 0): PlatformId[] {
  const sequence: PlatformId[] = []
  let index = startIndex
  for (let step = 0; step < steps; step += 1) {
    sequence.push(crestAt(index))
    index = nextCrestIndex(index)
  }
  return sequence
}
