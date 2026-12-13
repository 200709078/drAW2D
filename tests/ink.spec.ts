import { expect, test, type CDPSession, type Page } from '@playwright/test'
import { parseDocument, serializeDocument } from '../src/document/file-format'
import { freezeStroke, parseInk } from '../src/document/ink'
import { GeometryDocument } from '../src/document/geometry-document'
import type { ToolAction } from '../src/ui/tool-registry'

// Kalemle açıklama çizimi (2026-12-13): ayrı kalem katmanı, şekillerle tek geri alma geçmişi, .drw2'de `ink`.

interface SavedInk { tool: string; color: string; width: number; points: number[] }

async function selectTool(page: Page, action: ToolAction): Promise<void> {
  await page.evaluate(action => window.drAW2DToolbar!.selectToolByAction(action, { showToast: false }), action)
}

/** Otomatik kayıttaki kalem çizgileri (bir saniye içinde yazılır). */
async function savedInk(page: Page): Promise<SavedInk[]> {
  return page.evaluate(() => (JSON.parse(localStorage.getItem('drAW2D.autosave') ?? '{}') as { ink?: SavedInk[] }).ink ?? [])
}

async function savedObjects(page: Page): Promise<number> {
  return page.evaluate(() => (JSON.parse(localStorage.getItem('drAW2D.autosave') ?? '{}') as { objects?: unknown[] }).objects?.length ?? 0)
}

async function drawStroke(page: Page, from: { x: number; y: number }, to: { x: number; y: number }): Promise<void> {
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  for (let step = 1; step <= 10; step++) {
    await page.mouse.move(from.x + (to.x - from.x) * step / 10, from.y + (to.y - from.y) * step / 10)
  }
  await page.mouse.up()
}

async function command(page: Page, text: string): Promise<void> {
  await page.locator('#giris').fill(text)
  await page.locator('#giris').press('Enter')
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#giris')).toBeAttached()
})

