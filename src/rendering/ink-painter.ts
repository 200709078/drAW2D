import { HIGHLIGHTER_ALPHA, type InkStroke } from '../document/ink'
import type { CoordinateTransform } from './coordinate-transform'

export type InkContext = Pick<CanvasRenderingContext2D,
  'save' | 'restore' | 'beginPath' | 'moveTo' | 'lineTo' | 'arc' | 'stroke' | 'fill' | 'setLineDash'
  | 'strokeStyle' | 'fillStyle' | 'lineWidth' | 'globalAlpha'> & { lineCap?: CanvasLineCap; lineJoin?: CanvasLineJoin }

/** Kalem çizgileri sahnenin üstüne, çizildikleri sırayla; tek noktalık dokunuş bir benek olur. */
export function paintInk(ctx: InkContext, strokes: readonly InkStroke[], transform: CoordinateTransform): void {
  if (!strokes.length) return
  ctx.save()
  ctx.setLineDash([])
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (const stroke of strokes) {
    const { points } = stroke
    ctx.globalAlpha = stroke.tool === 'highlighter' ? HIGHLIGHTER_ALPHA : 1
    ctx.beginPath()
    const x0 = transform.xToPixel(points[0]!)
    const y0 = transform.yToPixel(points[1]!)
    if (points.length === 2) {
      ctx.fillStyle = stroke.color
      ctx.arc(x0, y0, stroke.width / 2, 0, Math.PI * 2)
      ctx.fill()
      continue
    }
    ctx.moveTo(x0, y0)
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(transform.xToPixel(points[i]!), transform.yToPixel(points[i + 1]!))
    ctx.strokeStyle = stroke.color
    ctx.lineWidth = stroke.width
    ctx.stroke()
  }
  ctx.restore()
}
