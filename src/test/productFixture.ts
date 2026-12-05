import type { Product } from '../types'

export const makeProduct = (overrides: Partial<Product> = {}): Product => ({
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
