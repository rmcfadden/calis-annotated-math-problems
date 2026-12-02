import { afterEach, describe, expect, it, vi } from 'vitest'
import { applyTheme, DEFAULT_THEME, readTheme, writeTheme } from './theme.ts'

describe('theme', () => {
  afterEach(() => {
    localStorage.clear()
    document.documentElement.dataset.theme = 'light'
    document.documentElement.style.removeProperty('--accent')
    vi.restoreAllMocks()
  })

  it('reads the default theme', () => {
    expect(readTheme()).toEqual(DEFAULT_THEME)
  })

  it('reads a saved palette and a custom accent', () => {
    localStorage.setItem('theme', JSON.stringify({ mode: 'dark', palette: 'moss', accent: '#000000' }))
    expect(readTheme()).toEqual({ mode: 'dark', palette: 'moss', accent: '#3f5c46' })
    localStorage.setItem(
      'theme',
      JSON.stringify({ mode: 'light', palette: 'custom', accent: '#336699' }),
    )
    expect(readTheme()).toEqual({ mode: 'light', palette: 'custom', accent: '#336699' })
  })

  it('falls back when the saved theme is unusable', () => {
    localStorage.setItem('theme', 'not-json')
    expect(readTheme()).toEqual(DEFAULT_THEME)
    localStorage.setItem('theme', 'null')
    expect(readTheme()).toEqual(DEFAULT_THEME)
    localStorage.setItem('theme', '12')
    expect(readTheme()).toEqual(DEFAULT_THEME)
    localStorage.setItem('theme', JSON.stringify([]))
    expect(readTheme()).toEqual(DEFAULT_THEME)
    localStorage.setItem('theme', JSON.stringify({ mode: 'dim', palette: 'custom', accent: 'blue' }))
    expect(readTheme()).toEqual(DEFAULT_THEME)
    localStorage.setItem('theme', JSON.stringify({ mode: 'dark', palette: 'custom', accent: 4 }))
    expect(readTheme().mode).toBe('dark')
    expect(readTheme().palette).toBe('warm')
  })

  it('falls back when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(readTheme()).toEqual(DEFAULT_THEME)
  })

  it('applies the theme to the document', () => {
    applyTheme({ mode: 'dark', palette: 'custom', accent: '#112233' })
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(document.documentElement.style.getPropertyValue('--accent')).toBe('#112233')
  })

  it('writes the theme and ignores a blocked write', () => {
    const theme = { mode: 'dark' as const, palette: 'sea' as const, accent: '#1d4e89' }
    writeTheme(theme)
    expect(JSON.parse(localStorage.getItem('theme') ?? '')).toEqual(theme)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(() => writeTheme(theme)).not.toThrow()
  })
})
