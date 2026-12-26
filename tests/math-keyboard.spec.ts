import { expect, test, type Page } from '@playwright/test'

const input = (page: Page) => page.locator('#giris')
const keyboard = (page: Page) => page.locator('#mathKeyboard')
/** A visible key of the open tab, by its label. */
const key = (page: Page, label: string) => keyboard(page).locator('.math-keyboard-page:not([hidden]) .math-key', { hasText: label }).filter({
  has: page.locator(`xpath=self::*[normalize-space(.)="${label}"]`),
})
const press = async (page: Page, ...labels: string[]) => {
  for (const label of labels) await key(page, label).click()
}
const selection = (page: Page) => input(page).evaluate((element: HTMLInputElement) =>
  element.value.slice(element.selectionStart!, element.selectionEnd!))

test.describe('masaüstü', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await expect(input(page)).toBeVisible()
  })

  test('klavye düğmesi açar; fonksiyon tuşu parantezin içine yazar ve ⏎ gönderir', async ({ page }) => {
    await expect(keyboard(page)).toBeHidden()
    await page.locator('#keyboardToggle').click()
    await expect(keyboard(page)).toBeVisible()
    await expect(input(page)).toHaveAttribute('inputmode', 'none')
    await expect(input(page)).toBeFocused()
    await page.locator('#keyboardtab-functions').click()
    await press(page, 'sin')
    await expect(input(page)).toHaveValue('sin()')
    await page.locator('#keyboardtab-numbers').click()
    await press(page, '2', 'x')
    await expect(input(page)).toHaveValue('sin(2x)')
    await press(page, '⏎')
    await expect(input(page)).toHaveValue('')
    await expect(page.locator('#objectsContainer .expr-block input[readonly]')).toHaveValue('f: y = sin(2x)')
    await page.locator('#keyboardToggle').click()
    await expect(keyboard(page)).toBeHidden()
    expect(await input(page).getAttribute('inputmode')).toBeNull()
  })

  test('komut tuşu şablonu yerleştirir; yer tutucular klavyeyle doldurulur', async ({ page }) => {
    await page.locator('#keyboardToggle').click()
    await page.locator('#keyboardtab-commands').click()
    await press(page, 'Dizi(Fonksiyon (n), Başlangıç, Bitiş)')
    await expect(input(page)).toHaveValue('Dizi(<Fonksiyon (n)>, <Başlangıç>, <Bitiş>)')
    expect(await selection(page)).toBe('<Fonksiyon (n)>')
    await page.locator('#keyboardtab-numbers').click()
    await press(page, '1', '÷', 'n', '⇥', '1', '⏎')
    await expect(page.locator('#snackContent')).toHaveText('Şablondaki <Bitiş> alanını doldurun.')
    expect(await selection(page)).toBe('<Bitiş>')
    await press(page, '5', '⏎')
    await expect(page.locator('#objectsContainer .expr-block input[readonly]')).toHaveValue('aₙ = Dizi(1/n,1,5)')
  })

  test('⌫ ve ok tuşları imleçte düzenler', async ({ page }) => {
    await page.locator('#keyboardToggle').click()
    await press(page, '1', '2', '←', '3')
    await expect(input(page)).toHaveValue('132')
    await press(page, '⌫')
    await expect(input(page)).toHaveValue('12')
    await press(page, '→', '(')
    // The input pairs brackets; ⌫ removes an empty pair.
    await expect(input(page)).toHaveValue('12()')
    await press(page, '⌫')
    await expect(input(page)).toHaveValue('12')
    await page.locator('#keyboardtab-letters').click()
    await press(page, 'ş', 'i')
    await expect(input(page)).toHaveValue('12şi')
  })
})

test.describe('dokunmatik ekran', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

  test('giriş alanına ilk dokunuş klavyeyi açar ve sistem klavyesini bastırır', async ({ page }) => {
    await page.goto('/')
    await page.locator('#panelHandle').tap()
    await input(page).tap()
    await expect(keyboard(page)).toBeVisible()
    await expect(input(page)).toHaveAttribute('inputmode', 'none')
    await key(page, '7').tap()
    await expect(input(page)).toHaveValue('7')
  })

  test('klavye her sekmede aynı yüksekliktedir; giriş alanı üstünde açık kalır', async ({ page }) => {
    await page.goto('/')
    await page.locator('#panelHandle').tap()
    await input(page).tap()
    await expect(keyboard(page)).toBeVisible()
    const heights: number[] = []
    for (const tab of ['numbers', 'functions', 'letters', 'commands']) {
      await page.locator(`#keyboardtab-${tab}`).tap()
      heights.push(Math.round((await keyboard(page).boundingBox())!.height))
    }
    expect(new Set(heights).size).toBe(1)
    const field = (await input(page).boundingBox())!
    expect(field.y + field.height).toBeLessThanOrEqual((await keyboard(page).boundingBox())!.y)
  })

  test('⌫ ← → ⇥ ⏎ çizili simgeyle görünür; ⏎ açık mavi, ⌫ açık kırmızıdır', async ({ page }) => {
    await page.goto('/')
    await page.locator('#panelHandle').tap()
    await input(page).tap()
    for (const label of ['⌫', '←', '→', '⇥', '⏎']) {
      const button = key(page, label)
      await expect(button).toBeVisible()
      const icon = (await button.locator('svg.math-key-icon').boundingBox())!
      expect(icon.width).toBeGreaterThanOrEqual(22)
    }
    await expect(key(page, '⏎')).toHaveCSS('background-color', 'rgb(219, 234, 254)')
    await expect(key(page, '⌫')).toHaveCSS('background-color', 'rgb(253, 232, 232)')
    await expect(key(page, '⏎')).toHaveCSS('color', 'rgb(29, 78, 216)')
    await expect(key(page, '⌫')).toHaveCSS('color', 'rgb(185, 28, 28)')
    await key(page, '7').tap()
    await key(page, '⌫').tap()
    await expect(input(page)).toHaveValue('')
  })

  test('Araçlar sekmesinde klavye gizlenir, Cebir’e dönünce yeniden görünür', async ({ page }) => {
    await page.goto('/')
    await page.locator('#panelHandle').tap()
    await input(page).tap()
    await expect(keyboard(page)).toBeVisible()
    await page.locator('#tabTools').tap()
    await expect(keyboard(page)).toBeHidden()
    await expect(page.locator('#rightWrapper')).not.toHaveClass(/has-keyboard/)
    await expect(page.locator('#paneltool-circleradius')).toBeVisible()
    await page.locator('#tabAlgebra').tap()
    await expect(keyboard(page)).toBeVisible()
    await expect(page.locator('#rightWrapper')).toHaveClass(/has-keyboard/)
    // The tools tab of a sheet whose keyboard was closed does not open it.
    await page.locator('#keyboardToggle').tap()
    await page.locator('#tabTools').tap()
    await page.locator('#tabAlgebra').tap()
    await expect(keyboard(page)).toBeHidden()
  })
})

