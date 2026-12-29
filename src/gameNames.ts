type GameName = { name: string; modes?: Record<number, string> }

export const gameNames: Record<number, GameName> = {
  1: { name: 'Wordle' },
  2: { name: 'Dordle' },
  4: { name: 'Quordle', modes: { 8: 'Extreme', 9: 'Classic', 10: 'Sequence', 12: 'Chill' } },
  8: { name: 'Octordle', modes: { 12: 'Extreme', 13: 'Classic', 15: 'Sequence', 16: 'Chill' } },
  16: { name: 'Sedecordle' },
  32: { name: 'Duotrigordle', modes: { 38: 'Jumble', 39: 'Sequence' } },
}
