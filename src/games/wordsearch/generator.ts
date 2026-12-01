import { createRng, hashSeed, pick, shuffle, type Rng } from '../../core/rng'
import type { Difficulty } from '../../core/types'
import { THEMES, type Theme } from './themes'

export interface Placement {
  word: string
  row: number
  col: number
  dr: number
  dc: number
}

export interface WordSearch {
  theme: Theme
  size: number
  grid: string[][]
  placements: Placement[]
}

const DIRS = {
  forward: [[0, 1], [1, 0]],
  diagonal: [[0, 1], [1, 0], [1, 1], [-1, 1]],
  all: [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]],
} as const

const PARAMS: Record<Difficulty, { size: number; words: number; dirs: keyof typeof DIRS; maxLen: number }> = {
  facil: { size: 8, words: 5, dirs: 'forward', maxLen: 6 },
  medio: { size: 10, words: 7, dirs: 'diagonal', maxLen: 8 },
  dificil: { size: 12, words: 10, dirs: 'all', maxLen: 10 },
}

const ALPHABET = 'AAAEEEIIOOOUBCDFGLMNPRSTVZ'

function place(grid: string[][], word: string, dirs: readonly (readonly number[])[], rng: Rng): Placement | null {
  const n = grid.length
  const tries: Placement[] = []
  for (const d of dirs) {
    const [dr, dc] = d as [number, number]
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const er = r + dr * (word.length - 1)
        const ec = c + dc * (word.length - 1)
        if (er < 0 || er >= n || ec < 0 || ec >= n) continue
        let ok = true
        for (let i = 0; i < word.length && ok; i++) {
          const cur = grid[r + dr * i]![c + dc * i]
          ok = cur === '' || cur === word[i]
        }
        if (ok) tries.push({ word, row: r, col: c, dr, dc })
      }
    }
  }
  if (!tries.length) return null
  const t = tries[Math.floor(rng() * tries.length)] as Placement
  for (let i = 0; i < word.length; i++) grid[t.row + t.dr * i]![t.col + t.dc * i] = word[i] as string
  return t
}

export function generateWordSearch(difficulty: Difficulty, level: number): WordSearch {
  const p = PARAMS[difficulty]
  for (let attempt = 0; ; attempt++) {
    const rng = createRng(hashSeed('sopa', difficulty, level, attempt))
    // cada nivel rota de tema para que las 20 partidas se sientan distintas
    const theme = THEMES[(level - 1 + (difficulty === 'facil' ? 0 : difficulty === 'medio' ? 4 : 8)) % THEMES.length] as Theme
    const pool = theme.words.filter((w) => w.length <= p.maxLen && w.length >= 3)
    // se prueban palabras del tema hasta colocar las necesarias (las que no caben se descartan)
    const candidates = shuffle(rng, pool)
    const grid = Array.from({ length: p.size }, () => Array<string>(p.size).fill(''))
    const placements: Placement[] = []
    for (const w of candidates) {
      if (placements.length >= p.words) break
      const pl = place(grid, w, DIRS[p.dirs], rng)
      if (pl) placements.push(pl)
    }
    if (placements.length < p.words && attempt < 200) continue
    for (let r = 0; r < p.size; r++) for (let c = 0; c < p.size; c++) if (!grid[r]![c]) grid[r]![c] = pick(rng, [...ALPHABET])
    return { theme, size: p.size, grid, placements }
  }
}

/** Línea de celdas entre dos puntos si están alineados en 8 direcciones; si no, null. */
export function lineBetween(a: [number, number], b: [number, number]): [number, number][] | null {
  const dr = b[0] - a[0]
  const dc = b[1] - a[1]
  if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null
  const len = Math.max(Math.abs(dr), Math.abs(dc))
  const sr = Math.sign(dr)
  const sc = Math.sign(dc)
  return Array.from({ length: len + 1 }, (_, i) => [a[0] + sr * i, a[1] + sc * i] as [number, number])
}

