import { useEffect, useState } from 'react'
import { applyTheme, PALETTES, readTheme, writeTheme, type Theme } from '../lib/theme.ts'

export function ThemeControls() {
  const [theme, setTheme] = useState<Theme>(readTheme)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    applyTheme(theme)
    writeTheme(theme)
  }, [theme])

  return (
    <div className="ml-auto flex items-center gap-2">
      <button
        type="button"
        aria-pressed={theme.mode === 'dark'}
        aria-label={theme.mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        className="rounded border border-ink/15 px-2.5 py-1 text-sm text-ink hover:bg-ink/5"
        onClick={() =>
          setTheme((current) => ({
            ...current,
            mode: current.mode === 'dark' ? 'light' : 'dark',
          }))
        }
      >
        {theme.mode === 'dark' ? 'Light' : 'Dark'}
      </button>
      <div className="relative">
        <button
          type="button"
          aria-expanded={open}
          aria-label="Choose palette"
          className="flex items-center gap-2 rounded border border-ink/15 px-2.5 py-1 text-sm text-ink hover:bg-ink/5"
          onClick={() => setOpen((value) => !value)}
        >
          <span
            aria-hidden="true"
            className="size-3 rounded-full border border-ink/25"
            style={{ background: theme.accent }}
          />
          Palette
        </button>
        {open ? (
          <div className="absolute right-0 z-30 mt-2 w-56 rounded-md border border-ink/10 bg-paper-2 p-3 shadow-md">
            <div role="radiogroup" aria-label="Palette" className="flex gap-2">
              {PALETTES.map((palette) => (
                <button
                  key={palette.id}
                  type="button"
                  role="radio"
                  aria-checked={theme.palette === palette.id}
                  aria-label={palette.label}
                  title={palette.label}
                  style={{ background: palette.accent }}
                  className={[
                    'size-8 rounded-full border-2',
                    theme.palette === palette.id ? 'border-ink' : 'border-transparent',
                  ].join(' ')}
                  onClick={() =>
                    setTheme((current) => ({
                      ...current,
                      palette: palette.id,
                      accent: palette.accent,
                    }))
                  }
                />
              ))}
            </div>
            <label className="mt-3 block text-sm text-ink" htmlFor="custom-accent">
              Custom accent
            </label>
            <input
              id="custom-accent"
              type="color"
              value={theme.accent}
              aria-label="Custom accent"
              className="mt-1 block h-9 w-full cursor-pointer bg-transparent"
              onChange={(event) => {
                const accent = event.target.value
                setTheme((current) => ({ ...current, palette: 'custom', accent }))
              }}
            />
          </div>
        ) : null}
      </div>
    </div>
  )
}
