import { useSyncExternalStore } from 'react'

let currentProgress = 0
const subscribers = new Set()

function handleScroll() {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  if (docHeight > 0) {
    currentProgress = Math.min(scrollTop / docHeight, 1)
  } else {
    currentProgress = 0
  }
  subscribers.forEach((cb) => cb())
}

window.addEventListener('scroll', handleScroll, { passive: true })

function subscribe(callback) {
  subscribers.add(callback)
  return () => subscribers.delete(callback)
}

function getSnapshot() {
  return currentProgress
}

/** Read scroll progress imperatively (no React re-render) */
export function getScrollProgress() {
  return currentProgress
}

export default function useScrollProgress() {
  return useSyncExternalStore(subscribe, getSnapshot)
}
