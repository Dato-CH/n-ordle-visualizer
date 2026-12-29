import { WORD_LENGTH, type Tile } from '../scoring/scoreBoard'
import { boardPosition } from './boardPosition'

export type ImageContent = {
  title: string
  subtitle: string
  boards: Tile[][][]
  guesses: string[]
  rows: number
  showLetters: boolean
  colourblind: boolean
}

const SCALE = 2
const TILE = 16
const STEP = TILE + 2
const BOARD_GAP = 16
const PADDING = 20
const HEADER = 60
const MIN_WIDTH = 236
const FONT = 'system-ui, sans-serif'

type Palette = Record<Tile, string> & { letter: string }

const STANDARD: Palette = {
  correct: '#538d4e',
  misplaced: '#b59f3b',
  absent: '#3a3a3c',
  unplayed: '#3a3a3c',
  letter: '#ffffff',
}

const HIGH_CONTRAST: Palette = {
  ...STANDARD,
  correct: '#f5793a',
  misplaced: '#85c0f9',
  letter: '#000000',
}

const drawTile = (context: CanvasRenderingContext2D, palette: Palette, tile: Tile, x: number, y: number) => {
  const inset = tile === 'unplayed' ? 0.5 : 0
  context.beginPath()
  context.roundRect(x + inset, y + inset, TILE - 2 * inset, TILE - 2 * inset, 2)
  if (tile === 'unplayed') {
    context.strokeStyle = palette[tile]
    context.stroke()
  } else {
    context.fillStyle = palette[tile]
    context.fill()
  }
}

const drawLetter = (context: CanvasRenderingContext2D, palette: Palette, tile: Tile, letter: string, x: number, y: number) => {
  context.fillStyle = tile === 'absent' ? STANDARD.letter : palette.letter
  context.fillText(letter, x + TILE / 2, y + TILE / 2 + 1)
}

export const drawImage = (canvas: HTMLCanvasElement, { title, subtitle, boards, ...content }: ImageContent) => {
  const boardCount = Math.max(1, boards.length)
  const rows = Math.min(Math.max(1, content.rows), boardCount)
  const palette = content.colourblind ? HIGH_CONTRAST : STANDARD
  const columns = Math.ceil(boardCount / rows)
  const boardWidth = WORD_LENGTH * STEP + BOARD_GAP
  const boardHeight = (boards[0]?.length ?? 0) * STEP + BOARD_GAP
  const boardsWidth = columns * boardWidth - BOARD_GAP
  const width = Math.max(MIN_WIDTH, 2 * PADDING + boardsWidth)
  const height = 2 * PADDING + HEADER + rows * boardHeight - BOARD_GAP

  canvas.width = width * SCALE
  canvas.height = height * SCALE
  const context = canvas.getContext('2d')!
  context.scale(SCALE, SCALE)
  context.fillStyle = '#151515'
  context.fillRect(0, 0, width, height)

  context.fillStyle = '#e1e1e1'
  context.textAlign = 'center'
  context.textBaseline = 'top'
  context.font = `bold 18px ${FONT}`
  context.fillText(title, width / 2, PADDING, width - 2 * PADDING)
  context.font = `15px ${FONT}`
  context.fillText(subtitle, width / 2, PADDING + 24, width - 2 * PADDING)

  context.font = `bold 11px ${FONT}`
  context.textBaseline = 'middle'
  boards.forEach((tileRows, board) => {
    const { row, column } = boardPosition(board, boards.length, rows)
    const left = (width - boardsWidth) / 2 + column * boardWidth
    const top = PADDING + HEADER + row * boardHeight
    tileRows.forEach((tiles, guess) =>
      tiles.forEach((tile, letter) => {
        const x = left + letter * STEP
        const y = top + guess * STEP
        drawTile(context, palette, tile, x, y)
        if (content.showLetters && tile !== 'unplayed') {
          drawLetter(context, palette, tile, content.guesses[guess][letter], x, y)
        }
      }),
    )
  })
}
