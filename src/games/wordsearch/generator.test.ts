import { describe, expect, it } from 'vitest'
import { DIFFICULTIES, LEVELS_PER_DIFFICULTY } from '../../core/types'
import { generateWordSearch } from './generator'
import { THEMES } from './themes'

describe('sopas de letras', () => {
  it('los temas no tienen palabras con espacios o minúsculas', () => {
    for (const t of THEMES) for (const w of t.words) expect(w).toMatch(/^[A-ZÑ]+$/)
  })
  for (const d of DIFFICULTIES) {
    it(`los ${LEVELS_PER_DIFFICULTY} niveles ${d} contienen todas sus palabras`, () => {
      for (let level = 1; level <= LEVELS_PER_DIFFICULTY; level++) {
        const s = generateWordSearch(d, level)
        expect(s.placements.length).toBe(d === 'facil' ? 5 : d === 'medio' ? 7 : 10)
        expect(s.grid.flat().every((ch) => /^[A-ZÑ]$/.test(ch))).toBe(true)
        for (const p of s.placements) {
          const read = [...p.word].map((_, i) => s.grid[p.row + p.dr * i]![p.col + p.dc * i]).join('')
          expect(read).toBe(p.word)
        }
      }
    })
  }
})
