import { expect, test } from '@playwright/test'
import { beginObjectDrag, moveObjectDrag, shiftedEquation } from '../src/app/object-drag'
import { describeCard, editText, formatGeneralLine } from '../src/app/object-cards'
import { classifyLinearEquation } from '../src/commands/expressions'
import { parseCommand } from '../src/commands/parser'
import { prepareCommand } from '../src/commands/prepare'
import { recomputeDefinitions } from '../src/document/definitions'
import { collectDependents, resolveConstraints } from '../src/document/dependencies'
import { parseDocument, serializeDocument } from '../src/document/file-format'
import { redefineObject } from '../src/document/redefine'
import type { GeometryDocumentObject, Parameter } from '../src/geometry/function-types'
import { numericPoint } from '../src/geometry/primitives'
import { slopeOf } from '../src/geometry/constructions'

// A line typed as a linear equation (2x+3y-6=0) is a line, kept as typed (2026-12-26).

function documentWith(...sources: string[]) {
  const objects: GeometryDocumentObject[] = []
  let nextId = 0
  const prepare = (command: Parameters<typeof prepareCommand>[0]) =>
    prepareCommand(command, objects, { nextId, randomColor: () => '#123456' })
  const run = (source: string) => {
    const parsed = parseCommand(source)
    if (!parsed.ok) throw new Error(parsed.error)
    const prepared = prepare(parsed.command)
    if (!prepared.ok) throw new Error(`${source}: ${prepared.error}`)
    objects.push(...prepared.objects)
    nextId = prepared.nextId
    resolveConstraints(objects)
    return prepared.objects.find(object => object.id === prepared.activeId)!
  }
  for (const source of sources) run(source)
  const named = (name: string) => {
    const object = objects.find(item => item.name === name)
    if (!object) throw new Error(`Nesne yok: ${name}`)
    return object
  }
  const context = { objects }
  const card = (name: string) => describeCard(named(name), context)
  const set = (name: string, value: number) => {
    (named(name) as Parameter).value = value
    recomputeDefinitions(objects, prepare, [name])
    resolveConstraints(objects)
  }
  const edit = (name: string, text: string) => {
    const target = named(name)
    const result = redefineObject(objects, target, text, editText(target, context)!, prepare)
    if (result.ok) {
      for (const id of result.remove) objects.splice(objects.findIndex(object => object.id === id), 1)
      objects.push(...result.append)
      nextId = Math.max(nextId, ...objects.map(object => (object.id ?? 0) + 1))
      recomputeDefinitions(objects, prepare, result.changedNames)
      resolveConstraints(objects)
    }
    return result
  }
  return { objects, run, named, card, set, edit }
}

/** The line's points as plain numbers, to check that they satisfy a·x + b·y + c = 0. */
function onLine(object: GeometryDocumentObject, a: number, b: number, c: number): boolean {
  if (object.type !== 'lineWithPoints') return false
  return [object.A, object.B].every(point => {
    const location = numericPoint(point)
    return location !== null && Math.abs(a * location.a + b * location.b + c) < 1e-9
  })
}

test('doğrusallık ifadenin biçimine göre anlaşılır, kaydırıcının o anki değerine göre değil', () => {
  expect(classifyLinearEquation('(2x+3y-6)-(0)')).toEqual({ a: 2, b: 3, c: -6 })
  expect(classifyLinearEquation('(x)-(2 * y)')).toEqual({ a: 1, b: -2, c: 0 })
  expect(classifyLinearEquation('((x+y)/2)-(1)')).toEqual({ a: 0.5, b: 0.5, c: -1 })
  expect(classifyLinearEquation('(3 * x)-(6)')).toEqual({ a: 3, b: 0, c: -6 })
  expect(classifyLinearEquation('(x^1+y)-(0)')).toEqual({ a: 1, b: 1, c: 0 })
  for (const curve of ['(x*y)-(1)', '(x^2+y)-(0)', '(x/y)-(1)', '(sin(x)+y)-(0)', '(x^2+y^2)-(4)']) {
    expect(classifyLinearEquation(curve)).toBeNull()
  }
  const zero = new Map([['a', 0]])
  // a·x·x is a curve even while a = 0; x^a is never a line.
  expect(classifyLinearEquation('(a * x * x+y)-(0)', zero)).toBeNull()
  expect(classifyLinearEquation('(x^a+y)-(0)', new Map([['a', 1]]))).toBeNull()
  expect(classifyLinearEquation('(a * x+y)-(0)', zero)).toEqual({ a: 0, b: 1, c: 0 })
  // A divisor may be a slider: at 0 the line is undefined, not a curve.
  const divided = classifyLinearEquation('(x/a+y)-(0)', zero)
  expect(divided?.a).toBe(Infinity)
})

