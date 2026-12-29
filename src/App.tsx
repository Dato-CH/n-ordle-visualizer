import { useState } from 'react'
import { NumberField } from './components/NumberField'
import { ShareImage } from './components/ShareImage'
import { Toggle } from './components/Toggle'
import { useStoredResult } from './components/useStoredResult'
import { useStoredText } from './components/useStoredText'
import { WordList } from './components/WordList'
import { gameNames } from './gameNames'
import { scoreBoard, WORD_LENGTH } from './scoring/scoreBoard'

const EXTRA_GUESSES = 5
const TABS = ['Words', 'Guesses', 'Image']

const resize = (values: string[], length: number) => Array.from({ length }, (_, index) => values[index] ?? '')

export const App = () => {
  const { result, update, reset } = useStoredResult()
  const { wordCount, guessCount, imageRows, date } = result
  const [name, setName] = useStoredText('name')
  const [colourblind, setColourblind] = useStoredText('colourblind')
  const [showLetters, setShowLetters] = useState(false)
  const [tab, setTab] = useState(TABS[0])

  const words = resize(result.words, wordCount)
  const guesses = resize(result.guesses, guessCount)
  const game = gameNames[wordCount]
  const gameName = game?.name ?? `${wordCount}-ordle`
  const mode = game?.modes?.[guessCount] ?? `${guessCount} guesses`

  const content = {
    title: `${gameName} (${mode})`,
    subtitle: [name.trim(), date].filter(Boolean).join(', '),
    boards: words.map((word) => scoreBoard(word, guesses)),
    guesses,
    rows: imageRows,
    showLetters,
    colourblind: colourblind === 'on',
  }

  const confirmReset = () => {
    if (confirm('Clear all words and guesses?')) reset()
  }

  return (
    <div className="app" data-tab={tab}>
      <main className="inputs">
        <header>
          <h1>N-ordle Visualizer</h1>
          <button onClick={confirmReset}>Reset</button>
        </header>
        <div className="panel" data-panel="Words">
          <section className="card options">
            <NumberField
              label="Words"
              value={wordCount}
              onChange={(count) => update({ wordCount: count, guessCount: count + EXTRA_GUESSES })}
            />
            <NumberField label="Guesses" value={guessCount} onChange={(count) => update({ guessCount: count })} />
          </section>
          <WordList
            title="Correct words"
            itemName="Word"
            values={words}
            onChange={(index, word) => update({ words: words.with(index, word) })}
          />
        </div>
        <div className="panel" data-panel="Guesses">
          <WordList
            title="My guesses"
            itemName="Guess"
            values={guesses}
            isTicked={(guess) => guess.length === WORD_LENGTH && words.includes(guess)}
            onChange={(index, guess) => update({ guesses: guesses.with(index, guess) })}
          />
        </div>
        <section className="card options" data-panel="Image">
          <NumberField label="Image rows" value={imageRows} onChange={(rows) => update({ imageRows: rows })} />
          <label>
            Date
            <input type="date" value={date} onChange={(event) => update({ date: event.target.value })} />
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
        <ShareImage content={content} fileName={`${gameName}-${date}`.toLowerCase()} />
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
