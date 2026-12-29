export const boardPosition = (board: number, boardCount: number, rows: number) => {
  const row = Math.floor((board * rows) / boardCount)
  return { row, column: board - Math.ceil((row * boardCount) / rows) }
}
