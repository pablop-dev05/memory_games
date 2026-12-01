import { useEffect, useMemo, useRef, useState } from 'react'
import { createRng, hashSeed, int } from '../../core/rng'
import { starsFromMistakes, type GameDefinition, type GameProps } from '../../core/types'

const PADS = [
  { color: '#e0594b', sym: '●' }, { color: '#2f8fd0', sym: '■' }, { color: '#3fae6d', sym: '▲' },
  { color: '#f2b53d', sym: '★' }, { color: '#8e5fc0', sym: '◆' }, { color: '#ee7fa5', sym: '♥' },
  { color: '#2fb3b3', sym: '✚' }, { color: '#e08a3d', sym: '☾' }, { color: '#6b7b8c', sym: '✿' },
]
const CFG = {
  facil: { pads: 4, cols: 2, start: 3, step: 550 + 350 },
  medio: { pads: 6, cols: 3, start: 4, step: 700 },
  dificil: { pads: 9, cols: 3, start: 5, step: 550 },
} as const

function SequenceGame({ difficulty, level, onFinish }: GameProps) {
  const cfg = CFG[difficulty]
  const length = cfg.start + Math.floor((level - 1) / 4)
  const seq = useMemo(() => {
    const rng = createRng(hashSeed('secuencia', difficulty, level))
    const out: number[] = []
    while (out.length < length) {
      const n = int(rng, 0, cfg.pads - 1)
      if (n !== out[out.length - 1]) out.push(n)
    }
    return out
  }, [difficulty, level, length, cfg.pads])

  const [phase, setPhase] = useState<'ready' | 'show' | 'input'>('ready')
  const [lit, setLit] = useState<number | null>(null)
  const [pos, setPos] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [note, setNote] = useState('Mira con atención el orden en que se iluminan.')
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  const play = () => {
    timers.current.forEach(window.clearTimeout)
    timers.current = []
    setPhase('show')
    setPos(0)
    setNote('Memoriza el orden…')
    seq.forEach((p, i) => {
      timers.current.push(window.setTimeout(() => setLit(p), 600 + i * cfg.step))
      timers.current.push(window.setTimeout(() => setLit(null), 600 + i * cfg.step + cfg.step * 0.65))
    })
    timers.current.push(window.setTimeout(() => { setPhase('input'); setNote('¡Tu turno! Repite el orden.') }, 600 + seq.length * cfg.step))
  }

  const tap = (p: number) => {
    if (phase !== 'input') return
    setLit(p)
    window.setTimeout(() => setLit(null), 220)
    if (p === seq[pos]) {
      if (pos + 1 === seq.length) {
        setPhase('ready')
        onFinish({ stars: starsFromMistakes(mistakes, [0, 1]) })
      } else {
        setPos(pos + 1)
      }
    } else {
      setMistakes((m) => m + 1)
      setPhase('ready')
      setNote('Ese no era. Pulsa para ver de nuevo la secuencia.')
    }
  }

  return (
    <div className="sq">
      <div className="status">
        <span className="pill">Longitud: {length}</span>
        <span className="pill">Acertadas: {phase === 'input' ? pos : 0}/{length}</span>
      </div>
      <p className="sq-note" role="status">{note}</p>
      <div className="sq-grid" style={{ ['--cols' as string]: cfg.cols }}>
        {PADS.slice(0, cfg.pads).map((p, i) => (
          <button
            key={i}
            className={`sq-pad${lit === i ? ' lit' : ''}`}
            style={{ ['--pc' as string]: p.color }}
            onClick={() => tap(i)}
            aria-label={`Pieza ${p.sym}`}
            disabled={phase === 'show'}
          >
            {p.sym}
          </button>
        ))}
      </div>
      <div className="cw-actions">
        <button className="btn" onClick={play} disabled={phase !== 'ready'}>
          {mistakes || pos ? '▶ Ver otra vez' : '▶ Empezar'}
        </button>
      </div>
    </div>
  )
}

export const sequence: GameDefinition = {
  id: 'secuencia',
  title: 'Secuencia',
  tagline: 'Recuerda y repite el orden en que se iluminan',
  icon: '🎹',
  gradient: ['#2f6fb0', '#5aa3e0'],
  Component: SequenceGame,
}
