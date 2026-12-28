import { describe, expect, it } from 'vitest'
import { CREST_INTERVAL_MS, CREST_ORDER, crestAt, crestSequence, nextCrestIndex } from './crestRotation'

describe('10-second crest rotation', () => {
  it('rotates every 10 seconds', () => {
    expect(CREST_INTERVAL_MS).toBe(10_000)
  })

  it('cycles Bets → Esports → Games → Gifts and wraps', () => {
    expect(CREST_ORDER).toEqual(['bets', 'esports', 'games', 'gifts'])
    expect(crestSequence(5)).toEqual(['bets', 'esports', 'games', 'gifts', 'bets'])
    expect(nextCrestIndex(3)).toBe(0)
    expect(crestAt(4)).toBe('bets')
  })
})