// A smart board whose touch frame acts as a mouse: fine primary pointer, many touch points.
test.describe('akıllı tahta', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'maxTouchPoints', { get: () => 20 }))
    await page.goto('/')
    await expect(input(page)).toBeVisible()
  })

  test('giriş alanına dokununca klavye açılır; kapatılınca o alanda kapalı kalır', async ({ page }) => {
    await input(page).click()
    await expect(keyboard(page)).toBeVisible()
    await expect(input(page)).toHaveAttribute('inputmode', 'none')
    await page.locator('#keyboardToggle').click()
    await expect(keyboard(page)).toBeHidden()
    await page.locator('#canvas').click({ position: { x: 300, y: 300 } })
    await input(page).click()
    await expect(keyboard(page)).toBeHidden()
  })

  test('kart düzenlenirken klavye karta yazar; düzenleme bitince giriş alanına döner', async ({ page }) => {
    await input(page).fill('(1,2)')
    await input(page).press('Enter')
    const card = page.locator('#objectsContainer .expr-block input').first()
    await expect(card).toHaveValue('A=(1,2)')
    await card.dblclick()
    await expect(card).not.toHaveAttribute('readonly')
    await expect(keyboard(page)).toBeVisible()
    await card.evaluate((element: HTMLInputElement) => element.setSelectionRange(element.value.indexOf('('), element.value.length))
    await press(page, '(', '3', ',', '4')
    await expect(card).toHaveValue('A = (3,4)')
    await expect(input(page)).toHaveValue('')
    await press(page, '⏎')
    await expect(card).toHaveAttribute('readonly', '')
    await expect(card).toHaveValue('A=(3,4)')
    await press(page, '5')
    await expect(input(page)).toHaveValue('5')
    await expect(card).toHaveValue('A=(3,4)')
  })

  test('soru penceresinde klavye pencereye taşınır ve ⏎ Tamam gibi gönderir', async ({ page }) => {
    await page.evaluate(() => window.drAW2DToolbar!.selectToolByAction('circleradius', { showToast: false }))
    await page.locator('#canvas').click({ position: { x: 300, y: 700 } })
    const dialog = page.locator('#promptDialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.locator('#mathKeyboard')).toBeVisible()
    await page.locator('#promptInput').evaluate((element: HTMLInputElement) => element.select())
    await press(page, '2', '.', '5')
    await expect(page.locator('#promptInput')).toHaveValue('2.5')
    await press(page, '⏎')
    await expect(dialog).toBeHidden()
    await expect(page.locator('#objectsContainer .expr-block input').first()).toHaveValue(/Çember\(A,2\.5\)$/)
    await expect(page.locator('#rightWrapper #mathKeyboard')).toBeAttached()
  })

  test('yardım aramasında klavye arama kutusunun altına taşınır, kapanınca panele döner', async ({ page }) => {
    await page.locator('#helpMenuButton').click()
    const search = page.locator('#helpSearch')
    await expect(search).toBeFocused()
    await expect(page.locator('.help-search + #mathKeyboard')).toBeVisible()
    await page.locator('#keyboardtab-letters').click()
    await press(page, 'ç', 'e')
    await expect(search).toHaveValue('çe')
    await page.locator('#help-popup .help-close').click()
    await page.locator('#keyboardtab-numbers').click()
    await press(page, '7')
    await expect(page.locator('#rightWrapper #mathKeyboard')).toBeVisible()
    await expect(input(page)).toHaveValue('7')
  })
})

test.describe('büyük harf', () => {
  test('⇧ bir harfi ya da kilitliyken bütün harfleri büyük yazar', async ({ page }) => {
    await page.goto('/')
    await page.locator('#keyboardToggle').click()
    await page.locator('#keyboardtab-letters').click()
    const shift = keyboard(page).locator('.math-key[title="Büyük/Küçük harf"]')
    await shift.click()
    await expect(shift).toHaveAttribute('aria-pressed', 'true')
    await press(page, 'İ', 'a')
    await expect(input(page)).toHaveValue('İa')
    await expect(shift).toHaveAttribute('aria-pressed', 'false')
    await shift.click()
    await shift.click()
    await expect(shift).toHaveClass(/\bis-locked\b/)
    await press(page, 'I', 'Ş')
    await expect(input(page)).toHaveValue('İaIŞ')
    await shift.click()
    await press(page, 'ı')
    await expect(input(page)).toHaveValue('İaIŞı')
  })
})
