import type { EquationLine, FunctionCurve, GeometryDocumentObject, Parameter, VerticalLine } from '../geometry/function-types'
import { angleTowards, unitPoint } from '../geometry/unit-circle'
import { unitCircleParameter } from './object-cards'
import { numericPoint, type NumericPoint } from '../geometry/primitives'
import { isDerivedPoint } from '../document/dependencies'
import type { GeometryPoint, LineWithPoints } from '../geometry/types'
import { linearEquationOf } from '../commands/expressions'
import { composeExpressions, linearExpression } from '../math/function-algebra'

interface DraggedPoint {
  point: GeometryPoint
  origin: NumericPoint
  /** The stored values, restored exactly when the drag returns to its start. */
  raw: Pick<GeometryPoint, 'a' | 'b'>
}

type DraggedLine =
  | { object: EquationLine; raw: Pick<EquationLine, 'n' | 'func' | 'startX' | 'endX'> }
  | { object: VerticalLine; raw: Pick<VerticalLine, 'x'> }
  | { object: FunctionCurve; raw: Pick<FunctionCurve, 'func' | 'translation'> }
  | { object: LineWithPoints; raw: { equation: { left: string; right: string }; a: number; b: number; c: number } }

/** A drag that translates a point, or a whole object through its free defining points. */
export interface ObjectDrag {
  cursor: NumericPoint
  /** Grid snapping puts this on a corner and moves the rest along; null when the drag does not snap. */
  anchor: NumericPoint | null
  points: DraggedPoint[]
  line: DraggedLine | null
  /** A graph's offset is rounded to this step, so its equation stays readable. */
  precision: number
  /** A unit circle's A turns its angle parameter. */
  angle?: { parameter: Parameter; raw: number }
}

/** Lines and graphs have no point to snap: their offset moves in whole squares. */
const UNSHIFTED: NumericPoint = { a: 0, b: 0 }

/** `value` on the grid of `step`, without float noise in its decimal digits. */
function rounded(value: number, step: number): number {
  const digits = Math.max(0, Math.min(12, -Math.floor(Math.log10(step))))
  const result = Number((Math.round(value / step) * step).toFixed(digits))
  return Object.is(result, -0) ? 0 : result
}

/** f(x − dx) + dy as an expression. */
export function translatedExpression(base: string, dx: number, dy: number): string {
  const parts = [base]
  if (dx !== 0) parts.push(dx > 0 ? `x-${dx}` : `x+${-dx}`)
  if (dy !== 0) parts.unshift(dy > 0 ? `x+${dy}` : `x-${-dy}`)
  return parts.length === 1 ? base : composeExpressions(parts)
}