test('2x+3y-6=0 bir doğrudur ve kartta yazıldığı gibi kalır', () => {
  const doc = documentWith('2x+3y-6=0')
  const line = doc.objects.find(object => object.type === 'lineWithPoints')!
  expect(line).toMatchObject({ type: 'lineWithPoints', equation: { left: '2x+3y-6', right: '0' } })
  expect(onLine(line, 2, 3, -6)).toBe(true)
  expect(doc.card(line.name!)).toMatchObject({ input: `${line.name}: 2x+3y-6 = 0`, output: [] })
  expect(editText(line, { objects: doc.objects })).toBe(`${line.name}: 2x+3y-6 = 0`)
  expect(slopeOf(line)).toBeCloseTo(-2 / 3, 12)
  // Its hidden points are not listed and go with it.
  const helpers = doc.objects.filter(object => object.type === 'point')
  expect(helpers).toHaveLength(2)
  expect(helpers.every(point => point.name === null && point.visibility === false)).toBe(true)
  expect(collectDependents(doc.objects, [helpers[0]!.id!]).has(line.id!)).toBe(true)
})

test('yatay ve dikey doğrular, x = 2y; doğrusal olmayan denklem eğri kalır', () => {
  const doc = documentWith('2y=4', '3x=6', 'x=2y', 'x^2+y^2=4', 'x*y=1')
  const lines = doc.objects.filter(object => object.type === 'lineWithPoints')
  expect(lines).toHaveLength(3)
  const [horizontal, vertical, through] = lines
  expect(onLine(horizontal!, 0, 2, -4)).toBe(true)
  expect(slopeOf(horizontal!)).toBe(0)
  expect(onLine(vertical!, 3, 0, -6)).toBe(true)
  expect(slopeOf(vertical!)).toBeNull()
  expect(numericPoint((vertical as Extract<GeometryDocumentObject, { type: 'lineWithPoints' }>).A)).toEqual({ a: 2, b: 0 })
  expect(onLine(through!, 1, -2, 0)).toBe(true)
  expect(doc.objects.filter(object => object.type === 'implicit')).toHaveLength(2)
})

test('(2,3) noktasının 2x+3y-6=0 doğrusuna göre simetriği alınır', () => {
  const doc = documentWith('2x+3y-6=0', 'A=(2,3)')
  const line = doc.objects.find(object => object.type === 'lineWithPoints')!
  const image = doc.run(`Yansıt(A,${line.name})`)
  const location = numericPoint(image as Parameters<typeof numericPoint>[0])!
  expect(location.a).toBeCloseTo(-2 / 13, 12)
  expect(location.b).toBeCloseTo(-3 / 13, 12)
})

test('dik, paralel doğru, kesişim ve doğrunun yansıması doğru gibi çalışır', () => {
  const doc = documentWith('2x+3y-6=0', 'P=(0,0)')
  const line = doc.objects.find(object => object.type === 'lineWithPoints')!
  const perpendicular = doc.run(`DikDoğru(P,${line.name})`)
  expect(slopeOf(perpendicular)).toBeCloseTo(3 / 2, 12)
  const parallel = doc.run(`ParalelDoğru(P,${line.name})`)
  expect(slopeOf(parallel)).toBeCloseTo(-2 / 3, 12)
  const crossing = doc.run(`Kesiştir(${line.name},${perpendicular.name})`)
  const foot = numericPoint(crossing as Parameters<typeof numericPoint>[0])!
  expect(foot.a).toBeCloseTo(12 / 13, 12)
  expect(foot.b).toBeCloseTo(18 / 13, 12)
  const mirror = doc.run('x=0')
  const image = doc.run(`Yansıt(${line.name},${mirror.name})`)
  expect(slopeOf(image)).toBeCloseTo(2 / 3, 12)
})

test('kaydırıcı katsayıyı değiştirir; y katsayısı 0 olunca doğru dikeye geçer, ikisi 0 olunca tanımsız olur', () => {
  const doc = documentWith('a=1', 'b=1', 'a*x+b*y=6')
  const line = doc.objects.find(object => object.type === 'lineWithPoints')!
  expect(line.definition).toMatchObject({ kind: 'implicit', left: 'a*x+b*y', right: '6' })
  expect(doc.card(line.name!)).toMatchObject({ input: `${line.name}: a*x+b*y = 6`, output: [`${line.name}: x+y-6 = 0`] })
  doc.set('b', 0)
  expect(onLine(line, 1, 0, -6)).toBe(true)
  expect(slopeOf(line)).toBeNull()
  expect(doc.card(line.name!).output).toEqual([`${line.name}: x-6 = 0`])
  doc.set('a', 0)
  expect(numericPoint((line as Extract<GeometryDocumentObject, { type: 'lineWithPoints' }>).A)).toBeNull()
  expect(doc.card(line.name!).output).toEqual(['∅'])
  doc.set('b', 2)
  expect(onLine(line, 0, 2, -6)).toBe(true)
  expect(doc.card(line.name!).input).toBe(`${line.name}: a*x+b*y = 6`)
  // Re-preparing would make new hidden points: the two stay the same.
  expect(doc.objects.filter(object => object.type === 'point')).toHaveLength(2)
})

