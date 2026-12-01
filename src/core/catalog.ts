import type { GameDefinition } from './types'
import { crossword } from '../games/crossword'
import { wordsearch } from '../games/wordsearch'
import { cardPairs } from '../games/pairs/cardPairs'
import { guessPair } from '../games/pairs/guessPair'
import { sequence } from '../games/sequence'
import { missing } from '../games/missing'

/** Para añadir un juego nuevo basta con registrarlo aquí. */
export const GAMES: GameDefinition[] = [crossword, wordsearch, cardPairs, guessPair, sequence, missing]

export const findGame = (id: string) => GAMES.find((g) => g.id === id)
