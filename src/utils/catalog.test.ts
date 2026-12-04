import { describe, expect, it } from 'vitest'
import type { Product } from '../types'
import { formatPrice, getCountdown, getEffectiveStatus, hasProductPrice, isProductPurchasable } from './catalog'

const NOW = Date.UTC(2026, 11, 4, 12)

const product = (overrides: Partial<Product> = {}): Product => ({
  id: 'test-soap',
  name: 'Test soap',
  subtitle: '',
  description: '',
  story: '',
  ingredients: '',
  weight: '110 g',
  price: 15,
  stock: 3,
  status: 'available',
  image: '/images/test.webp',
  imageAlt: '',
  accent: '#000000',
  ...overrides,
})

describe('getEffectiveStatus', () => {
  it('keeps an available product with stock available', () => {
    expect(getEffectiveStatus(product(), NOW)).toBe('available')
  })

  it('marks an available product without stock as sold out', () => {
    expect(getEffectiveStatus(product({ stock: 0 }), NOW)).toBe('sold-out')
  })

  it('keeps a coming-soon product before its release date', () => {
    const upcoming = product({ status: 'coming-soon', availableAt: new Date(NOW + 1000).toISOString() })
    expect(getEffectiveStatus(upcoming, NOW)).toBe('coming-soon')
  })

  it('releases a coming-soon product once its date passes, depending on stock', () => {
    const released = { status: 'coming-soon' as const, availableAt: new Date(NOW - 1000).toISOString() }
    expect(getEffectiveStatus(product(released), NOW)).toBe('available')
    expect(getEffectiveStatus(product({ ...released, stock: 0 }), NOW)).toBe('sold-out')
  })

  it('keeps preview products in preview', () => {
    expect(getEffectiveStatus(product({ status: 'preview' }), NOW)).toBe('preview')
  })
})

describe('isProductPurchasable', () => {
  it('requires an available status, a valid price and a weight', () => {
    expect(isProductPurchasable(product(), NOW)).toBe(true)
    expect(isProductPurchasable(product({ price: null }), NOW)).toBe(false)
    expect(isProductPurchasable(product({ weight: '  ' }), NOW)).toBe(false)
    expect(isProductPurchasable(product({ status: 'preview' }), NOW)).toBe(false)
  })
})

describe('prices', () => {
  it('accepts only finite, non-negative numbers', () => {
    expect(hasProductPrice(0)).toBe(true)
    expect(hasProductPrice(-1)).toBe(false)
    expect(hasProductPrice(Number.NaN)).toBe(false)
    expect(hasProductPrice(null)).toBe(false)
  })

  it('shows a placeholder when the price is missing', () => {
    expect(formatPrice(null)).toBe('Precio por anunciar')
  })
})

describe('getCountdown', () => {
  it('splits the remaining time into days, hours, minutes and seconds', () => {
    const target = new Date(NOW + ((1 * 24 + 2) * 3600 + 3 * 60 + 4) * 1000).toISOString()
    expect(getCountdown(target, NOW)).toEqual({ days: 1, hours: 2, minutes: 3, seconds: 4, complete: false })
  })

  it('is complete when the date has passed or is missing', () => {
    expect(getCountdown(new Date(NOW - 1).toISOString(), NOW).complete).toBe(true)
    expect(getCountdown(undefined, NOW).complete).toBe(true)
  })
})
