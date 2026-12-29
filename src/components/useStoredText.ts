import { useEffect, useState } from 'react'

export const useStoredText = (key: string) => {
  const [text, setText] = useState(() => localStorage.getItem(key) ?? '')
  useEffect(() => localStorage.setItem(key, text), [key, text])
  return [text, setText] as const
}
