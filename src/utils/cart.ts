import type { CartItem, Product } from '../types'
import { isProductPurchasable } from './catalog'

export type AddToCartOutcome = 'added' | 'stock-limit' | 'unavailable'

export interface AddToCartResult {
  outcome: AddToCartOutcome
  cart: CartItem[]
}

/** Adds one unit of a product, never exceeding its stock. Returns the same cart when nothing changes. */
export const addProductToCart = (cart: CartItem[], product: Product, now: number): AddToCartResult => {
  if (!isProductPurchasable(product, now) || product.stock <= 0) return { outcome: 'unavailable', cart }

  const existing = cart.find((item) => item.productId === product.id)
  if (!existing) return { outcome: 'added', cart: [...cart, { productId: product.id, quantity: 1 }] }
  if (existing.quantity >= product.stock) return { outcome: 'stock-limit', cart }

  return {
    outcome: 'added',
    cart: cart.map((item) => (item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item)),
  }
}
