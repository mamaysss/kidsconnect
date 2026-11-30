import { expect, test } from '@playwright/test'

test('каталог: фильтр хранится в URL и переживает перезагрузку', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Силовой спорт' })).toBeVisible()

  await page.getByRole('tab', { name: 'Бесплатные' }).click()
  await expect(page).toHaveURL(/tab=free/)
  await expect(page.getByText('3200 руб. 8 занятий')).toHaveCount(0)

  await page.reload()
  await expect(page.getByRole('tab', { name: 'Бесплатные' })).toHaveAttribute('aria-selected', 'true')
})

test('поиск без результатов показывает подсказку', async ({ page }) => {
  await page.goto('/?q=несуществующий')
  await expect(page.getByText('Ничего не найдено')).toBeVisible()
})

test('страница кружка: запись отправляется один раз', async ({ page }) => {
  await page.goto('/courses/7')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Лёгкая атлетика')
  const btn = page.getByRole('button', { name: 'Записаться' })
  await btn.dblclick()
  await expect(page.getByRole('button', { name: 'Заявка отправлена' })).toBeDisabled()
})

test('несуществующий кружок -> 404', async ({ page }) => {
  const res = await page.goto('/courses/9999')
  expect(res?.status()).toBe(404)
})

test('sitemap и robots доступны', async ({ request }) => {
  expect((await request.get('/sitemap.xml')).ok()).toBe(true)
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:')
})
