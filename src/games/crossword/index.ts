import type { GameDefinition } from '../../core/types'
import { CrosswordGame } from './CrosswordGame'

export const crossword: GameDefinition = {
  id: 'crucigramas',
  title: 'Crucigramas',
  tagline: 'Descubre las palabras a partir de sus pistas',
  icon: '🧩',
  gradient: ['#1f6f78', '#2fa3a0'],
  Component: CrosswordGame,
}
