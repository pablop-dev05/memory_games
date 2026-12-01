import { Link } from 'react-router-dom'
import { GAMES } from '../core/catalog'

export function Home() {
  return (
    <main className="page">
      <div className="hero">
        <p className="eyebrow">Mente Activa</p>
        <h1 className="page-title">¿A qué te apetece jugar hoy?</h1>
        <p className="page-sub">Elige un juego y entrena tu memoria a tu ritmo.</p>
      </div>
      <nav className="catalog" aria-label="Juegos">
        {GAMES.map((g) => (
          <Link
            key={g.id}
            to={`/${g.id}`}
            className="game-card"
            style={{ background: `linear-gradient(145deg, ${g.gradient[0]}, ${g.gradient[1]})` }}
          >
            <span className="big-icon" aria-hidden>{g.icon}</span>
            <span className="chip">3 niveles · 60 partidas</span>
            <h2>{g.title}</h2>
            <p>{g.tagline}</p>
          </Link>
        ))}
      </nav>
    </main>
  )
}
