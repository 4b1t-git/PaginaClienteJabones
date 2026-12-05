import { describe, expect, it } from 'vitest'
import { makeProduct } from '../test/productFixture'
import { addProductToCart } from './cart'

const NOW = Date.UTC(2026, 11, 4, 12)

describe('addProductToCart', () => {
  it('adds a new line with quantity 1', () => {
    const product = makeProduct()
    expect(addProductToCart([], product, NOW)).toEqual({
      outcome: 'added',
      cart: [{ productId: product.id, quantity: 1 }],
    })
  })

  it('increments an existing line', () => {
    const product = makeProduct()
    const result = addProductToCart([{ productId: product.id, quantity: 2 }], product, NOW)
    expect(result).toEqual({ outcome: 'added', cart: [{ productId: product.id, quantity: 3 }] })
  })

  it('stops at the available stock and reports the limit', () => {
    const product = makeProduct({ stock: 2 })
    const cart = [{ productId: product.id, quantity: 2 }]
    const result = addProductToCart(cart, product, NOW)
    expect(result.outcome).toBe('stock-limit')
    expect(result.cart).toBe(cart)
  })

  it('ignores products that cannot be bought', () => {
    const cart = [{ productId: 'other', quantity: 1 }]
    for (const product of [
      makeProduct({ stock: 0 }),
      makeProduct({ status: 'preview' }),
      makeProduct({ price: null }),
    ]) {
      const result = addProductToCart(cart, product, NOW)
      expect(result.outcome).toBe('unavailable')
      expect(result.cart).toBe(cart)
    }
  })

  it('keeps other lines untouched', () => {
    const product = makeProduct()
    const other = { productId: 'other', quantity: 4 }
    expect(addProductToCart([other], product, NOW).cart).toEqual([other, { productId: product.id, quantity: 1 }])
  })
})
