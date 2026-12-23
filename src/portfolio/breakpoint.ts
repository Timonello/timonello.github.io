import { useSyncExternalStore } from 'react'

function subscribe(listener: () => void) {
  const tablet = window.matchMedia('(min-width: 800px)')
  const desktop = window.matchMedia('(min-width: 1280px)')
  tablet.addEventListener('change', listener)
  desktop.addEventListener('change', listener)
  return () => {
    tablet.removeEventListener('change', listener)
    desktop.removeEventListener('change', listener)
  }
}

function getWidth() {
  if (window.matchMedia('(min-width: 1280px)').matches) return 1280
  return window.matchMedia('(min-width: 800px)').matches ? 800 : 375
}

export function useActiveBreakpoint() {
  return { width: useSyncExternalStore(subscribe, getWidth, () => 1280) }
}
