import type { CoordinateTransform } from '../rendering/coordinate-transform'

/**
 * Kalemle açıklama çizgileri (2026-12-13). Geometri nesnesi değildir: kartlarda görünmez, seçilmez, araçlara
 * karışmaz. Noktaları düzlem koordinatındadır (kaydırma ve yakınlaştırmada şeklin üstünde kalır); kalınlık ekran
 * pikselidir. Bir çizgi oluşunca değişmez (dondurulur): geçmiş anlık görüntüleri çizgileri kopyalamadan paylaşır.
 */
export type InkTool = 'pen' | 'highlighter'

export interface InkStroke {
  readonly tool: InkTool
  /** `#rrggbb`. */
  readonly color: string
  /** CSS pixels, whatever the zoom. */
  readonly width: number
  /** x0, y0, x1, y1, … in plane coordinates. */
  readonly points: readonly number[]
}

/** Fosforlu kalem yarı saydamdır; altındaki şekil görünür. */
export const HIGHLIGHTER_ALPHA = 0.35
const MIN_WIDTH = 0.5
const MAX_WIDTH = 100
const COLOR = /^#[0-9a-f]{6}$/i

export function freezeStroke(stroke: InkStroke): InkStroke {
  return Object.freeze({ ...stroke, points: Object.freeze([...stroke.points]) })
}

/** Dosyada kısa kalsın: düzlem koordinatları yedi anlamlı basamakla (piksel altı doğruluk). */
const compact = (value: number) => Number(value.toPrecision(7))

export function serializeInk(strokes: readonly InkStroke[]): unknown[] {
  return strokes.map(stroke => ({
    tool: stroke.tool, color: stroke.color, width: stroke.width, points: stroke.points.map(compact),
  }))
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** Bir dosyanın `ink` alanı; yoksa boş, bozuksa null. */
export function parseInk(value: unknown): InkStroke[] | null {
  if (value === undefined) return []
  if (!Array.isArray(value)) return null
  const strokes: InkStroke[] = []
  for (const item of value) {
    if (!isRecord(item) || (item.tool !== 'pen' && item.tool !== 'highlighter')
      || typeof item.color !== 'string' || !COLOR.test(item.color)
      || typeof item.width !== 'number' || !(item.width >= MIN_WIDTH && item.width <= MAX_WIDTH)
      || !Array.isArray(item.points) || item.points.length < 2 || item.points.length % 2 !== 0
      || !item.points.every(point => typeof point === 'number' && Number.isFinite(point))) return null
    strokes.push(freezeStroke({ tool: item.tool, color: item.color, width: item.width, points: item.points as number[] }))
  }
  return strokes
}

function segmentDistance(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const dx = bx - ax
  const dy = by - ay
  const length = dx * dx + dy * dy
  const t = length === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / length))
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy))
}

/** Silgi: ekranda bu pikselin `tolerance` kadar yakınından geçen çizgiler (kalınlığının yarısı da sayılır). */
export function strokesAt(strokes: readonly InkStroke[], x: number, y: number, tolerance: number, transform: CoordinateTransform): Set<InkStroke> {
  const hit = new Set<InkStroke>()
  for (const stroke of strokes) {
    const reach = tolerance + stroke.width / 2
    const { points } = stroke
    let ax = transform.xToPixel(points[0]!)
    let ay = transform.yToPixel(points[1]!)
    if (points.length === 2 && Math.hypot(x - ax, y - ay) <= reach) hit.add(stroke)
    for (let i = 2; i < points.length && !hit.has(stroke); i += 2) {
      const bx = transform.xToPixel(points[i]!)
      const by = transform.yToPixel(points[i + 1]!)
      if (segmentDistance(x, y, ax, ay, bx, by) <= reach) hit.add(stroke)
      ax = bx
      ay = by
    }
  }
  return hit
}
