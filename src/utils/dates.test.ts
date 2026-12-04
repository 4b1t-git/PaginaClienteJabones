import { describe, expect, it } from 'vitest'
import { getDailySelection, getNextWednesdayISO } from './dates'

describe('getNextWednesdayISO', () => {
  it('returns the following Wednesday', () => {
    // 2026-12-04 is a Friday.
    expect(getNextWednesdayISO(new Date('2026-12-04T10:00:00Z'))).toBe('2026-12-09')
  })

  it('skips to the next week when today is Wednesday', () => {
    expect(getNextWednesdayISO(new Date('2026-12-09T10:00:00Z'))).toBe('2026-12-16')
  })
})

describe('getDailySelection', () => {
  const items = ['a', 'b', 'c']
  const start = new Date(2026, 8, 23, 9).getTime()
  const day = (offset: number) => new Date(2026, 8, 23 + offset, 15).getTime()

  it('starts the rotation with the first item and advances one item per local day', () => {
    expect(getDailySelection(items, day(0), start)).toBe('a')
    expect(getDailySelection(items, day(1), start)).toBe('b')
    expect(getDailySelection(items, day(3), start)).toBe('a')
  })

  it('wraps correctly for dates before the cycle start', () => {
    expect(getDailySelection(items, day(-1), start)).toBe('c')
  })

  it('returns undefined for an empty list', () => {
    expect(getDailySelection([], day(0), start)).toBeUndefined()
  })
})
