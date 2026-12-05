const startOfNextLocalDay = (now: number) => {
  const date = new Date(now)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1).getTime()
}

const startOfNextUtcDay = (now: number) => {
  const date = new Date(now)
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + 1)
}

/**
 * The next moment the page content can change on its own: a product release, the local day change
 * (daily featured soap) or the UTC day change (next dispatch Wednesday).
 */
export const getNextClockBoundary = (now: number, releaseTimes: readonly number[]) =>
  Math.min(
    startOfNextLocalDay(now),
    startOfNextUtcDay(now),
    ...releaseTimes.filter((time) => Number.isFinite(time) && time > now),
  )
