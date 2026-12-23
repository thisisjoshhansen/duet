import { useEffect, useState } from 'react'

export type ColorScheme = 'system' | 'light' | 'dark'
export type ThemeName = 'default' | 'felt'

export type ThemeSettings = {
  scheme: ColorScheme
  theme: ThemeName
  highContrast: boolean
  glass: boolean
}

const STORAGE_KEY = 'duet-theme'
const defaults: ThemeSettings = { scheme: 'system', theme: 'default', highContrast: false, glass: false }

function load(): ThemeSettings {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    return { ...defaults, ...saved }
  } catch {
    return defaults
  }
}

function useSystemDark() {
  const query = '(prefers-color-scheme: dark)'
  const [dark, setDark] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const onChange = (event: MediaQueryListEvent) => setDark(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])
  return dark
}

/** Keeps PatternFly's theme classes on <html> in step with the saved settings. */
export function useTheme() {
  const [settings, setSettings] = useState<ThemeSettings>(load)
  const systemDark = useSystemDark()
  const isDark = settings.scheme === 'dark' || (settings.scheme === 'system' && systemDark)
  // PatternFly treats high contrast and glass as mutually exclusive.
  const glass = settings.glass && !settings.highContrast

  useEffect(() => {
    const root = document.documentElement.classList
    root.toggle('pf-v6-theme-dark', isDark)
    root.toggle('pf-v6-theme-felt', settings.theme === 'felt')
    root.toggle('pf-v6-theme-high-contrast', settings.highContrast)
    root.toggle('pf-v6-theme-glass', glass)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  }, [settings, isDark, glass])

  const update = (change: Partial<ThemeSettings>) => setSettings((current) => ({ ...current, ...change }))

  return { settings, update, isDark }
}
