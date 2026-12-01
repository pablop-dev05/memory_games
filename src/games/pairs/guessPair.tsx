import { useMemo, useState } from 'react'
import { createRng, hashSeed, shuffle } from '../../core/rng'
import { starsFromMistakes, type GameDefinition, type GameProps } from '../../core/types'
import { PAIRS } from './pairsData'

const OPTIONS = { facil: 3, medio: 4, dificil: 5 } as const
const ROUNDS = 8

interface Question {
  prompt: string
  answer: string
  options: string[]
}

function GuessPairGame({ difficulty, level, onFinish }: GameProps) {
  const questions = useMemo<Question[]>(() => {
    const rng = createRng(hashSeed('adivina', difficulty, level))
    const bank = PAIRS[difficulty]
    return shuffle(rng, bank).slice(0, ROUNDS).map((p) => {
      const flip = rng() < 0.5
      const [prompt, answer] = flip ? [p.b, p.a] : [p.a, p.b]
      const pool = bank.filter((x) => x !== p).map((x) => (flip ? x.a : x.b))
      const options = shuffle(rng, [answer, ...shuffle(rng, pool).slice(0, OPTIONS[difficulty] - 1)])
      return { prompt, answer, options }
    })
  }, [difficulty, level])

  const [i, setI] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [wrong, setWrong] = useState<string[]>([])
  const [right, setRight] = useState<string | null>(null)
  const q = questions[i] as Question

  const choose = (opt: string) => {
    if (right || wrong.includes(opt)) return
    if (opt === q.answer) {
      setRight(opt)
      window.setTimeout(() => {
        if (i + 1 === questions.length) onFinish({ stars: starsFromMistakes(mistakes, [1, 4]) })
        else { setI(i + 1); setWrong([]); setRight(null) }
      }, 900)
    } else {
      setWrong([...wrong, opt])
      setMistakes((m) => m + 1)
    }
  }

  return (
    <div className="gp">
      <div className="status">
        <span className="pill">Pregunta {i + 1}/{ROUNDS}</span>
      </div>
      <div className="meter" style={{ ['--dc' as string]: 'var(--brand)', marginBottom: 18 }}>
        <i style={{ width: `${(i / ROUNDS) * 100}%` }} />
      </div>
      <div className="gp-prompt panel">
        <small>¿Cuál es la pareja de…?</small>
        <strong>{q.prompt}</strong>
      </div>
      <div className="gp-options">
        {q.options.map((o) => {
          const cls = ['gp-opt']
          if (right === o) cls.push('right')
          if (wrong.includes(o)) cls.push('wrong')
          return (
            <button key={o} className={cls.join(' ')} onClick={() => choose(o)} disabled={wrong.includes(o)}>
              {o}
            </button>
          )
        })}
      </div>
      <p className="ws-help" role="status">{right ? '¡Correcto!' : wrong.length ? 'Casi. Prueba con otra.' : ' '}</p>
    </div>
  )
}

export const guessPair: GameDefinition = {
  id: 'adivina-la-pareja',
  title: 'Adivina la pareja',
  tagline: 'Completa los dúos clásicos: personajes, objetos, lugares',
  icon: '💞',
  gradient: ['#b8456b', '#e07a8f'],
  Component: GuessPairGame,
}
