import type { GameDefinition } from '../../core/types'
import { WordSearchGame } from './WordSearchGame'

export const wordsearch: GameDefinition = {
  id: 'sopas-de-letras',
  title: 'Sopas de letras',
  tagline: 'Encuentra las palabras escondidas',
  icon: '🔍',
  gradient: ['#c8553d', '#e8895a'],
  Component: WordSearchGame,
}
