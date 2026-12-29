import { describe, expect, it } from 'vitest'
import { scoreBoard, scoreGuess, type Tile } from './scoreBoard'

const INITIALS: Record<Tile, string> = { correct: 'C', misplaced: 'M', absent: 'A', unplayed: '_' }
const initials = (tiles: Tile[]) => tiles.map((tile) => INITIALS[tile]).join('')

describe('scoreGuess', () => {
  it.each([
    ['MUSIC', 'MUSIC', 'CCCCC'],
    ['ADIEU', 'MUSIC', 'AAMAM'],
    ['HURRY', 'FURRY', 'ACCCC'],
    ['ALLOY', 'LABEL', 'MMMAA'],
    ['EERIE', 'THERE', 'MAMAC'],
    ['ROTOR', 'WORRY', 'MCAAM'],
    ['SASSY', 'BASIC', 'ACCAA'],
  ])('scores %s against %s', (guess, word, expected) => {
    expect(initials(scoreGuess(guess, word))).toBe(expected)
  })
})

describe('scoreBoard', () => {
  it('leaves rows after the solution unplayed', () => {
    expect(scoreBoard('MUSIC', ['ADIEU', 'MUSIC', 'PIQUE']).map(initials)).toEqual(['AAMAM', 'CCCCC', '_____'])
  })

  it('leaves unfinished guesses and boards without a word unplayed', () => {
    expect(scoreBoard('MUSIC', ['', 'ADI']).map(initials)).toEqual(['_____', '_____'])
    expect(scoreBoard('', ['', 'ADIEU']).map(initials)).toEqual(['_____', '_____'])
  })
})
