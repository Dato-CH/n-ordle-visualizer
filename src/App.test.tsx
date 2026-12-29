import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { App } from './App'
import { drawImage } from './image/drawImage'

vi.mock('./image/drawImage', () => ({ drawImage: vi.fn() }))

const field = (name: string) => screen.getByLabelText<HTMLInputElement>(name)
const image = () => vi.mocked(drawImage).mock.lastCall![1]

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
  expect(image().title).toBe('Octordle')
  await userEvent.click(field('Increase Words'))
  expect(image().title).toBe('9-ordle')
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
  cleanup()
  render(<App />)
  expect(image()).toMatchObject({ showLetters: false, colourblind: true })
})
