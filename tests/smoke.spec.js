import { test, expect } from '@playwright/test'

const pages = [
  { path: '/', heading: /Nice to meet you/ },
  { path: '/projects/account-manager', heading: 'Account Manager' }
]

for (const { path, heading } of pages) {
  test(`${path} renders its heading with no console errors`, async ({ page }) => {
    const errors = []
    page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()))
    page.on('pageerror', (err) => errors.push(err.message))

    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()
    // The heading is in the prerendered HTML; wait for Vue to hydrate so its errors count.
    await page.waitForFunction(() => document.querySelector('#app').__vue_app__)
    expect(errors).toEqual([])
  })
}
