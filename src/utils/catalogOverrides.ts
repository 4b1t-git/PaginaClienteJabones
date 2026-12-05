import type { Product, ProductStatus } from '../types'

/** Fields a visitor can change in the inventory editor. Everything else always comes from the code. */
export interface ProductOverrides {
  name?: string
  price?: number | null
  weight?: string | null
  stock?: number
  status?: ProductStatus
  /** `null` means the release date was cleared in the editor. */
  availableAt?: string | null
}

export type CatalogOverrides = Record<string, ProductOverrides>

const productStatuses: readonly ProductStatus[] = ['available', 'sold-out', 'coming-soon', 'preview']

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isValidDate = (value: string) => !Number.isNaN(new Date(value).getTime())

const sanitizeProductOverrides = (raw: Record<string, unknown>): ProductOverrides => {
  const overrides: ProductOverrides = {}
  const { name, price, weight, stock, status, availableAt } = raw

  if (typeof name === 'string') overrides.name = name
  if (price === null || (typeof price === 'number' && Number.isFinite(price) && price >= 0)) overrides.price = price
  if (weight === null || typeof weight === 'string') overrides.weight = weight
  if (typeof stock === 'number' && Number.isInteger(stock) && stock >= 0) overrides.stock = stock
  if (productStatuses.includes(status as ProductStatus)) overrides.status = status as ProductStatus
  if (availableAt === null || (typeof availableAt === 'string' && isValidDate(availableAt))) {
    overrides.availableAt = availableAt
  }

  return overrides
}

/** Validates edits read from storage, keeping only well-formed fields. */
export const sanitizeCatalogOverrides = (raw: unknown): CatalogOverrides => {
  if (!isRecord(raw)) return {}

  return Object.fromEntries(
    Object.entries(raw).flatMap(([productId, value]) =>
      isRecord(value) ? [[productId, sanitizeProductOverrides(value)]] : [],
    ),
  )
}

/** Applies stored edits on top of the catalog defined in code, so new products always appear. */
export const applyCatalogOverrides = (catalog: readonly Product[], overrides: CatalogOverrides): Product[] =>
  catalog.map((product) => {
    const edits = overrides[product.id]
    if (!edits) return product

    const { availableAt, ...rest } = edits
    return {
      ...product,
      ...rest,
      ...(availableAt !== undefined && { availableAt: availableAt ?? undefined }),
    }
  })
