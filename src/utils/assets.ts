export const publicAssetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

const PHOTO_VARIANT_WIDTHS = [320, 640] as const
const PHOTO_FULL_WIDTH = 1024

/**
 * Product photos are stored as `name.webp` (1024 px wide) plus `name-320.webp` and `name-640.webp`.
 * Returns the matching `srcset`, or `undefined` for images without variants such as SVG illustrations.
 */
export const getImageSrcSet = (src: string) => {
  if (!src.endsWith('.webp')) return undefined
  const base = src.slice(0, -'.webp'.length)
  return [
    ...PHOTO_VARIANT_WIDTHS.map((width) => `${base}-${width}.webp ${width}w`),
    `${src} ${PHOTO_FULL_WIDTH}w`,
  ].join(', ')
}
