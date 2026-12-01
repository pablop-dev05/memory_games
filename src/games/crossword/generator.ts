import { createRng, hashSeed, shuffle, type Rng } from '../../core/rng'
import type { Difficulty } from '../../core/types'
import { WORD_BANK, type WordClue } from './words'

export type Dir = 'across' | 'down'

export interface Entry {
  id: number
  number: number
  word: string
  clue: string
  row: number
  col: number
  dir: Dir
}

export interface Crossword {
  rows: number
  cols: number
  /** letra de cada celda o null si es bloque */
  cells: (string | null)[][]
  entries: Entry[]
  /** celdas con la letra ya escrita al empezar ("r,c") */
  givens: Set<string>
}

interface Params {
  words: number
  maxSize: number
  minLen: number
  maxLen: number
  revealFirst: boolean
}

const PARAMS: Record<Difficulty, Params> = {
  facil: { words: 6, maxSize: 9, minLen: 3, maxLen: 7, revealFirst: true },
  medio: { words: 8, maxSize: 11, minLen: 4, maxLen: 10, revealFirst: false },
  dificil: { words: 10, maxSize: 12, minLen: 5, maxLen: 12, revealFirst: false },
}

type Placed = { word: WordClue; row: number; col: number; dir: Dir }

const dr = (d: Dir) => (d === 'down' ? 1 : 0)
const dc = (d: Dir) => (d === 'across' ? 1 : 0)

class Board {
  letters = new Map<string, string>()
  used = new Map<string, Set<Dir>>()
  placed: Placed[] = []
  constructor(readonly size: number) {}

  private key = (r: number, c: number) => `${r},${c}`
  private at = (r: number, c: number) => this.letters.get(this.key(r, c))

  /** Devuelve nº de cruces o -1 si no es posible. */
  score(w: string, row: number, col: number, dir: Dir): number {
    const len = w.length
    const endR = row + dr(dir) * (len - 1)
    const endC = col + dc(dir) * (len - 1)
    if (row < 0 || col < 0 || endR >= this.size || endC >= this.size) return -1
    if (this.at(row - dr(dir), col - dc(dir)) || this.at(endR + dr(dir), endC + dc(dir))) return -1
    let crosses = 0
    for (let i = 0; i < len; i++) {
      const r = row + dr(dir) * i
      const c = col + dc(dir) * i
      const existing = this.at(r, c)
      if (existing !== undefined) {
        if (existing !== w[i] || this.used.get(this.key(r, c))?.has(dir)) return -1
        crosses++
      } else {
        // los vecinos laterales deben estar vacíos para no formar palabras accidentales
        if (this.at(r + dc(dir), c + dr(dir)) || this.at(r - dc(dir), c - dr(dir))) return -1
      }
    }
    return crosses
  }

  put(word: WordClue, row: number, col: number, dir: Dir) {
    for (let i = 0; i < word.w.length; i++) {
      const k = this.key(row + dr(dir) * i, col + dc(dir) * i)
      this.letters.set(k, word.w[i] as string)
      const s = this.used.get(k) ?? new Set<Dir>()
      s.add(dir)
      this.used.set(k, s)
    }
    this.placed.push({ word, row, col, dir })
  }

  tryAdd(word: WordClue, rng: Rng): boolean {
    if (this.placed.length === 0) {
      const dir: Dir = rng() < 0.5 ? 'across' : 'down'
      const off = Math.floor((this.size - word.w.length) / 2)
      const other = Math.floor(rng() * Math.max(1, this.size))
      this.put(word, dir === 'across' ? other : off, dir === 'across' ? off : other, dir)
      return true
    }
    let best = 0
    const options: Placed[] = []
    for (const dir of ['across', 'down'] as Dir[]) {
      for (let r = 0; r < this.size; r++) {
        for (let c = 0; c < this.size; c++) {
          const s = this.score(word.w, r, c, dir)
          if (s < 1) continue
          if (s > best) {
            best = s
            options.length = 0
          }
          if (s === best) options.push({ word, row: r, col: c, dir })
        }
      }
    }
    if (!options.length) return false
    const o = options[Math.floor(rng() * options.length)] as Placed
    this.put(word, o.row, o.col, o.dir)
    return true
  }
}

function build(pool: WordClue[], p: Params, rng: Rng): Placed[] {
  const board = new Board(p.maxSize)
  const candidates = shuffle(rng, pool)
  // La primera palabra, de las más largas, ancla el tablero
  candidates.sort((a, b) => b.w.length - a.w.length + (rng() - 0.5) * 3)
  for (const w of candidates) {
    if (board.placed.length >= p.words) break
    board.tryAdd(w, rng)
  }
  return board.placed
}

export function generateCrossword(difficulty: Difficulty, level: number): Crossword {
  const p = PARAMS[difficulty]
  const pool = WORD_BANK[difficulty].filter((w) => w.w.length >= p.minLen && w.w.length <= p.maxLen)
  let best: Placed[] = []
  // Cada nivel tiene su semilla; si la distribución es pobre se reintenta de forma determinista
  for (let attempt = 0; attempt < 40; attempt++) {
    const rng = createRng(hashSeed('crucigrama', difficulty, level, attempt))
    const placed = build(pool, p, rng)
    if (placed.length > best.length) best = placed
    if (placed.length >= p.words) break
  }
  return finalize(best, p)
}

function finalize(placed: Placed[], p: Params): Crossword {
  const minR = Math.min(...placed.map((x) => x.row))
  const minC = Math.min(...placed.map((x) => x.col))
  const maxR = Math.max(...placed.map((x) => x.row + dr(x.dir) * (x.word.w.length - 1)))
  const maxC = Math.max(...placed.map((x) => x.col + dc(x.dir) * (x.word.w.length - 1)))
  const rows = maxR - minR + 1
  const cols = maxC - minC + 1
  const cells: (string | null)[][] = Array.from({ length: rows }, () => Array<string | null>(cols).fill(null))
  for (const x of placed) {
    for (let i = 0; i < x.word.w.length; i++) {
      cells[x.row - minR + dr(x.dir) * i]![x.col - minC + dc(x.dir) * i] = x.word.w[i] as string
    }
  }
  // numeración en orden de lectura
  const starts = new Map<string, number>()
  let n = 0
  const entries: Entry[] = []
  const sorted = [...placed].sort((a, b) => a.row - b.row || a.col - b.col || (a.dir === 'across' ? -1 : 1))
  for (const x of sorted) {
    const k = `${x.row},${x.col}`
    if (!starts.has(k)) starts.set(k, ++n)
    entries.push({
      id: entries.length,
      number: starts.get(k) as number,
      word: x.word.w,
      clue: x.word.c,
      row: x.row - minR,
      col: x.col - minC,
      dir: x.dir,
    })
  }
  const givens = new Set<string>()
  if (p.revealFirst) for (const e of entries) givens.add(`${e.row},${e.col}`)
  return { rows, cols, cells, entries, givens }
}
