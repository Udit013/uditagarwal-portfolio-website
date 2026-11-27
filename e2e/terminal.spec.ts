import { test, expect, assertNoErrors } from './fixtures'
import type { Page } from '@playwright/test'

/** Terminal UX: completion, history, error recovery, chat, and new commands. */

async function openTerminal(page: Page) {
  await page.getByRole('button', { name: /Open terminal/ }).click()
  const input = page.locator('#term-input')
  await expect(input).toBeFocused()
  const out = page.getByRole('log', { name: 'Terminal output' })
  const run = async (cmd: string) => {
    await input.fill(cmd)
    await input.press('Enter')
  }
  return { input, out, run }
}

test.describe('terminal UX', () => {
  test('Tab completes without moving focus, including built-in commands', async ({ ready }) => {
    const { input } = await openTerminal(ready)
    for (const [typed, done] of [['proj', 'projects'], ['cl', 'clear'], ['hist', 'history']]) {
      await input.fill(typed)
      await input.press('Tab')
      await expect(input).toHaveValue(done)
      await expect(input).toBeFocused() // used to jump to the "Clear terminal" button
    }
  })

  test('completes command arguments', async ({ ready }) => {
    const { input } = await openTerminal(ready)
    await input.fill('open pre')
    await expect(ready.getByRole('option', { name: 'open prepwise' })).toBeVisible()
    await input.press('Tab')
    await expect(input).toHaveValue('open prepwise')
  })

  test('first Escape closes suggestions, the second closes the panel', async ({ ready }) => {
    const { input } = await openTerminal(ready)
    await input.fill('c')
    await expect(input).toHaveAttribute('aria-expanded', 'true')
    await input.press('Escape')
    await expect(input).toHaveAttribute('aria-expanded', 'false')
    await expect(ready.locator('.term-panel.open')).toHaveCount(1)
    await input.press('Escape')
    await expect(ready.locator('.term-panel.open')).toHaveCount(0)
  })

  test('history: ↑/↓ browse it and restore the draft; it survives a reload', async ({ ready }) => {
    const { input, run } = await openTerminal(ready)
    await run('about')
    await run('skills')
    await input.fill('')
    await input.press('ArrowUp')
    await expect(input).toHaveValue('skills')
    await input.press('ArrowUp')
    await expect(input).toHaveValue('about')
    await input.press('ArrowDown')
    await input.press('ArrowDown')
    await expect(input).toHaveValue('')

    await ready.reload()
    await expect(ready.locator('#loader')).toHaveCount(0)
    const again = await openTerminal(ready)
    await again.input.press('ArrowUp')
    await expect(again.input).toHaveValue('skills')
  })

  test('typos get "did you mean" suggestions that run on click', async ({ ready, errors }) => {
    const { out, run } = await openTerminal(ready)
    await run('projetcs')
    await expect(out).toContainText("command not found: 'projetcs'")
    await out.getByRole('button', { name: 'projects', exact: true }).last().click()
    await expect(out).toContainText('NeuroClass')
    assertNoErrors(errors)
  })

  test('questions are answered at the prompt, and chat matches whole words', async ({ ready }) => {
    const { out, run, input } = await openTerminal(ready)
    await run('what projects has udit built?')
    await expect(out).toContainText('7 flagship projects')

    await run('chat')
    await expect(ready.locator('.term-prompt-label')).toContainText('chat')
    await expect(input).toHaveAccessibleName('Terminal input') // stable name
    await expect(input).toHaveAccessibleDescription(/chat mode/i)
    await run('does he know docker?') // "know" used to match the "now" answer
    await expect(out.locator('.t-out').last()).toContainText('Docker')
    await run('how do i apply?') // "apply" used to match "app" in the projects answer
    await expect(out.locator('.t-out').last()).toContainText('open to full-time')
    await run('clear') // used to be treated as a chat question
    await expect(out.locator('> div')).toHaveCount(0)
    await run('exit')
    await expect(out).toContainText('returned to terminal mode')
  })

  test('search, help <command>, theme, and !!', async ({ ready }) => {
    const { out, run } = await openTerminal(ready)
    await run('search rag')
    const results = out.locator('.t-out').last()
    await expect(results.getByRole('button', { name: 'veritome' })).toBeVisible()
    await expect(results.getByRole('button', { name: 'rxflow' })).toHaveCount(0) // "storage" is not "rag"

    await run('help open')
    await expect(out.locator('.t-out').last()).toContainText('open <target>')

    const html = ready.locator('html')
    const start = await html.getAttribute('data-theme')
    const other = start === 'light' ? 'dark' : 'light'
    await run(`theme ${other}`)
    await expect(html).toHaveAttribute('data-theme', other)
    await run(`theme ${start}`)
    await expect(html).toHaveAttribute('data-theme', start!)

    await run('date')
    await run('!!')
    await expect(out.locator('.t-cmd').last()).toHaveText('date')
  })

  test('goto closes the terminal and scrolls to the section', async ({ ready }) => {
    const { run } = await openTerminal(ready)
    await run('goto projects')
    await expect(ready.locator('.term-panel.open')).toHaveCount(0)
    await expect(ready.locator('#projects-heading')).toBeInViewport({ timeout: 5_000 })
  })
})
