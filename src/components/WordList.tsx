import type { ChangeEvent, KeyboardEvent } from 'react'
import { WORD_LENGTH } from '../scoring/scoreBoard'

type Props = {
  title: string
  itemName: string
  values: string[]
  isTicked?: (value: string) => boolean
  onChange: (index: number, value: string) => void
}

const lettersOnly = (text: string) => text.replace(/[^a-z]/gi, '').toUpperCase()

const focusNext = (input: HTMLInputElement) =>
  input.closest('li')?.nextElementSibling?.querySelector('input')?.focus()

const focusPrevious = (input: HTMLInputElement) =>
  input.closest('li')?.previousElementSibling?.querySelector('input')?.focus()

const goBackWhenEmpty = (event: KeyboardEvent<HTMLInputElement>) => {
  if (event.key !== 'Backspace' || event.currentTarget.value) return
  event.preventDefault()
  focusPrevious(event.currentTarget)
}

export const WordList = ({ title, itemName, values, isTicked, onChange }: Props) => {
  const change = (index: number, { target }: ChangeEvent<HTMLInputElement>) => {
    const value = lettersOnly(target.value)
    onChange(index, value)
    if (value.length === WORD_LENGTH) focusNext(target)
  }

  return (
    <section>
      <h2>{title}</h2>
      <ol className="card words">
        {values.map((value, index) => (
          <li key={index} className={isTicked?.(value) ? 'ticked' : undefined}>
            <input
              aria-label={`${itemName} ${index + 1}`}
              value={value}
              maxLength={WORD_LENGTH}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              onChange={(event) => change(index, event)}
              onKeyDown={goBackWhenEmpty}
            />
          </li>
        ))}
      </ol>
    </section>
  )
}