test('karttan düzenlenen denklem yeni doğruyu verir; ona bağlı yapılar kalır', () => {
  const doc = documentWith('2x+3y-6=0', 'A=(2,3)')
  const line = doc.objects.find(object => object.type === 'lineWithPoints')!
  const image = doc.run(`Yansıt(A,${line.name})`)
  expect(doc.edit(line.name!, `${line.name}: y=0`).ok).toBe(false)
  expect(doc.edit(line.name!, `${line.name}: x+y=0`)).toMatchObject({ ok: true })
  expect(line).toMatchObject({ type: 'lineWithPoints', equation: { left: 'x+y', right: '0' } })
  expect(onLine(line, 1, 1, 0)).toBe(true)
  expect(numericPoint(image as Parameters<typeof numericPoint>[0])).toEqual({ a: -3, b: -2 })
  expect(doc.objects.filter(object => object.type === 'point')).toHaveLength(4)
})

test('sürüklenen doğrunun yalnız sabit terimi değişir; başlangıca dönünce değerler aynen geri gelir', () => {
  expect(shiftedEquation('2x+3y-6', '0', 2)).toEqual({ left: '2x+3y-8', right: '0' })
  expect(shiftedEquation('2x+3y-6', '0', -6)).toEqual({ left: '2x+3y', right: '0' })
  expect(shiftedEquation('2x+3y', '6', 3)).toEqual({ left: '2x+3y', right: '9' })
  expect(shiftedEquation('x', '2y', -1)).toEqual({ left: 'x+1', right: '2y' })
  expect(shiftedEquation('x^2+y', '0', 1)).toEqual({ left: 'x^2+y', right: '1' })
  expect(shiftedEquation('x^2+y', 'x', 1)).toEqual({ left: 'x^2+y-1', right: 'x' })
  expect(shiftedEquation('2(x+1)', 'y', 1)).toEqual({ left: '2(x+1)-1', right: 'y' })

  const doc = documentWith('2x+3y-6=0')
  const line = doc.objects.find(object => object.type === 'lineWithPoints')! as Extract<GeometryDocumentObject, { type: 'lineWithPoints' }>
  const drag = beginObjectDrag(line, doc.objects, { a: 0, b: 2 })!
  expect(drag).not.toBeNull()
  moveObjectDrag(drag, { a: 1, b: 2 })
  resolveConstraints(doc.objects)
  expect(line.equation).toEqual({ left: '2x+3y-8', right: '0' })
  expect(onLine(line, 2, 3, -8)).toBe(true)
  expect(doc.card(line.name!).input).toBe(`${line.name}: 2x+3y-8 = 0`)
  moveObjectDrag(drag, { a: 0, b: 2 })
  resolveConstraints(doc.objects)
  expect(line.equation).toEqual({ left: '2x+3y-6', right: '0' })
  expect(onLine(line, 2, 3, -6)).toBe(true)
  // A line on sliders is not dragged.
  const sliders = documentWith('k=1', 'x+y=k')
  const onSlider = sliders.objects.find(object => object.type === 'lineWithPoints')!
  expect(beginObjectDrag(onSlider, sliders.objects, { a: 0, b: 1 })).toBeNull()
})

test('genel denklem kartta sayılarıyla yazılır', () => {
  expect(formatGeneralLine(2, 3, -6)).toBe('2x+3y-6 = 0')
  expect(formatGeneralLine(1, -1, 0)).toBe('x-y = 0')
  expect(formatGeneralLine(-1, 0, 2.5)).toBe('-x+2.50 = 0')
  expect(formatGeneralLine(0, 0, 0)).toBe('0 = 0')
})

test('denklemli doğru dosyaya kaydedilip açılınca aynı kalır', () => {
  const doc = documentWith('k=2', 'x+k*y=4')
  const text = serializeDocument({ objects: doc.objects })
  const parsed = parseDocument(text)
  expect(parsed.ok).toBe(true)
  if (!parsed.ok) return
  const line = parsed.objects.find(object => object.type === 'lineWithPoints')!
  expect(line).toMatchObject({ equation: { left: 'x+k*y', right: '4' } })
  resolveConstraints(parsed.objects)
  expect(onLine(line, 1, 2, -4)).toBe(true)
})
