import { expect, it } from 'vitest'
import { boardPosition } from './boardPosition'

it.each([
  [8, 2, [4, 4]],
  [8, 3, [3, 3, 2]],
  [5, 4, [2, 1, 1, 1]],
  [4, 1, [4]],
  [3, 3, [1, 1, 1]],
])('lays out %i boards in %i rows', (boardCount, rows, expected) => {
  const positions = Array.from({ length: boardCount }, (_, board) => boardPosition(board, boardCount, rows))
  expect(positions).toEqual(
    expected.flatMap((columns, row) => Array.from({ length: columns }, (_, column) => ({ row, column }))),
  )
})
