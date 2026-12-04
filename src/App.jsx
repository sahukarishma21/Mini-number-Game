import { useEffect, useRef, useState } from 'react'

const MAX_ATTEMPTS = 7
const makeNumber = () => Math.floor(Math.random() * 100) + 1

export default function App() {
  const [target, setTarget] = useState(makeNumber)
  const [guess, setGuess] = useState('')
  const [attempts, setAttempts] = useState([])
  const [message, setMessage] = useState('I picked a number. Take a guess!')
  const [status, setStatus] = useState('playing')
  const inputRef = useRef(null)

  const remaining = MAX_ATTEMPTS - attempts.length
  const finished = status !== 'playing'

  useEffect(() => {
    if (!finished) inputRef.current?.focus()
  }, [finished, attempts.length])

  function submitGuess(event) {
    event.preventDefault()
    const number = Number(guess)
    if (!guess || !Number.isInteger(number) || number < 1 || number > 100 || finished) return

    const nextAttempts = [...attempts, number]
    setAttempts(nextAttempts)
    setGuess('')

    if (number === target) {
      setMessage('That’s right! You found the number 🎉')
      setStatus('won')
    } else if (nextAttempts.length >= MAX_ATTEMPTS) {
      setMessage(`Out of tries! The number was ${target}.`)
      setStatus('lost')
    } else {
      setMessage(number < target ? 'Try a higher number ↑' : 'Try a lower number ↓')
    }
  }

  function startNewGame() {
    setTarget(makeNumber())
    setGuess('')
    setAttempts([])
    setMessage('I picked a number. Take a guess!')
    setStatus('playing')
  }

  return (
    <main className="game-shell">
      <div className="game-card">
        <div className="game-mark" aria-hidden="true">?</div>
        <p className="eyebrow">MINI GAME</p>
        <h1>Number Guess</h1>
        <p className="intro">I’m thinking of a number between 1 and 100.<br />Can you find it?</p>

        <div className="tries-panel" aria-live="polite">
          <div>
            <span className="tries-label">TRIES LEFT</span>
            <strong className="tries-count">{remaining}<span> / {MAX_ATTEMPTS}</span></strong>
          </div>
          <div className="tries-dots" aria-label={`${remaining} of ${MAX_ATTEMPTS} attempts remaining`}>
            {Array.from({ length: MAX_ATTEMPTS }, (_, i) => (
              <span key={i} className={i < remaining ? 'dot dot-active' : 'dot'} />
            ))}
          </div>
        </div>

        <form onSubmit={submitGuess}>
          <label htmlFor="guess-input">YOUR GUESS</label>
          <div className="input-row">
            <input
              ref={inputRef}
              id="guess-input"
              type="number"
              min="1"
              max="100"
              step="1"
              inputMode="numeric"
              placeholder="?"
              value={guess}
              onChange={(event) => setGuess(event.target.value)}
              disabled={finished}
              required
            />
            <button className="guess-button" type="submit" disabled={finished || !guess}>Submit <span aria-hidden="true">→</span></button>
          </div>
        </form>

        <div className={`feedback ${status === 'won' ? 'feedback-win' : ''} ${status === 'lost' ? 'feedback-loss' : ''}`} role="status">
          <span className="feedback-icon" aria-hidden="true">{status === 'won' ? '✦' : status === 'lost' ? '!' : '✧'}</span>
          {message}
        </div>

        {attempts.length > 0 && (
          <div className="history">
            <span className="tries-label">PREVIOUS GUESSES</span>
            <div className="guess-chips">
              {attempts.map((value, index) => (
                <span className={`guess-chip ${value === target ? 'chip-correct' : ''}`} key={`${index}-${value}`}>{value}</span>
              ))}
            </div>
          </div>
        )}

        {finished && <button className="new-game-button" onClick={startNewGame}>Play again <span aria-hidden="true">↻</span></button>}
        <p className="keyboard-hint">Enter a whole number from 1 to 100</p>
      </div>
      <p className="footer-note">THINK · GUESS · WIN</p>
    </main>
  )
}
