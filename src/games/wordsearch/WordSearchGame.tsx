import { useMemo, useRef, useState } from 'react'
import { starsFromMistakes, type GameProps } from '../../core/types'
import { generateWordSearch, lineBetween } from './generator'

type Cell = [number, number]
const COLORS = ['#f4b942', '#7cc4b8', '#f08a6c', '#9bb8e8', '#c7a4e0', '#a8d672', '#f2a0b8', '#e6c07b', '#86d3e0', '#d9a07a']

export function WordSearchGame({ difficulty, level, onFinish }: GameProps) {
  const puzzle = useMemo(() => generateWordSearch(difficulty, level), [difficulty, level])
  const [found, setFound] = useState<string[]>([])
  const [anchor, setAnchor] = useState<Cell | null>(null)
  const [end, setEnd] = useState<Cell | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const [flash, setFlash] = useState<string | null>(null)
  const [shake, setShake] = useState(false)
  const dragging = useRef(false)

  const foundCells = useMemo(() => {
    const m = new Map<string, number>()
    puzzle.placements.forEach((p, idx) => {
      if (!found.includes(p.word)) return
      for (let i = 0; i < p.word.length; i++) m.set(`${p.row + p.dr * i},${p.col + p.dc * i}`, idx)
    })
    return m
  }, [found, puzzle])

  const line = useMemo(() => (anchor && end ? lineBetween(anchor, end) : null), [anchor, end])
  const lineSet = useMemo(() => new Set((line ?? (anchor ? [anchor] : [])).map(([r, c]) => `${r},${c}`)), [line, anchor])

  const cellAt = (x: number, y: number): Cell | null => {
    const el = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-r]')
    return el ? [Number(el.dataset.r), Number(el.dataset.c)] : null
  }

  const commit = (a: Cell, b: Cell) => {
    const cells = lineBetween(a, b)
    setAnchor(null)
    setEnd(null)
    if (!cells || cells.length < 2) return
    const text = cells.map(([r, c]) => puzzle.grid[r]![c]).join('')
    const rev = [...text].reverse().join('')
    const hit = puzzle.placements.find((p) => !found.includes(p.word) && (p.word === text || p.word === rev))
    if (hit) {
      const next = [...found, hit.word]
      setFound(next)
      setFlash(null)
      if (next.length === puzzle.placements.length) onFinish({ stars: starsFromMistakes(mistakes, [2, 5]) })
    } else {
      setMistakes((m) => m + 1)
      setShake(true)
      setTimeout(() => setShake(false), 350)
    }
  }

  const down = (e: React.PointerEvent) => {
    const cell = cellAt(e.clientX, e.clientY)
    if (!cell) return
    if (anchor && (cell[0] !== anchor[0] || cell[1] !== anchor[1])) {
      commit(anchor, cell)
      return
    }
    dragging.current = true
    setAnchor(cell)
    setEnd(cell)
    setFlash(null)
  }
  const move = (e: React.PointerEvent) => {
    if (!dragging.current) return
    const cell = cellAt(e.clientX, e.clientY)
    if (cell) setEnd(cell)
  }
  const up = () => {
    if (!dragging.current) return
    dragging.current = false
    if (anchor && end && (anchor[0] !== end[0] || anchor[1] !== end[1])) commit(anchor, end)
    // si fue un simple toque, queda la casilla marcada a la espera del segundo toque
  }

  const hint = () => {
    const p = puzzle.placements.find((x) => !found.includes(x.word))
    if (!p) return
    setFlash(`${p.row},${p.col}`)
    setMistakes((m) => m + 1)
  }

  return (
    <div className="ws">
      <div className="status">
        <span className="pill">{puzzle.theme.icon} {puzzle.theme.name}</span>
        <span className="pill">Encontradas: {found.length}/{puzzle.placements.length}</span>
      </div>

      <div
        className={`ws-grid${shake ? ' shake' : ''}`}
        style={{ ['--n' as string]: puzzle.size }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        role="grid"
        aria-label="Sopa de letras"
      >
        {puzzle.grid.map((row, r) =>
          row.map((ch, c) => {
            const k = `${r},${c}`
            const f = foundCells.get(k)
            const cls = ['ws-cell']
            if (lineSet.has(k)) cls.push('sel')
            if (f !== undefined) cls.push('found')
            if (flash === k) cls.push('flash')
            return (
              <div
                key={k}
                data-r={r}
                data-c={c}
                className={cls.join(' ')}
                style={f !== undefined ? { background: COLORS[f % COLORS.length] } : undefined}
              >
                {ch}
              </div>
            )
          }),
        )}
      </div>
      <p className="ws-help">Arrastra el dedo sobre la palabra, o toca su primera y su última letra.</p>

      <div className="ws-words panel">
        {[...puzzle.placements]
          .sort((a, b) => a.word.localeCompare(b.word, 'es'))
          .map((p) => (
            <span key={p.word} className={`word${found.includes(p.word) ? ' got' : ''}`}>
              {p.word}
            </span>
          ))}
      </div>

      <div className="cw-actions">
        <button className="btn accent small" onClick={hint}>💡 Una pista</button>
      </div>
    </div>
  )
}
