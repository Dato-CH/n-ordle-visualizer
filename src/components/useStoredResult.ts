import { useEffect, useState } from 'react'

const KEY = 'result'

const today = () => new Date().toLocaleDateString('sv')

const emptyEntries = () => ({ words: [] as string[], guesses: [] as string[], date: today() })

const loadResult = () => {
  const result = {
    wordCount: 8,
    guessCount: 13,
    imageRows: 2,
    ...emptyEntries(),
    ...JSON.parse(localStorage.getItem(KEY) ?? '{}'),
  }
  const isEmpty = ![...result.words, ...result.guesses].some(Boolean)
  return isEmpty ? { ...result, date: today() } : result
}

type Result = ReturnType<typeof emptyEntries> & { wordCount: number; guessCount: number; imageRows: number }

export const useStoredResult = () => {
  const [result, setResult] = useState<Result>(loadResult)
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(result)), [result])

  const update = (changes: Partial<Result>) => setResult({ ...result, ...changes })
  const reset = () => update(emptyEntries())
  return { result, update, reset }
}
