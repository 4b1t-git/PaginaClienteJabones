import { describe, expect, it } from 'vitest'
import { getNextClockBoundary } from './clock'

const NOW = new Date(2026, 11, 4, 10, 0, 0).getTime()
const nextLocalMidnight = new Date(2026, 11, 5).getTime()
const nextUtcMidnight = Date.UTC(2026, 11, 5)
const firstDayChange = Math.min(nextLocalMidnight, nextUtcMidnight)

describe('getNextClockBoundary', () => {
  it('waits for the next day change when nothing is about to launch', () => {
    expect(getNextClockBoundary(NOW, [])).toBe(firstDayChange)
  })

  it('wakes up at the earliest upcoming release', () => {
    const soon = NOW + 5 * 60 * 1000
    const later = NOW + 30 * 60 * 1000
    expect(getNextClockBoundary(NOW, [later, soon])).toBe(soon)
  })

  it('ignores releases that already happened or are invalid', () => {
    expect(getNextClockBoundary(NOW, [NOW - 1, NOW, Number.NaN])).toBe(firstDayChange)
  })

  it('prefers the day change when it comes before the next release', () => {
    expect(getNextClockBoundary(NOW, [firstDayChange + 1000])).toBe(firstDayChange)
  })
})