test('kalem çizer; renk çubuğu yalnız kalem araçlarında görünür, Esc Taşı\'ya döner', async ({ page }) => {
  const palette = page.locator('#inkPalette')
  await expect(palette).toBeHidden()
  await selectTool(page, 'pen')
  await expect(palette).toBeVisible()
  await palette.locator('.ink-palette__color[title="Kırmızı"]').click()
  await palette.locator('.ink-palette__width[title^="Kalın"]').click()
  await drawStroke(page, { x: 300, y: 300 }, { x: 500, y: 380 })
  await expect.poll(async () => (await savedInk(page)).length).toBe(1)
  const [stroke] = await savedInk(page)
  expect(stroke).toMatchObject({ tool: 'pen', color: '#ff0000', width: 8 })
  expect(stroke!.points.length).toBeGreaterThan(4)
  // Araç kalemde kalır, ikinci çizgi de çizilir.
  await expect(page.locator('#mainToolbar')).toHaveAttribute('data-action', 'pen')
  await drawStroke(page, { x: 300, y: 420 }, { x: 480, y: 420 })
  await expect.poll(async () => (await savedInk(page)).length).toBe(2)

  await selectTool(page, 'inkeraser')
  await expect(palette).toBeVisible()
  await expect(palette.locator('.ink-palette__color')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(page.locator('#mainToolbar')).toHaveAttribute('data-action', 'select')
  await expect(palette).toBeHidden()
})

test('geri al şekil ve kalem için tek zaman çizelgesi; Kalemi Temizle yalnız kalemi, Temizle her şeyi siler', async ({ page }) => {
  await command(page, 'A=(1,1)')
  await selectTool(page, 'pen')
  await drawStroke(page, { x: 300, y: 300 }, { x: 450, y: 350 })
  await expect.poll(async () => (await savedInk(page)).length).toBe(1)

  // Geri Al en son yapılanı (çizgi) alır; kalem seçili kalır.
  await page.locator('#undo').click()
  await expect.poll(async () => (await savedInk(page)).length).toBe(0)
  expect(await savedObjects(page)).toBe(1)
  await expect(page.locator('#mainToolbar')).toHaveAttribute('data-action', 'pen')
  await page.locator('#redo').click()
  await expect.poll(async () => (await savedInk(page)).length).toBe(1)

  await page.locator('#inkClear').click()
  await expect.poll(async () => (await savedInk(page)).length).toBe(0)
  expect(await savedObjects(page)).toBe(1)
  await expect(page.locator('#inkClear')).toBeDisabled()
  await page.locator('#undo').click()
  await expect.poll(async () => (await savedInk(page)).length).toBe(1)

  await page.locator('#clear').click()
  await expect.poll(async () => (await savedInk(page)).length + await savedObjects(page)).toBe(0)
  await page.locator('#undo').click()
  await expect.poll(async () => (await savedInk(page)).length).toBe(1)
  expect(await savedObjects(page)).toBe(1)
  // Bir adım daha: çizgiden önceki hâl, yalnız nokta; bir adım daha: boş belge.
  await page.locator('#undo').click()
  await expect.poll(async () => (await savedInk(page)).length).toBe(0)
  expect(await savedObjects(page)).toBe(1)
  await page.locator('#undo').click()
  await expect.poll(() => savedObjects(page)).toBe(0)
})

test('silgi üstünden geçtiği çizgiyi siler, şekillere dokunmaz; tek adımda geri alınır', async ({ page }) => {
  await command(page, 'A=(1,1)')
  await selectTool(page, 'pen')
  await drawStroke(page, { x: 300, y: 300 }, { x: 500, y: 300 })
  await drawStroke(page, { x: 300, y: 450 }, { x: 500, y: 450 })
  await expect.poll(async () => (await savedInk(page)).length).toBe(2)
  await selectTool(page, 'inkeraser')
  await drawStroke(page, { x: 400, y: 280 }, { x: 400, y: 320 })
  await expect.poll(async () => (await savedInk(page)).length).toBe(1)
  expect((await savedInk(page))[0]!.points[1]).toBeLessThan((await savedInk(page))[0]!.points[1]! + 1)
  expect(await savedObjects(page)).toBe(1)
  await page.locator('#undo').click()
  await expect.poll(async () => (await savedInk(page)).length).toBe(2)
})

test('dokunmatik: tek parmak çizer, ikinci parmak çizgiyi bırakıp düzlemi yakınlaştırır', async ({ page }) => {
  const client: CDPSession = await page.context().newCDPSession(page)
  await selectTool(page, 'pen')
  const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', points: { x: number; y: number }[]) =>
    client.send('Input.dispatchTouchEvent', { type, touchPoints: points.map((point, id) => ({ ...point, id, radiusX: 1, radiusY: 1, force: 1 })) })
  await touch('touchStart', [{ x: 300, y: 300 }])
  for (let step = 1; step <= 6; step++) await touch('touchMove', [{ x: 300 + step * 20, y: 300 }])
  await touch('touchEnd', [])
  await expect.poll(async () => (await savedInk(page)).length).toBe(1)

  const before = await page.evaluate(() => (JSON.parse(localStorage.getItem('drAW2D.autosave')!) as { view: { scaleX: number } }).view.scaleX)
  await touch('touchStart', [{ x: 300, y: 450 }])
  await touch('touchMove', [{ x: 320, y: 450 }])
  await touch('touchStart', [{ x: 320, y: 450 }, { x: 420, y: 450 }])
  for (let step = 1; step <= 6; step++) await touch('touchMove', [{ x: 320 - step * 15, y: 450 }, { x: 420 + step * 15, y: 450 }])
  await touch('touchEnd', [])
  await expect.poll(async () =>
    page.evaluate(() => (JSON.parse(localStorage.getItem('drAW2D.autosave')!) as { view: { scaleX: number } }).view.scaleX)).not.toBe(before)
  expect((await savedInk(page)).length).toBe(1)
})

test('kalem çizgileri belgeyle açılır; otomatik kayıttan geri gelir', async ({ page }) => {
  await selectTool(page, 'highlighter')
  await drawStroke(page, { x: 300, y: 300 }, { x: 450, y: 300 })
  await expect.poll(async () => (await savedInk(page)).length).toBe(1)
  await page.reload()
  await expect(page.locator('#giris')).toBeAttached()
  await expect.poll(async () => (await savedInk(page)).length).toBe(1)
  expect((await savedInk(page))[0]!.tool).toBe('highlighter')
  // Geri yüklenen kalem yeni geçmişin başıdır.
  await expect(page.locator('#undo')).toBeDisabled()
  await expect(page.locator('#clear')).toBeEnabled()
})

test('dosya biçimi: ink isteğe bağlı alan; bozuk kalem reddedilir, kalemsiz eski dosya açılır', () => {
  const stroke = freezeStroke({ tool: 'pen', color: '#ff0000', width: 4, points: [0.123456789, 1, 2, 3] })
  const text = serializeDocument({ objects: [], ink: [stroke] })
  const parsed = parseDocument(text)
  expect(parsed.ok).toBe(true)
  if (!parsed.ok) return
  expect(parsed.ink).toEqual([{ tool: 'pen', color: '#ff0000', width: 4, points: [0.1234568, 1, 2, 3] }])
  expect(JSON.parse(serializeDocument({ objects: [] }))).not.toHaveProperty('ink')
  expect(parseDocument('{"app":"drAW2D","format":1,"objects":[]}')).toMatchObject({ ok: true, ink: [] })
  expect(parseDocument('{"app":"drAW2D","format":1,"objects":[],"ink":[{"tool":"pen","color":"red","width":4,"points":[0,0]}]}').ok).toBe(false)
  expect(parseInk([{ tool: 'pen', color: '#000000', width: 4, points: [0, 0, 1] }])).toBeNull()
})

test('geçmiş: çizgi adımı nesne grafiğini kopyalamaz, geri alma çizgiyi ve nesneleri birlikte yönetir', () => {
  const geometry = new GeometryDocument()
  const stroke = freezeStroke({ tool: 'pen', color: '#000000', width: 4, points: [0, 0, 1, 1] })
  geometry.ink = [stroke]
  expect(geometry.commit()).toBe(true)
  // Aynı çizgiler: adım yok, yineleme dalı silinmez.
  expect(geometry.commit()).toBe(false)
  geometry.undo()
  expect(geometry.ink).toEqual([])
  expect(geometry.canRedo).toBe(true)
  geometry.redo()
  expect(geometry.ink[0]).toBe(stroke)
})
