import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { findGame } from '../core/catalog'
import { saveResult } from '../core/storage'
import { DIFFICULTY_INFO, LEVELS_PER_DIFFICULTY, type Difficulty, type GameResult } from '../core/types'
import { ResultModal } from '../ui/ResultModal'
import { Topbar } from '../ui/Topbar'

export function Play() {
  const { gameId = '', difficulty = '', level = '' } = useParams()
  const nav = useNavigate()
  const [result, setResult] = useState<GameResult | null>(null)
  const [attempt, setAttempt] = useState(0)
  const game = findGame(gameId)
  const n = Number(level)
  if (!game || !(difficulty in DIFFICULTY_INFO) || !Number.isInteger(n) || n < 1 || n > LEVELS_PER_DIFFICULTY) {
    return <Navigate to="/" replace />
  }
  const d = difficulty as Difficulty
  const base = `/${game.id}/${d}`
  const Game = game.Component

  const finish = (r: GameResult) => {
    saveResult(game.id, d, n, r.stars)
    setResult(r)
  }
  const go = (to: string) => {
    setResult(null)
    nav(to)
  }

  return (
    <main className="page play">
      <Topbar
        title={game.title}
        subtitle={`${DIFFICULTY_INFO[d].label} · Partida ${n}`}
        back={base}
        right={<button className="icon-btn" aria-label="Reiniciar partida" onClick={() => { setResult(null); setAttempt((a) => a + 1) }}>↻</button>}
      />
      <Game key={`${d}-${n}-${attempt}`} difficulty={d} level={n} onFinish={finish} />
      {result && (
        <ResultModal
          stars={result.stars}
          hasNext={n < LEVELS_PER_DIFFICULTY}
          onNext={() => go(`${base}/${n + 1}`)}
          onRetry={() => { setResult(null); setAttempt((a) => a + 1) }}
          onExit={() => go(base)}
        />
      )}
    </main>
  )
}
