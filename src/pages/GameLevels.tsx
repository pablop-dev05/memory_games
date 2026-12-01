import { Link, Navigate, useParams } from 'react-router-dom'
import { findGame } from '../core/catalog'
import { completedCount, useProgress } from '../core/storage'
import { DIFFICULTIES, DIFFICULTY_INFO, LEVELS_PER_DIFFICULTY } from '../core/types'
import { Topbar } from '../ui/Topbar'

export function GameLevels() {
  const { gameId = '' } = useParams()
  const game = findGame(gameId)
  const progress = useProgress()
  if (!game) return <Navigate to="/" replace />
  return (
    <main className="page">
      <Topbar title={game.title} subtitle={game.tagline} back="/" />
      <p className="page-sub" style={{ marginBottom: 18 }}>Elige la dificultad:</p>
      <div className="diff-list">
        {DIFFICULTIES.map((d, i) => {
          const info = DIFFICULTY_INFO[d]
          const done = completedCount(progress, game.id, d)
          return (
            <Link key={d} to={`/${game.id}/${d}`} className="diff-card" style={{ ['--dc' as string]: info.color }}>
              <span className="diff-badge" aria-hidden>{'★'.repeat(i + 1)}</span>
              <div>
                <h3>{info.label}</h3>
                <p>{info.blurb}</p>
                <div className="meter"><i style={{ width: `${(done / LEVELS_PER_DIFFICULTY) * 100}%` }} /></div>
              </div>
              <span className="count">{done}/{LEVELS_PER_DIFFICULTY}</span>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