const PLAIN_NUMBER = /^\s*[+-]?\s*\d+(?:\.\d+)?\s*$/
/** A constant term at the end of a side: `-6` in `2x+3y-6`. */
const TRAILING_CONSTANT = /^(.*[^\s*/^(+-])\s*([+-])\s*(\d+(?:\.\d+)?)\s*$/

/** A number without float noise, written as it would be typed. */
const plain = (value: number) => {
  const result = Number(value.toPrecision(12))
  return String(Object.is(result, -0) ? 0 : result)
}

/**
 * The equation `left = right` with `shift` taken from its left side, written the way it was typed:
 * the constant term at the end of the left side changes (`2x+3y-6=0` → `2x+3y-8=0`), or a side
 * that is only a number, or else the left side gets a constant.
 */
export function shiftedEquation(left: string, right: string, shift: number): { left: string; right: string } {
  if (shift === 0) return { left, right }
  const term = left.match(TRAILING_CONSTANT)
  if (term) {
    const value = Number(`${term[2]}${term[3]}`) - shift
    const rest = term[1]!.trimEnd()
    const cleaned = Number(plain(value))
    return { left: cleaned === 0 ? rest : `${rest}${cleaned > 0 ? '+' : ''}${plain(cleaned)}`, right }
  }
  if (PLAIN_NUMBER.test(right)) return { left, right: plain(Number(right.replace(/\s+/g, '')) + shift) }
  if (PLAIN_NUMBER.test(left)) return { left: plain(Number(left.replace(/\s+/g, '')) - shift), right }
  return { left: `${left}${shift > 0 ? '-' : '+'}${plain(Math.abs(shift))}`, right }
}

/** A point that can be moved freely: not computed, not bound to another object, defined. */
function isFreePoint(point: GeometryPoint): boolean {
  return point.definition === undefined && point.onOther.length === 0 && numericPoint(point) !== null
}

/** The points whose translation translates the object, or null when it is not built from points. */
function definingPoints(object: GeometryDocumentObject, objects: readonly GeometryDocumentObject[]): GeometryPoint[] | null {
  switch (object.type) {
    case 'lineWithPoints':
      // A constructed line follows the points it was built from; its helper points follow them.
      return object.construction
        ? object.construction.refs.map(id => objects.find(item => item.id === id))
          .filter((item): item is GeometryPoint => item?.type === 'point')
        : [object.A, object.B]
    case 'lineSegment':
    case 'distanceSegment':
    case 'ray':
    case 'vector':
    case 'circle2':
      return [object.A, object.B]
    case 'circularArc':
      return [object.M, object.A, object.B]
    case 'circle3':
    case 'angle':
      return [object.A, object.B, object.C]
    case 'circleR':
      return [object.A]
    case 'polygon':
      // A regular polygon is built on its first two vertices.
      return object.regular ? object.points.slice(0, 2) : object.points
    default:
      return null
  }
}

/**
 * Start dragging `object` grabbed at `cursor`. A point that is not computed moves itself; lines, circles,
 * polygons, segments and angles move when all their defining points are free; an
 * equation line moves by changing its equation. Null when the object stays in place.
 */
export function beginObjectDrag(object: GeometryDocumentObject, objects: readonly GeometryDocumentObject[],
  cursor: NumericPoint, precision = 1e-6, grab = 0.1): ObjectDrag | null {
  if (object.invalid || object.imageOf) return null
  // A unit circle stays at O; only its A moves, within `grab` (plane units) of the cursor.
  if (object.type === 'unitCircle') {
    const parameter = object.show?.includes('A') ? unitCircleParameter(object, objects) : null
    const A = unitPoint(object.angle)
    if (!parameter || Math.hypot(cursor.a - A.a, cursor.b - A.b) > grab) return null
    return { cursor, anchor: null, points: [], line: null, precision, angle: { parameter, raw: parameter.value } }
  }
  const dragged = (points: readonly GeometryPoint[]): ObjectDrag | null => {
    const unique = [...new Set(points)]
    if (!unique.length || !unique.every(isFreePoint)) return null
    const moved = unique.map(point => ({ point, origin: numericPoint(point)!, raw: { a: point.a, b: point.b } }))
    const distance = ({ origin }: DraggedPoint) => Math.hypot(origin.a - cursor.a, origin.b - cursor.b)
    const nearest = moved.reduce((best, item) => (distance(item) < distance(best) ? item : best))
    return { cursor, anchor: nearest.origin, points: moved, line: null, precision }
  }
  // A point bound to a line, circle or graph slides along it; constraint resolution keeps it there.
  if (object.type === 'point') {
    const origin = isDerivedPoint(object) ? null : numericPoint(object)
    if (!origin) return null
    // A bound point stays on its object, so only a free one takes the grid.
    return { cursor, anchor: isFreePoint(object) ? origin : null, points: [{ point: object, origin, raw: { a: object.a, b: object.b } }], line: null, precision }
  }
  // Lines given by an equation that depends on nothing else.
  if (object.type === 'lineWithEquation' && !object.definition) {
    const { n, func, startX, endX } = object
    return { cursor, anchor: UNSHIFTED, points: [], line: { object, raw: { n, func, startX, endX } }, precision }
  }
  // A line typed as an equation moves by changing its constant term.
  if (object.type === 'lineWithPoints' && object.equation && !object.definition) {
    const constraint = object.A.onOther.find(item => item.type === 'equationPoint')
    if (constraint?.type !== 'equationPoint') return null
    const { a, b, c } = constraint
    return { cursor, anchor: UNSHIFTED, points: [], line: { object, raw: { equation: object.equation, a, b, c } }, precision }
  }
  if (object.type === 'verLine' && !object.definition) return { cursor, anchor: UNSHIFTED, points: [], line: { object, raw: { x: object.x } }, precision }
  // A graph of its own (not built on parameters or other functions) moves as f(x − dx) + dy.
  if (object.type === 'function' && !object.definition) {
    return { cursor, anchor: UNSHIFTED, points: [], line: { object, raw: { func: object.func, translation: object.translation } }, precision }
  }
  const points = definingPoints(object, objects)
  return points ? dragged(points) : null
}

/** Move the dragged object by the cursor's offset from where it was grabbed. */
export function moveObjectDrag(drag: ObjectDrag, position: NumericPoint, snap?: (point: NumericPoint) => NumericPoint): void {
  let dx = position.a - drag.cursor.a
  let dy = position.b - drag.cursor.b
  let home = dx === 0 && dy === 0
  const snapping = snap !== undefined && drag.anchor !== null && !home
  if (snapping) {
    const { a, b } = snap({ a: drag.anchor!.a + dx, b: drag.anchor!.b + dy })
    dx = a - drag.anchor!.a
    dy = b - drag.anchor!.b
    home = dx === 0 && dy === 0
  }
  // Snapped coordinates stay readable: 0.6 + 0.8 is 1.4 here, not 1.4000000000000001.
  const settled = (value: number) => (snapping ? Number(value.toPrecision(14)) : value)
  if (drag.angle) {
    const { parameter, raw } = drag.angle
    parameter.value = home ? raw : angleTowards(position, parameter.value, parameter.min, parameter.max)
    return
  }
  // Back at the start, the stored values are restored exactly so history sees no change.
  for (const { point, origin, raw } of drag.points) {
    point.a = home ? raw.a : settled(origin.a + dx)
    point.b = home ? raw.b : settled(origin.b + dy)
  }
  const line = drag.line
  if (!line) return
  if (line.object.type === 'function') {
    const { object, raw } = line as Extract<DraggedLine, { object: FunctionCurve }>
    const base = raw.translation?.base ?? raw.func
    const offset = {
      dx: rounded((raw.translation?.dx ?? 0) + dx, drag.precision),
      dy: rounded((raw.translation?.dy ?? 0) + dy, drag.precision),
    }
    if (home || (offset.dx === (raw.translation?.dx ?? 0) && offset.dy === (raw.translation?.dy ?? 0))) {
      object.func = raw.func
      if (raw.translation) object.translation = raw.translation
      else delete object.translation
      return
    }
    if (offset.dx === 0 && offset.dy === 0) {
      object.func = base
      delete object.translation
      return
    }
    object.func = translatedExpression(base, offset.dx, offset.dy)
    object.translation = { base, ...offset }
    return
  }
  if (line.object.type === 'lineWithPoints') {
    const { object, raw } = line as Extract<DraggedLine, { object: LineWithPoints }>
    // F(x − dx, y − dy) = F(x, y) − (a·dx + b·dy)
    const shift = home ? 0 : raw.a * rounded(dx, drag.precision) + raw.b * rounded(dy, drag.precision)
    const equation = shiftedEquation(raw.equation.left, raw.equation.right, Number(shift.toPrecision(12)))
    const coefficients = equation === raw.equation ? raw : linearEquationOf(equation.left, equation.right, [])
    if (!coefficients) return
    object.equation = equation
    for (const helper of [object.A, object.B]) {
      for (const constraint of helper.onOther) {
        if (constraint.type === 'equationPoint') Object.assign(constraint, { a: coefficients.a, b: coefficients.b, c: coefficients.c })
      }
    }
    return
  }
  if (line.object.type === 'verLine') {
    const { raw } = line as Extract<DraggedLine, { object: VerticalLine }>
    line.object.x = home ? raw.x : settled(raw.x + dx)
    return
  }
  const { object, raw } = line as Extract<DraggedLine, { object: EquationLine }>
  if (home) {
    Object.assign(object, raw)
    return
  }
  // y = m(x - dx) + n + dy
  object.n = settled(raw.n + dy - object.m * dx)
  object.func = linearExpression(object.m, object.n)
  object.startX = raw.startX === null ? null : settled(raw.startX + dx)
  object.endX = raw.endX === null ? null : settled(raw.endX + dx)
}
