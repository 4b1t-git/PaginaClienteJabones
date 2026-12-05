import { useEffect, useState } from 'react'
import { getNextClockBoundary } from '../utils/clock'

// Browsers overflow setTimeout delays above this value (about 24.8 days).
const MAX_TIMEOUT_MS = 2 ** 31 - 1
// Wake slightly after the boundary so comparisons like `availableAt <= now` already hold.
const BOUNDARY_MARGIN_MS = 50

/**
 * Returns the current time, refreshed only when something on the page can change:
 * a product release or a day change. Per-second updates belong to the countdown alone.
 */
export const useBoundaryNow = (releaseDates: readonly (string | undefined)[]) => {
  const [now, setNow] = useState(() => Date.now())
  const releaseKey = releaseDates.filter(Boolean).join('|')

  useEffect(() => {
    const releaseTimes = releaseKey ? releaseKey.split('|').map((date) => new Date(date).getTime()) : []
    const delay = getNextClockBoundary(now, releaseTimes) - Date.now() + BOUNDARY_MARGIN_MS
    const timer = window.setTimeout(() => setNow(Date.now()), Math.min(Math.max(delay, 0), MAX_TIMEOUT_MS))
    return () => window.clearTimeout(timer)
  }, [now, releaseKey])

  return now
}
