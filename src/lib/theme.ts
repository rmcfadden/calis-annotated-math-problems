export const PALETTES = [
  { id: 'warm', label: 'Warm', accent: '#9a3412' },
  { id: 'moss', label: 'Moss', accent: '#3f5c46' },
  { id: 'sea', label: 'Sea', accent: '#1d4e89' },
  { id: 'plum', label: 'Plum', accent: '#6b3a6a' },
] as const

export type PaletteId = (typeof PALETTES)[number]['id']
export type ThemeMode = 'light' | 'dark'

export type Theme = {
  mode: ThemeMode
  palette: PaletteId | 'custom'
  accent: string
}

const KEY = 'theme'
const HEX = /^#[0-9a-fA-F]{6}$/

export const DEFAULT_THEME: Theme = {
  mode: 'light',
  palette: 'warm',
  accent: PALETTES[0].accent,
}

function isMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark'
}

export function readTheme(): Theme {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { ...DEFAULT_THEME }
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_THEME }
    const record = parsed as Record<string, unknown>
    const mode = isMode(record.mode) ? record.mode : DEFAULT_THEME.mode
    const known = PALETTES.find((palette) => palette.id === record.palette)
    if (known) return { mode, palette: known.id, accent: known.accent }
    if (record.palette === 'custom' && typeof record.accent === 'string' && HEX.test(record.accent)) {
      return { mode, palette: 'custom', accent: record.accent }
    }
    return { ...DEFAULT_THEME, mode }
  } catch {
    return { ...DEFAULT_THEME }
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme.mode
  document.documentElement.style.setProperty('--accent', theme.accent)
}

export function writeTheme(theme: Theme) {
  try {
    localStorage.setItem(KEY, JSON.stringify(theme))
  } catch {
    // Storage can be blocked in private mode.
  }
}
