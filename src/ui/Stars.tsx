export function Stars({ value, max = 3 }: { value: number; max?: number }) {
  return (
    <span className="stars" aria-label={`${value} de ${max} estrellas`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < value ? 'on' : 'off'} aria-hidden>★</span>
      ))}
    </span>
  )
}
