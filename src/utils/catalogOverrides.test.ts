import { describe, expect, it } from 'vitest'
import { makeProduct } from '../test/productFixture'
import { applyCatalogOverrides, sanitizeCatalogOverrides } from './catalogOverrides'

const base = [makeProduct({ id: 'a', name: 'A' }), makeProduct({ id: 'b', name: 'B' })]

describe('applyCatalogOverrides', () => {
  it('returns the base catalog when nothing was edited', () => {
    expect(applyCatalogOverrides(base, {})).toEqual(base)
  })

  it('applies the editable fields of a product', () => {
    const [a] = applyCatalogOverrides(base, {
      a: {
        name: 'Edited',
        price: 20,
        weight: null,
        stock: 1,
        status: 'sold-out',
        availableAt: '2027-01-01T00:00:00.000Z',
      },
    })
    expect(a).toMatchObject({
      name: 'Edited',
      price: 20,
      weight: null,
      stock: 1,
      status: 'sold-out',
      availableAt: '2027-01-01T00:00:00.000Z',
    })
  })

  it('treats a null release date as cleared', () => {
    const withDate = [makeProduct({ id: 'a', availableAt: '2027-01-01T00:00:00.000Z' })]
    expect(applyCatalogOverrides(withDate, { a: { availableAt: null } })[0].availableAt).toBeUndefined()
  })

  it('shows products added to the code even if the visitor has older edits', () => {
    const catalog = applyCatalogOverrides([...base, makeProduct({ id: 'new-soap' })], { a: { stock: 0 } })
    expect(catalog.map((product) => product.id)).toEqual(['a', 'b', 'new-soap'])
  })

  it('ignores edits for products that no longer exist', () => {
    expect(applyCatalogOverrides(base, { removed: { stock: 9 } })).toEqual(base)
  })
})

describe('sanitizeCatalogOverrides', () => {
  it('returns no edits for values that are not an object', () => {
    expect(sanitizeCatalogOverrides(null)).toEqual({})
    expect(sanitizeCatalogOverrides([{ id: 'a' }])).toEqual({})
    expect(sanitizeCatalogOverrides('text')).toEqual({})
  })

  it('keeps valid fields and drops invalid ones', () => {
    expect(
      sanitizeCatalogOverrides({
        a: {
          name: 'Ok',
          price: -5,
          weight: 12,
          stock: 2.5,
          status: 'unknown',
          availableAt: 'not a date',
          image: '/evil.png',
        },
        b: { price: null, weight: '110 g', stock: 4, status: 'available', availableAt: null },
        c: 'not an object',
      }),
    ).toEqual({
      a: { name: 'Ok' },
      b: { price: null, weight: '110 g', stock: 4, status: 'available', availableAt: null },
    })
  })
})
