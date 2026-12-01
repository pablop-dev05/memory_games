import type { ComponentType } from 'react'

export type Difficulty = 'facil' | 'medio' | 'dificil'
export const DIFFICULTIES: Difficulty[] = ['facil', 'medio', 'dificil']
export const LEVELS_PER_DIFFICULTY = 20

export interface DifficultyInfo {
  label: string
  blurb: string
  color: string
}

export const DIFFICULTY_INFO: Record<Difficulty, DifficultyInfo> = {
  facil: { label: 'Fácil', blurb: 'Para empezar con calma', color: 'var(--easy)' },
  medio: { label: 'Medio', blurb: 'Un reto agradable', color: 'var(--medium)' },
  dificil: { label: 'Difícil', blurb: 'Para mentes con experiencia', color: 'var(--hard)' },
}

export interface GameResult {
  /** 1 a 3 estrellas */
  stars: 1 | 2 | 3
}

export interface GameProps {
  difficulty: Difficulty
  level: number // 1..20
  onFinish: (result: GameResult) => void
}

export interface GameDefinition {
  id: string
  title: string
  tagline: string
  icon: string
  /** Colores del degradado de la tarjeta del catálogo */
  gradient: [string, string]
  Component: ComponentType<GameProps>
}

export function starsFromMistakes(mistakes: number, allowance: [number, number]): 1 | 2 | 3 {
  if (mistakes <= allowance[0]) return 3
  if (mistakes <= allowance[1]) return 2
  return 1
}
