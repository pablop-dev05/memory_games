import { useEffect, useMemo, useRef, useState } from 'react'
import { createRng, hashSeed, shuffle } from '../../core/rng'
import { ITEMS, type Item } from '../../core/items'
import { starsFromMistakes, type GameDefinition, type GameProps } from '../../core/types'

const ROUNDS = 5
const CFG = {
  facil: { base: 4, missing: 1, seconds: 10, choices: 4 },
  medio: { base: 6, missing: 1, seconds: 9, choices: 5 },
  dificil: { base: 8, missing: 2, seconds: 8, choices: 6 },
} as const

interface Round {
  shown: Item[]
  gone: Item[]
  choices: Item[]
}

function MissingGame({ difficulty, level, onFinish }: GameProps) {
  const cfg = CFG[difficulty]
  const count = cfg.base + Math.floor((level - 1) / 7)
  const rounds = useMemo<Round[]>(() => {
    const rng = createRng(hashSeed('falta', difficulty, level))
    return Array.from({ length: ROUNDS }, () => {
      const pool = shuffle(rng, ITEMS)
      const shown = pool.slice(0, count)
      const gone = shuffle(rng, shown).slice(0, cfg.missing)
      const decoys = pool.slice(count, count + cfg.choices - cfg.missing)
      return { shown, gone, choices: shuffle(rng, [...gone, ...decoys]) }
    })
  }, [difficulty, level, count, cfg])

  const [r, setR] = useState(0)
  const [phase, setPhase] = useState<'look' | 'answer' | 'feedback'>('look')
  const [left, setLeft] = useState<number>(cfg.seconds)
  const [picked, setPicked] = useState<string[]>([])
  const [mistakes, setMistakes] = useState(0)
  const round = rounds[r] as Round
  const goneNames = round.gone.map((g) => g.name)
  const timeout = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(timeout.current), [])

  useEffect(() => {
    if (phase !== 'look') return
    if (left <= 0) { setPhase('answer'); return }
    const t = window.setTimeout(() => setLeft((l) => l - 1), 1000)
    return () => window.clearTimeout(t)
  }, [phase, left])

  const choose = (name: string) => {
    if (phase !== 'answer' || picked.includes(name)) return
    const next = [...picked, name]
    setPicked(next)
    if (!goneNames.includes(name)) setMistakes((m) => m + 1)
    if (next.length === cfg.missing) {
      setPhase('feedback')
      const wrongNow = next.filter((n) => !goneNames.includes(n)).length
      timeout.current = window.setTimeout(() => {
        if (r + 1 === ROUNDS) onFinish({ stars: starsFromMistakes(mistakes + (goneNames.includes(name) ? 0 : 1), [1, 3]) })
        else { setR(r + 1); setPhase('look'); setLeft(cfg.seconds); setPicked([]) }
      }, wrongNow ? 1600 : 1100)
    }
  }

  const shownNow = phase === 'look' ? round.shown : round.shown.filter((s) => !goneNames.includes(s.name) || phase === 'feedback')

  return (
    <div className="ms">
      <div className="status">
        <span className="pill">Ronda {r + 1}/{ROUNDS}</span>
        {phase === 'look' && <span className="pill">⏱ {left} s</span>}
      </div>
      <p className="sq-note" role="status">
        {phase === 'look' && 'Memoriza todo lo que ves.'}
        {phase === 'answer' && (cfg.missing === 1 ? '¿Qué objeto ha desaparecido?' : `¿Qué ${cfg.missing} objetos han desaparecido?`)}
        {phase === 'feedback' && (picked.every((p) => goneNames.includes(p)) ? '¡Correcto!' : `Eran: ${goneNames.join(' y ')}`)}
      </p>
      <div className="ms-board panel" style={{ ['--cols' as string]: count > 6 ? 4 : 3 }}>
        {shownNow.map((it) => (
          <span key={it.name} className="ms-item" aria-label={it.name}>{it.e}</span>
        ))}
        {phase === 'answer' && round.gone.map((g) => <span key={g.name} className="ms-item hole" aria-hidden>?</span>)}
      </div>
      {phase === 'look' && (
        <div className="cw-actions"><button className="btn" onClick={() => setPhase('answer')}>Ya los recuerdo</button></div>
      )}
      {phase !== 'look' && (
        <div className="ms-choices">
          {round.choices.map((c) => {
            const isPicked = picked.includes(c.name)
            const ok = goneNames.includes(c.name)
            const cls = ['ms-choice']
            if (isPicked) cls.push(ok ? 'right' : 'wrong')
            if (phase === 'feedback' && ok) cls.push('right')
            return (
              <button key={c.name} className={cls.join(' ')} onClick={() => choose(c.name)}>
                <span>{c.e}</span>
                <small>{c.name}</small>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export const missing: GameDefinition = {
  id: 'que-falta',
  title: '¿Qué falta?',
  tagline: 'Observa los objetos y descubre cuál ha desaparecido',
  icon: '🔎',
  gradient: ['#3f8f5f', '#7bc18a'],
  Component: MissingGame,
}
