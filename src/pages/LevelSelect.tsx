import { Link, Navigate, useParams } from 'react-router-dom'
import { findGame } from '../core/catalog'
import { starsFor, useProgress } from '../core/storage'
import { DIFFICULTY_INFO, LEVELS_PER_DIFFICULTY, type Difficulty } from '../core/types'
import { Stars } from '../ui/Stars'
import { Topbar } from '../ui/Topbar'

export function LevelSelect() {
  const { gameId = '', difficulty = '' } = useParams()
  const game = findGame(gameId)
  const progress = useProgress()
  if (!game || !(difficulty in DIFFICULTY_INFO)) return <Navigate to="/" replace />
  const d = difficulty as Difficulty
  const info = DIFFICULTY_INFO[d]
  return (
    <main className="page">
      <Topbar title={`${game.title} · ${info.label}`} subtitle="Elige una partida" back={`/${game.id}`} />
      <div className="levels" style={{ ['--dc' as string]: info.color }}>
        {Array.from({ length: LEVELS_PER_DIFFICULTY }, (_, i) => i + 1).map((n) => {
          const s = starsFor(progress, game.id, d, n)
          return (
            <Link key={n} to={`/${game.id}/${d}/${n}`} className={`tile${s ? ' done' : ''}`} aria-label={`Partida ${n}`}>
              <span className="num">{n}</span>
              <Stars value={s} />
            </Link>
          )
        })}
      </div>
    </main>
  )
}
