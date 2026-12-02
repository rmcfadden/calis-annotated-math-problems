import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { ThemeControls } from './ThemeControls.tsx'

describe('ThemeControls', () => {
  afterEach(() => {
    localStorage.clear()
    document.documentElement.dataset.theme = 'light'
    document.documentElement.style.removeProperty('--accent')
  })

  it('switches between light and dark mode', async () => {
    const user = userEvent.setup()
    render(<ThemeControls />)
    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(JSON.parse(localStorage.getItem('theme') ?? '').mode).toBe('dark')
    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('picks a palette and a custom accent', async () => {
    const user = userEvent.setup()
    render(<ThemeControls />)
    expect(screen.queryByRole('radio', { name: 'Moss' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Choose palette' }))
    await user.click(screen.getByRole('radio', { name: 'Moss' }))
    expect(screen.getByRole('radio', { name: 'Moss' })).toHaveAttribute('aria-checked', 'true')
    expect(document.documentElement.style.getPropertyValue('--accent')).toBe('#3f5c46')
    fireEvent.change(screen.getByLabelText('Custom accent'), { target: { value: '#336699' } })
    expect(document.documentElement.style.getPropertyValue('--accent')).toBe('#336699')
    expect(screen.getByRole('radio', { name: 'Moss' })).toHaveAttribute('aria-checked', 'false')
    await user.click(screen.getByRole('button', { name: 'Choose palette' }))
    expect(screen.queryByRole('radio', { name: 'Moss' })).not.toBeInTheDocument()
  })

  it('restores a saved theme', () => {
    localStorage.setItem(
      'theme',
      JSON.stringify({ mode: 'dark', palette: 'plum', accent: '#6b3a6a' }),
    )
    render(<ThemeControls />)
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})