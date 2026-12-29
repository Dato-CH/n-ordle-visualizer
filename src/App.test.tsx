import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { App } from './App'
import { drawImage } from './image/drawImage'

vi.mock('./image/drawImage', () => ({ drawImage: vi.fn() }))

const field = (name: string) => screen.getByLabelText<HTMLInputElement>(name)
const image = () => vi.mocked(drawImage).mock.lastCall![1]

const today = new Date().toLocaleDateString('sv')

const reopen = () => {
  cleanup()
  render(<App />)
}

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png,')
  localStorage.clear()
  render(<App />)
})
afterEach(cleanup)

it('sets guesses to words + 5 and lets them change freely', async () => {
  await userEvent.click(field('Decrease Words'))
  expect(field('Guesses').value).toBe('12')
  await userEvent.clear(field('Guesses'))
  expect(field('Guesses').value).toBe('0')
  expect(field('Words').value).toBe('7')
})

it('names known games and numbers the rest', async () => {
  expect(image().title).toBe('Octordle (Classic)')
  await userEvent.click(field('Increase Words'))
  expect(image().title).toBe('9-ordle (14 guesses)')
})

it('names known modes and shows the number of guesses for the rest', async () => {
  expect(image().title).toBe('Octordle (Classic)')
  await userEvent.click(field('Decrease Guesses'))
  expect(image().title).toBe('Octordle (Extreme)')
  await userEvent.click(field('Decrease Guesses'))
  expect(image().title).toBe('Octordle (11 guesses)')
})

it('moves on after five letters and back on Backspace in an empty field', async () => {
  await userEvent.type(field('Word 1'), 'music')
  expect(document.activeElement).toBe(field('Word 2'))
  await userEvent.keyboard('{Backspace}')
  expect(document.activeElement).toBe(field('Word 1'))
  expect(field('Word 1').value).toBe('MUSIC')
})

it('colours the image while typing', async () => {
  await userEvent.type(field('Word 1'), 'music')
  await userEvent.type(field('Guess 1'), 'adieu')
  expect(image().boards[0][0]).toEqual(['absent', 'absent', 'misplaced', 'absent', 'misplaced'])
})

it('hides letters by default and remembers only colourblind mode', async () => {
  expect(image()).toMatchObject({ showLetters: false, colourblind: false })
  await userEvent.click(field('Show letters'))
  await userEvent.click(field('Colourblind mode'))
  expect(image()).toMatchObject({ showLetters: true, colourblind: true })
  reopen()
  expect(image()).toMatchObject({ showLetters: false, colourblind: true })
})

it('keeps the result after a refresh', async () => {
  await userEvent.click(field('Decrease Words'))
  await userEvent.click(field('Increase Guesses'))
  await userEvent.click(field('Increase Image rows'))
  await userEvent.type(field('Word 1'), 'music')
  await userEvent.type(field('Guess 1'), 'adieu')
  reopen()
  expect(field('Words').value).toBe('7')
  expect(field('Guesses').value).toBe('13')
  expect(field('Image rows').value).toBe('3')
  expect(field('Word 1').value).toBe('MUSIC')
  expect(field('Guess 1').value).toBe('ADIEU')
})

it('keeps the date of a saved result but opens an empty board on today', () => {
  localStorage.setItem('result', JSON.stringify({ words: ['MUSIC'], date: '2026-01-02' }))
  reopen()
  expect(field('Date').value).toBe('2026-01-02')
  localStorage.setItem('result', JSON.stringify({ words: [''], date: '2026-01-02' }))
  reopen()
  expect(field('Date').value).toBe(today)
})

it('resets the words, guesses and date once confirmed', async () => {
  localStorage.setItem('name', 'Sam')
  localStorage.setItem(
    'result',
    JSON.stringify({ wordCount: 4, words: ['MUSIC'], guesses: ['ADIEU'], date: '2026-01-02' }),
  )
  reopen()
  const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValueOnce(true)
  await userEvent.click(screen.getByText('Reset'))
  expect(field('Word 1').value).toBe('MUSIC')
  await userEvent.click(screen.getByText('Reset'))
  expect(confirm).toHaveBeenCalledTimes(2)
  expect(field('Word 1').value).toBe('')
  expect(field('Guess 1').value).toBe('')
  expect(field('Date').value).toBe(today)
  expect(field('Words').value).toBe('4')
  expect(field('Name').value).toBe('Sam')
})
