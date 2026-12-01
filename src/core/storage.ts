import { useSyncExternalStore } from 'react'
import type { Difficulty } from './types'

const KEY = 'mente-activa:progreso:v1'
type Progress = Record<string, number> // "juego:dificultad:nivel" -> mejores estrellas

let cache: Progress | null = null
const listeners = new Set<() => void>()

function read(): Progress {
  if (cache) return cache
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Progress
  } catch {
    cache = {}
  }
  return cache
}

const k = (game: string, d: Difficulty, level: number) => `${game}:${d}:${level}`

export function saveResult(game: string, d: Difficulty, level: number, stars: number) {
  const next = { ...read() }
  next[k(game, d, level)] = Math.max(next[k(game, d, level)] ?? 0, stars)
  cache = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* modo privado: se mantiene en memoria */
  }
  listeners.forEach((l) => l())
}

export function useProgress(): Progress {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    read,
  )
}

export const starsFor = (p: Progress, game: string, d: Difficulty, level: number) =>
  p[k(game, d, level)] ?? 0

export function completedCount(p: Progress, game: string, d: Difficulty): number {
  return Object.keys(p).filter((key) => key.startsWith(`${game}:${d}:`)).length
}
