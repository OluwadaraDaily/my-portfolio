import { test, expect } from '@playwright/test'

for (const path of ['/', '/projects/account-manager']) {
  test(`${path} renders a heading with no console errors`, async ({ page }) => {
    const errors = []
    page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()))
    page.on('pageerror', (err) => errors.push(err.message))

    await page.goto(path)
    await expect(page.getByRole('heading').first()).toBeVisible()
    expect(errors).toEqual([])
  })
}
