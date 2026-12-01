import { useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'

interface Props {
  title: string
  subtitle?: string
  back?: string | number
  right?: ReactNode
}

export function Topbar({ title, subtitle, back, right }: Props) {
  const nav = useNavigate()
  return (
    <header className="topbar">
      {back !== undefined && (
        <button className="icon-btn" aria-label="Volver" onClick={() => (typeof back === 'number' ? nav(back) : nav(back))}>
          ←
        </button>
      )}
      <div className="grow">
        <h1>{title}</h1>
        {subtitle && <small>{subtitle}</small>}
      </div>
      {right}
    </header>
  )
}
