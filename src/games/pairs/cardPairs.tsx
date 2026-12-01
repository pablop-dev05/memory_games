import { useEffect, useMemo, useRef, useState } from 'react'
import { createRng, hashSeed, shuffle } from '../../core/rng'
import { ITEMS } from '../../core/items'
import type { GameDefinition, GameProps } from '../../core/types'

interface CardData {
  id: number
  pair: number
  face: string
  isWord: boolean
}

const CONFIG = {
  facil: { pairs: 6, cols: 3, words: false, delay: 1200 },
  medio: { pairs: 8, cols: 4, words: false, delay: 1000 },
  dificil: { pairs: 10, cols: 4, words: true, delay: 900 },
} as const

function CardPairsGame({ difficulty, level, onFinish }: GameProps) {
  const cfg = CONFIG[difficulty]
  const cards = useMemo<CardData[]>(() => {
    const rng = createRng(hashSeed('cartas', difficulty, level))
    const chosen = shuffle(rng, ITEMS).slice(0, cfg.pairs)
    const list: Omit<CardData, 'id'>[] = chosen.flatMap((it, i) => [
      { pair: i, face: it.e, isWord: false },
      { pair: i, face: cfg.words ? it.name : it.e, isWord: cfg.words },
    ])
    return shuffle(rng, list).map((c, id) => ({ ...c, id }))
  }, [difficulty, level, cfg])

  const [open, setOpen] = useState<number[]>([])
  const [matched, setMatched] = useState<Set<number>>(new Set())
  const [moves, setMoves] = useState(0)
  const lock = useRef(false)
  const timer = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const flip = (id: number) => {
    if (lock.current || open.includes(id) || matched.has(cards[id]!.pair)) return
    const next = [...open, id]
    setOpen(next)
    if (next.length < 2) return
    setMoves((m) => m + 1)
    const [a, b] = next.map((i) => cards[i]!) as [CardData, CardData]
    lock.current = true
    if (a.pair === b.pair) {
      timer.current = window.setTimeout(() => {
        const m = new Set(matched).add(a.pair)
        setMatched(m)
        setOpen([])
        lock.current = false
        if (m.size === cfg.pairs) {
          const total = moves + 1
          onFinish({ stars: total <= cfg.pairs * 1.7 ? 3 : total <= cfg.pairs * 2.6 ? 2 : 1 })
        }
      }, 500)
    } else {
      timer.current = window.setTimeout(() => {
        setOpen([])
        lock.current = false
      }, cfg.delay)
    }
  }

  return (
    <div className="cp">
      <div className="status">
        <span className="pill">Parejas: {matched.size}/{cfg.pairs}</span>
        <span className="pill">Intentos: {moves}</span>
      </div>
      <div className="cp-grid" style={{ ['--cols' as string]: cfg.cols }}>
        {cards.map((c) => {
          const faceUp = open.includes(c.id) || matched.has(c.pair)
          return (
            <button
              key={c.id}
              className={`cp-card${faceUp ? ' up' : ''}${matched.has(c.pair) ? ' ok' : ''}`}
              onClick={() => flip(c.id)}
              aria-label={faceUp ? c.face : 'Carta boca abajo'}
            >
              <span className="cp-inner">
                <span className="cp-back" aria-hidden>✦</span>
                <span className={`cp-front${c.isWord ? ' word' : ''}`}>{c.face}</span>
              </span>
            </button>
          )
        })}
      </div>
      <p className="ws-help">Toca dos cartas para darles la vuelta y encuentra las parejas{cfg.words ? ' (cada dibujo con su nombre)' : ''}.</p>
    </div>
  )
}

export const cardPairs: GameDefinition = {
  id: 'parejas-cartas',
  title: 'Parejas de cartas',
  tagline: 'Da la vuelta a las cartas y encuentra las iguales',
  icon: '🃏',
  gradient: ['#6b4fa0', '#a07bd0'],
  Component: CardPairsGame,
}
