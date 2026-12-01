import { describe, expect, it } from 'vitest'
import { ITEMS } from '../../core/items'
import { PAIRS } from './pairsData'

describe('datos de parejas', () => {
  for (const [d, list] of Object.entries(PAIRS)) {
    it(`${d}: respuestas sin duplicados y suficientes preguntas`, () => {
      const all = list.flatMap((p) => [p.a, p.b])
      expect(new Set(all).size).toBe(all.length)
      expect(list.length).toBeGreaterThanOrEqual(8 + 4)
    })
  }
  it('objetos con nombre único', () => {
    expect(new Set(ITEMS.map((i) => i.name)).size).toBe(ITEMS.length)
    expect(new Set(ITEMS.map((i) => i.e)).size).toBe(ITEMS.length)
  })
})
