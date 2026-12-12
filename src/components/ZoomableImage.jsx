import { useState } from 'react'
import { ZoomIn, ZoomOut } from 'lucide-react'
import { ResponsiveImage } from './ResponsiveImage'

export function ZoomableImage({ src, alt, onError }) {
  const [zoomed, setZoomed] = useState(false)

  return (
    <div className={`zoomable-image ${zoomed ? 'is-zoomed' : ''}`}>
      <div className="image-zoom-toolbar"><button className="window-link" onClick={() => setZoomed((current) => !current)} aria-pressed={zoomed}>{zoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}{zoomed ? '适应窗口' : '放大查看'}</button></div>
      <div className="image-zoom-viewport" tabIndex={zoomed ? 0 : undefined} aria-label={zoomed ? '放大图片，可滚动查看细节' : undefined}>
        <ResponsiveImage src={src} alt={alt} size="full" loading="eager" onError={onError} />
      </div>
    </div>
  )
}
