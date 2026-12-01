const ROWS = ['QWERTYUIOP', 'ASDFGHJKLÑ', 'ZXCVBNM']

interface Props {
  onKey: (letter: string) => void
  onBackspace: () => void
}

/** Teclado en pantalla grande y táctil (evita el teclado del sistema, que tapa el crucigrama). */
export function Keyboard({ onKey, onBackspace }: Props) {
  return (
    <div className="kbd" role="group" aria-label="Teclado">
      {ROWS.map((row, i) => (
        <div className="kbd-row" key={row}>
          {[...row].map((l) => (
            <button key={l} className="key" onClick={() => onKey(l)}>{l}</button>
          ))}
          {i === 2 && <button className="key wide" onClick={onBackspace} aria-label="Borrar">⌫</button>}
        </div>
      ))}
    </div>
  )
}
