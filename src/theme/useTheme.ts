import { useSyncExternalStore } from 'react'

type Mode = 'light' | 'dark'
const key = 'borrowboard_theme_v1'
const listeners = new Set<() => void>()

function getMode(): Mode {
  return document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light'
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

function setMode(mode: Mode) {
  document.documentElement.dataset.mode = mode
  try {
    localStorage.setItem(key, JSON.stringify({ mode }))
  } catch {
    // The current tab can still switch themes when persistence is unavailable.
  }
  listeners.forEach(listener => listener())
}

function toggleMode() {
  setMode(getMode() === 'dark' ? 'light' : 'dark')
}

export function useTheme() {
  const mode = useSyncExternalStore(subscribe, getMode)
  return { mode, setMode, toggleMode }
}
