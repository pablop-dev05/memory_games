import { Stars } from './Stars'

interface Props {
  stars: number
  hasNext: boolean
  onNext: () => void
  onRetry: () => void
  onExit: () => void
}

const MESSAGES = ['', '¡Bien hecho!', '¡Muy bien!', '¡Excelente!']

export function ResultModal({ stars, hasNext, onNext, onRetry, onExit }: Props) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Resultado">
      <div className="modal">
        <h2>{MESSAGES[stars]}</h2>
        <Stars value={stars} />
        <p style={{ color: 'var(--ink-soft)' }}>Nivel completado</p>
        <div className="actions">
          {hasNext && <button className="btn" onClick={onNext}>Siguiente nivel →</button>}
          <button className="btn ghost" onClick={onRetry}>Repetir</button>
          <button className="btn ghost" onClick={onExit}>Elegir otro nivel</button>
        </div>
      </div>
    </div>
  )
}
