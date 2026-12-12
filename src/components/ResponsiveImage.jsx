import { imageAssets } from '../imageAssets'

export function getImageSource(src, size = 'preview') {
  return imageAssets[src]?.[size]?.src || src
}

export function ResponsiveImage({ src, alt, size = 'preview', sizes = '(max-width: 720px) 100vw, 800px', loading = 'lazy', ...props }) {
  const image = imageAssets[src]
  const candidates = size === 'preview' && image
    ? [image.small, image.preview].filter((candidate, index, options) => index === 0 || candidate.width !== options[0].width).map((candidate) => `${candidate.src} ${candidate.width}w`).join(', ')
    : undefined

  return <img {...props} src={getImageSource(src, size)} srcSet={candidates} sizes={candidates ? sizes : undefined} width={image?.width} height={image?.height} alt={alt} loading={loading} decoding="async" />
}
