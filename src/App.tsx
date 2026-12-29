import { useState } from 'react'
import { NumberField } from './components/NumberField'
import { ShareImage } from './components/ShareImage'
import { Toggle } from './components/Toggle'
import { useStoredText } from './components/useStoredText'
import { WordList } from './components/WordList'
import { gameNames } from './gameNames'
import { scoreBoard, WORD_LENGTH } from './scoring/scoreBoard'

const EXTRA_GUESSES = 5
const TABS = ['Words', 'Guesses', 'Image']

const today = () => new Date().toLocaleDateString('sv')

const resize = (values: string[], length: number) => Array.from({ length }, (_, index) => values[index] ?? '')

export const App = () => {
  const [wordCount, setWordCount] = useState(8)
  const [guessCount, setGuessCount] = useState(wordCount + EXTRA_GUESSES)
  const [imageRows, setImageRows] = useState(2)
  const [typedWords, setTypedWords] = useState<string[]>([])
  const [typedGuesses, setTypedGuesses] = useState<string[]>([])
  const [date, setDate] = useState(today)
  const [name, setName] = useStoredText('name')
  const [colourblind, setColourblind] = useStoredText('colourblind')
  const [showLetters, setShowLetters] = useState(false)
  const [tab, setTab] = useState(TABS[0])

  const words = resize(typedWords, wordCount)
  const guesses = resize(typedGuesses, guessCount)
  const title = gameNames[wordCount] ?? `${wordCount}-ordle`

  const content = {
    title,
    subtitle: [name.trim(), date].filter(Boolean).join(', '),
    boards: words.map((word) => scoreBoard(word, guesses)),
    guesses,
    rows: imageRows,
    showLetters,
    colourblind: colourblind === 'on',
  }

  const changeWordCount = (count: number) => {
    setWordCount(count)
    setGuessCount(count + EXTRA_GUESSES)
  }

  return (
    <div className="app" data-tab={tab}>
      <main className="inputs">
        <h1>N-ordle Visualizer</h1>
        <div className="panel" data-panel="Words">
          <section className="card options">
            <NumberField label="Words" value={wordCount} onChange={changeWordCount} />
            <NumberField label="Guesses" value={guessCount} onChange={setGuessCount} />
          </section>
          <WordList
            title="Correct words"
            itemName="Word"
            values={words}
            onChange={(index, word) => setTypedWords(words.with(index, word))}
          />
        </div>
        <div className="panel" data-panel="Guesses">
          <WordList
            title="My guesses"
            itemName="Guess"
            values={guesses}
            isTicked={(guess) => guess.length === WORD_LENGTH && words.includes(guess)}
            onChange={(index, guess) => setTypedGuesses(guesses.with(index, guess))}
          />
        </div>
        <section className="card options" data-panel="Image">
          <NumberField label="Image rows" value={imageRows} onChange={setImageRows} />
          <label>
            Date
            <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
          <label>
            Name
            <input value={name} maxLength={30} placeholder="Optional" onChange={(event) => setName(event.target.value)} />
          </label>
          <Toggle label="Show letters" checked={showLetters} onChange={setShowLetters} />
          <Toggle
            label="Colourblind mode"
            checked={colourblind === 'on'}
            onChange={(checked) => setColourblind(checked ? 'on' : '')}
          />
        </section>
      </main>
      <section className="image" data-panel="Image" aria-label="Image">
        <ShareImage content={content} fileName={`${title}-${date}`.toLowerCase()} />
      </section>
      <nav>
        {TABS.map((name) => (
          <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>
            {name}
          </button>
        ))}
      </nav>
    </div>
  )
}
