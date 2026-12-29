import { useEffect, useState } from 'react'
import { CREST_INTERVAL_MS, CREST_ORDER, nextCrestIndex, normalizeCrestIndex } from '../lib/crestRotation'
import type { PlatformId } from '../lib/platforms'

export function useCrestRotation(intervalMs = CREST_INTERVAL_MS) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => nextCrestIndex(current))
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [intervalMs])

  const selectIndex = (next: number) => {
    setIndex(normalizeCrestIndex(next))
  }

  const advance = () => {
    setIndex((current) => nextCrestIndex(current))
  }

  const crest: PlatformId = CREST_ORDER[normalizeCrestIndex(index)]

  return { index, crest, selectIndex, advance, order: CREST_ORDER }
}
