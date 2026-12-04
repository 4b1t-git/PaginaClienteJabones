import { describe, expect, it } from 'vitest'
import { getImageSrcSet } from './assets'

describe('getImageSrcSet', () => {
  it('lists the 320, 640 and full-size WebP variants of a photo', () => {
    expect(getImageSrcSet('/images/soap/soap-front.webp')).toBe(
      '/images/soap/soap-front-320.webp 320w, /images/soap/soap-front-640.webp 640w, /images/soap/soap-front.webp 1024w',
    )
  })

  it('returns undefined for vector illustrations', () => {
    expect(getImageSrcSet('/images/citrus-sun.svg')).toBeUndefined()
  })
})
