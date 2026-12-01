import { describe, expect, it } from 'vitest'
import { DIFFICULTIES, LEVELS_PER_DIFFICULTY } from '../../core/types'
import { generateCrossword } from './generator'

describe('crucigramas', () => {
  for (const d of DIFFICULTIES) {
    it(`los ${LEVELS_PER_DIFFICULTY} niveles ${d} son válidos y distintos`, () => {
      const seen = new Set<string>()
      for (let level = 1; level <= LEVELS_PER_DIFFICULTY; level++) {
        const cw = generateCrossword(d, level)
        expect(cw.entries.length).toBeGreaterThanOrEqual(d === 'facil' ? 5 : d === 'medio' ? 6 : 8)
        // cada tramo de ≥2 letras seguidas debe ser exactamente una entrada
        const runs: string[] = []
        for (let r = 0; r < cw.rows; r++) {
          let run = ''
          for (let c = 0; c <= cw.cols; c++) {
            const ch = c < cw.cols ? cw.cells[r]![c] : null
            if (ch) run += ch
            else { if (run.length > 1) runs.push(run); run = '' }
          }
        }
        for (let c = 0; c < cw.cols; c++) {
          let run = ''
          for (let r = 0; r <= cw.rows; r++) {
            const ch = r < cw.rows ? cw.cells[r]![c] : null
            if (ch) run += ch
            else { if (run.length > 1) runs.push(run); run = '' }
          }
        }
        expect(runs.sort()).toEqual(cw.entries.map((e) => e.word).sort())
        // las celdas de cada entrada contienen su palabra
        for (const e of cw.entries) {
          for (let i = 0; i < e.word.length; i++) {
            const ch = e.dir === 'across' ? cw.cells[e.row]![e.col + i] : cw.cells[e.row + i]![e.col]
            expect(ch).toBe(e.word[i])
          }
        }
        seen.add(cw.entries.map((e) => e.word).sort().join())
      }
      expect(seen.size).toBeGreaterThanOrEqual(LEVELS_PER_DIFFICULTY - 1)
    })
  }
})
