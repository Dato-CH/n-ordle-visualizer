export const WORD_LENGTH = 5

export type Tile = 'correct' | 'misplaced' | 'absent' | 'unplayed'

const UNPLAYED: Tile[] = Array(WORD_LENGTH).fill('unplayed')

export const scoreGuess = (guess: string, word: string): Tile[] => {
  const unmatched = [...word].filter((letter, i) => guess[i] !== letter)
  return [...guess].map((letter, i) => {
    if (word[i] === letter) return 'correct'
    const found = unmatched.indexOf(letter)
    if (found === -1) return 'absent'
    unmatched.splice(found, 1)
    return 'misplaced'
  })
}

export const scoreBoard = (word: string, guesses: string[]): Tile[][] => {
  const solvedRow = guesses.indexOf(word)
  return guesses.map((guess, row) => {
    const isPlayed = solvedRow === -1 || row <= solvedRow
    const isComplete = word.length === WORD_LENGTH && guess.length === WORD_LENGTH
    return isPlayed && isComplete ? scoreGuess(guess, word) : UNPLAYED
  })
}
