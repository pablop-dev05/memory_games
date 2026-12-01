import { useCallback, useEffect, useMemo, useState } from 'react'
import { starsFromMistakes, type GameProps } from '../../core/types'
import { Keyboard } from '../../ui/Keyboard'
import { generateCrossword, type Dir, type Entry } from './generator'

const key = (r: number, c: number) => `${r},${c}`

export function CrosswordGame({ difficulty, level, onFinish }: GameProps) {
  const cw = useMemo(() => generateCrossword(difficulty, level), [difficulty, level])
  const [input, setInput] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {}
    cw.givens.forEach((k) => {
      const [r, c] = k.split(',').map(Number) as [number, number]
      init[k] = cw.cells[r]![c] as string
    })
    return init
  })
  const [wrong, setWrong] = useState<Set<string>>(new Set())
  const [penalties, setPenalties] = useState(0)
  const [message, setMessage] = useState('')
  const first = cw.entries[0] as Entry
  const [sel, setSel] = useState<{ r: number; c: number; dir: Dir }>({ r: first.row, c: first.col, dir: first.dir })

  // celda -> entradas que la contienen
  const cellEntries = useMemo(() => {
    const m = new Map<string, Partial<Record<Dir, Entry>>>()
    for (const e of cw.entries) {
      for (let i = 0; i < e.word.length; i++) {
        const k = key(e.row + (e.dir === 'down' ? i : 0), e.col + (e.dir === 'across' ? i : 0))
        m.set(k, { ...m.get(k), [e.dir]: e })
      }
    }
    return m
  }, [cw])

  const activeEntry = cellEntries.get(key(sel.r, sel.c))?.[sel.dir] ?? cellEntries.get(key(sel.r, sel.c))?.[sel.dir === 'across' ? 'down' : 'across']
  const activeCells = useMemo(() => {
    const s = new Set<string>()
    if (activeEntry) {
      for (let i = 0; i < activeEntry.word.length; i++) {
        s.add(key(activeEntry.row + (activeEntry.dir === 'down' ? i : 0), activeEntry.col + (activeEntry.dir === 'across' ? i : 0)))
      }
    }
    return s
  }, [activeEntry])

  const select = (r: number, c: number) => {
    const here = cellEntries.get(key(r, c))
    if (!here) return
    if (r === sel.r && c === sel.c && here.across && here.down) {
      setSel({ r, c, dir: sel.dir === 'across' ? 'down' : 'across' })
    } else {
      setSel({ r, c, dir: here[sel.dir] ? sel.dir : (here.across ? 'across' : 'down') })
    }
    setMessage('')
  }

  const selectEntry = (e: Entry) => setSel({ r: e.row, c: e.col, dir: e.dir })

  const step = (dir: 1 | -1) => {
    if (!activeEntry) return
    const i = cw.entries.indexOf(activeEntry)
    selectEntry(cw.entries[(i + dir + cw.entries.length) % cw.entries.length] as Entry)
  }

  const move = (r: number, c: number, delta: 1 | -1) => {
    const e = activeEntry
    if (!e) return
    const nr = r + (e.dir === 'down' ? delta : 0)
    const nc = c + (e.dir === 'across' ? delta : 0)
    if (activeCells.has(key(nr, nc))) setSel({ r: nr, c: nc, dir: e.dir })
  }

  const checkComplete = useCallback(
    (next: Record<string, string>, pen: number) => {
      const full = cw.cells.every((row, r) => row.every((ch, c) => !ch || next[key(r, c)]))
      if (!full) return
      const bad = new Set<string>()
      cw.cells.forEach((row, r) => row.forEach((ch, c) => { if (ch && next[key(r, c)] !== ch) bad.add(key(r, c)) }))
      if (bad.size === 0) {
        onFinish({ stars: starsFromMistakes(pen, [0, 3]) })
      } else {
        setWrong(bad)
        setPenalties(pen + 1)
        setMessage('Hay letras incorrectas, marcadas en rojo. ¡Ánimo!')
      }
    },
    [cw, onFinish],
  )

  const type = useCallback(
    (letter: string) => {
      const k = key(sel.r, sel.c)
      if (cw.givens.has(k)) return move(sel.r, sel.c, 1)
      const next = { ...input, [k]: letter }
      setInput(next)
      setWrong((w) => { const n = new Set(w); n.delete(k); return n })
      move(sel.r, sel.c, 1)
      checkComplete(next, penalties)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sel, input, penalties, cw, activeEntry, activeCells, checkComplete],
  )

  const backspace = useCallback(() => {
    const k = key(sel.r, sel.c)
    if (input[k] && !cw.givens.has(k)) {
      const next = { ...input }
      delete next[k]
      setInput(next)
    } else {
      move(sel.r, sel.c, -1)
    }
    setWrong(new Set())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel, input, cw, activeEntry, activeCells])

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return
      if (ev.key === 'Backspace') { ev.preventDefault(); backspace() }
      else if (/^[a-zA-ZñÑ]$/.test(ev.key)) type(ev.key.toUpperCase())
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [type, backspace])

  const check = () => {
    const bad = new Set<string>()
    cw.cells.forEach((row, r) => row.forEach((ch, c) => { const v = input[key(r, c)]; if (ch && v && v !== ch) bad.add(key(r, c)) }))
    setWrong(bad)
    if (bad.size) { setPenalties((p) => p + 1); setMessage(`${bad.size === 1 ? 'Hay 1 letra incorrecta' : `Hay ${bad.size} letras incorrectas`}, marcadas en rojo.`) }
    else setMessage('Todo lo escrito hasta ahora es correcto. ¡Sigue así!')
  }

  const hint = () => {
    const k = key(sel.r, sel.c)
    const letter = cw.cells[sel.r]![sel.c] as string
    if (input[k] === letter) return
    const next = { ...input, [k]: letter }
    setInput(next)
    setWrong((w) => { const n = new Set(w); n.delete(k); return n })
    setPenalties((p) => p + 1)
    setMessage('')
    checkComplete(next, penalties + 1)
  }

  const across = cw.entries.filter((e) => e.dir === 'across')
  const down = cw.entries.filter((e) => e.dir === 'down')
  const filled = cw.cells.flat().filter(Boolean).length
  const done = Object.keys(input).length

  return (
    <div className="cw">
      <div className="status">
        <span className="pill">Letras: {done}/{filled}</span>
      </div>

      <div className="clue-bar" aria-live="polite">
        <button className="icon-btn" onClick={() => step(-1)} aria-label="Pista anterior">‹</button>
        <p>
          <b>{activeEntry?.number}{activeEntry?.dir === 'across' ? ' →' : ' ↓'}</b> {activeEntry?.clue}
          <small> ({activeEntry?.word.length} letras)</small>
        </p>
        <button className="icon-btn" onClick={() => step(1)} aria-label="Pista siguiente">›</button>
      </div>

      <div className="cw-grid" style={{ ['--cols' as string]: cw.cols, ['--rows' as string]: cw.rows }}>
        {cw.cells.map((row, r) =>
          row.map((ch, c) => {
            const k = key(r, c)
            if (!ch) return <div key={k} className="cw-cell block" />
            const number = cw.entries.find((e) => e.row === r && e.col === c)?.number
            const cls = ['cw-cell']
            if (activeCells.has(k)) cls.push('in-word')
            if (r === sel.r && c === sel.c) cls.push('current')
            if (wrong.has(k)) cls.push('wrong')
            if (cw.givens.has(k)) cls.push('given')
            return (
              <button key={k} className={cls.join(' ')} onClick={() => select(r, c)} aria-label={`Fila ${r + 1} columna ${c + 1}`}>
                {number && <span className="n">{number}</span>}
                <span className="l">{input[k] ?? ''}</span>
              </button>
            )
          }),
        )}
      </div>

      <p className="cw-message" role="status">{message}&nbsp;</p>

      <div className="cw-actions">
        <button className="btn ghost small" onClick={check}>Comprobar</button>
        <button className="btn accent small" onClick={hint}>💡 Una pista</button>
      </div>

      <Keyboard onKey={type} onBackspace={backspace} />

      <div className="clue-lists">
        {[['Horizontales →', across], ['Verticales ↓', down]].map(([title, list]) => (
          <section className="panel" key={title as string}>
            <h3>{title as string}</h3>
            <ul>
              {(list as Entry[]).map((e) => (
                <li key={e.id}>
                  <button className={e === activeEntry ? 'active' : ''} onClick={() => selectEntry(e)}>
                    <b>{e.number}.</b> {e.clue} <small>({e.word.length})</small>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
