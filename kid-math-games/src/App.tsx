import { useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import './App.css'

type DifficultyKey = 'easy' | 'medium'

type DifficultyInfo = {
  label: string
  maxSum: number
}

type AdditionProblem = {
  a: number
  b: number
  answer: number
}

type Pattern = {
  sequence: number[]
  display: Array<number | '___'>
  missingIndex: number
  answer: number
  step: number
}

type SoundEffects = {
  playSuccess: () => void
  playDonkey: () => void
}

type FeedbackTone = 'success' | 'error' | 'neutral' | ''

type Feedback = {
  message: string
  tone: FeedbackTone
}

type View = 'home' | 'addition' | 'patterns'

const difficulties: Record<DifficultyKey, DifficultyInfo> = {
  easy: { label: 'Easy (0-10)', maxSum: 10 },
  medium: { label: 'Medium (0-20)', maxSum: 20 },
}

const randomInRange = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min

const createAdditionProblem = (maxSum: number): AdditionProblem => {
  let a = randomInRange(0, maxSum)
  let b = randomInRange(0, maxSum)

  while (a + b > maxSum) {
    a = randomInRange(0, maxSum)
    b = randomInRange(0, maxSum)
  }

  return { a, b, answer: a + b }
}

const createPattern = (): Pattern => {
  const length = 5
  const step = randomInRange(1, 5)
  const maxStart = Math.max(1, 30 - step * (length - 1))
  const start = randomInRange(1, maxStart)
  const sequence = Array.from({ length }, (_, i) => start + i * step)
  const missingIndex = randomInRange(1, length - 2)
  const answer = sequence[missingIndex]
  const display = sequence.map((num, idx) => (idx === missingIndex ? '___' : num)) as Array<
    number | '___'
  >

  return { sequence, display, missingIndex, answer, step }
}

function useSoundEffects(): SoundEffects {
  const ctxRef = useRef<AudioContext | null>(null)

  const getCtx = (): AudioContext | null => {
    if (ctxRef.current) {
      if (ctxRef.current.state === 'suspended') {
        ctxRef.current.resume()
      }
      return ctxRef.current
    }
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return null
    const ctx = new AudioContextClass()
    ctxRef.current = ctx
    return ctx
  }

  const playTone = (
    ctx: AudioContext,
    frequency: number,
    start: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainValue = 0.12,
  ) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.value = frequency
    gain.gain.setValueAtTime(0, start)
    gain.gain.linearRampToValueAtTime(gainValue, start + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    osc.connect(gain).connect(ctx.destination)
    osc.start(start)
    osc.stop(start + duration + 0.05)
  }

  const playSuccess = () => {
    const ctx = getCtx()
    if (!ctx) return
    const now = ctx.currentTime
    playTone(ctx, 880, now, 0.18, 'sine', 0.16)
    playTone(ctx, 660, now + 0.05, 0.22, 'triangle', 0.14)
    playTone(ctx, 1047, now + 0.12, 0.18, 'sine', 0.12)
  }

  const playDonkey = () => {
    const ctx = getCtx()
    if (!ctx) return
    const now = ctx.currentTime
    playTone(ctx, 180, now, 0.25, 'sawtooth', 0.2)
    playTone(ctx, 260, now + 0.12, 0.25, 'square', 0.14)
    playTone(ctx, 160, now + 0.35, 0.28, 'sawtooth', 0.2)
    playTone(ctx, 240, now + 0.45, 0.3, 'square', 0.16)
  }

  return { playSuccess, playDonkey }
}

function Landing({ onSelectGame }: { onSelectGame: (view: View) => void }) {
  return (
    <div className="landing">
      <header className="hero">
        <p className="eyebrow">Math adventures for a bright kid</p>
        <h1>Let&apos;s play and learn!</h1>
        <p className="subtitle">
          Two quick games that build confidence with numbers. Tap a tile to begin.
        </p>
      </header>

      <div className="tile-grid">
        <button className="tile tile-addition" onClick={() => onSelectGame('addition')}>
          <div className="tile-body">
            <span className="tile-badge">Game 1</span>
            <h2>Addition Adventure</h2>
            <p>Add numbers within 20, earn streaks, and celebrate wins.</p>
            <div className="tile-emoji" aria-hidden="true">
              🧮
            </div>
            <span className="tile-cta">Start</span>
          </div>
        </button>

        <button className="tile tile-pattern" onClick={() => onSelectGame('patterns')}>
          <div className="tile-body">
            <span className="tile-badge">Game 2</span>
            <h2>Number Patterns</h2>
            <p>Find the missing number in friendly counting patterns.</p>
            <div className="tile-emoji" aria-hidden="true">
              🔢
            </div>
            <span className="tile-cta">Start</span>
          </div>
        </button>
      </div>
    </div>
  )
}

function AdditionAdventure({ onBack, sound }: { onBack: () => void; sound: SoundEffects }) {
  const [difficulty, setDifficulty] = useState<DifficultyKey>('easy')
  const [problem, setProblem] = useState<AdditionProblem>(() =>
    createAdditionProblem(difficulties[difficulty].maxSum),
  )
  const [answer, setAnswer] = useState<string>('')
  const [streak, setStreak] = useState<number>(0)
  const [feedback, setFeedback] = useState<Feedback>({ message: '', tone: '' })

  const resetProblem = (nextDifficulty: DifficultyKey = difficulty) => {
    setProblem(createAdditionProblem(difficulties[nextDifficulty].maxSum))
    setAnswer('')
    setFeedback({ message: '', tone: '' })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const guess = Number.parseInt(answer, 10)

    if (Number.isNaN(guess)) {
      setFeedback({ message: 'Type a number to check your answer.', tone: 'neutral' })
      return
    }

    if (guess === problem.answer) {
      const nextStreak = streak + 1
      setStreak(nextStreak)
      setFeedback({ message: `Yes! ${problem.a} + ${problem.b} = ${problem.answer}.`, tone: 'success' })
      sound.playSuccess()
      resetProblem()
    } else {
      setStreak(0)
      setFeedback({
        message: `Almost! The answer was ${problem.answer}. Try another.`,
        tone: 'error',
      })
      sound.playDonkey()
      resetProblem()
    }
  }

  const handleDifficultyChange = (nextDifficulty: DifficultyKey) => {
    setDifficulty(nextDifficulty)
    resetProblem(nextDifficulty)
    setStreak(0)
  }

  return (
    <div className="game-card">
      <div className="card-header">
        <button className="back-button" onClick={onBack} aria-label="Back to games">
          ← Back
        </button>
        <div>
          <p className="eyebrow">Game 1</p>
          <h2>Addition Adventure</h2>
          <p className="helper">Add numbers within 20 and keep your streak going.</p>
        </div>
      </div>

      <div className="pill-group" role="group" aria-label="Difficulty">
        {Object.entries(difficulties).map(([key, info]) => (
          <button
            key={key}
            className={`pill ${difficulty === key ? 'active' : ''}`}
            onClick={() => handleDifficultyChange(key as DifficultyKey)}
            type="button"
          >
            {info.label}
          </button>
        ))}
      </div>

      <div className="prompt">
        <span className="prompt-text">
          What is {problem.a} + {problem.b} ?
        </span>
        <form className="answer-row" onSubmit={handleSubmit}>
          <input
            type="number"
            inputMode="numeric"
            pattern="[0-9]*"
            value={answer}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setAnswer(e.target.value)}
            aria-label="Your answer"
          />
          <button type="submit" className="primary">
            Check
          </button>
          <button type="button" className="ghost" onClick={() => resetProblem()}>
            New problem
          </button>
        </form>
      </div>

      <div className="status-row">
        <span className="pill soft">Streak: {streak}</span>
        {feedback.message && <span className={`feedback ${feedback.tone}`}>{feedback.message}</span>}
      </div>
    </div>
  )
}

function PatternGame({ onBack, sound }: { onBack: () => void; sound: SoundEffects }) {
  const [pattern, setPattern] = useState<Pattern>(() => createPattern())
  const [guess, setGuess] = useState<string>('')
  const [feedback, setFeedback] = useState<Feedback>({ message: '', tone: '' })
  const [hintShown, setHintShown] = useState<boolean>(false)

  const newPattern = (resetFeedback = true) => {
    setPattern(createPattern())
    setGuess('')
    if (resetFeedback) setFeedback({ message: '', tone: '' })
    setHintShown(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = Number.parseInt(guess, 10)

    if (Number.isNaN(value)) {
      setFeedback({ message: 'Type the missing number to check.', tone: 'neutral' })
      return
    }

    if (value === pattern.answer) {
      setFeedback({ message: 'Great job! You spotted the pattern.', tone: 'success' })
      sound.playSuccess()
      newPattern(false)
    } else {
      setFeedback({
        message: `Good try. The answer was ${pattern.answer}. Let’s try a new one!`,
        tone: 'error',
      })
      sound.playDonkey()
      newPattern(false)
    }
  }

  return (
    <div className="game-card">
      <div className="card-header">
        <button className="back-button" onClick={onBack} aria-label="Back to games">
          ← Back
        </button>
        <div>
          <p className="eyebrow">Game 2</p>
          <h2>Number Patterns</h2>
          <p className="helper">Find the missing number in the sequence.</p>
        </div>
      </div>

      <div className="pattern-row" aria-label="Number pattern">
        {pattern.display.map((item, idx) => (
          <span key={idx} className={`pattern-chip ${item === '___' ? 'missing' : ''}`}>
            {item}
          </span>
        ))}
      </div>

      <form className="answer-row" onSubmit={handleSubmit}>
        <input
          type="number"
          inputMode="numeric"
          pattern="[0-9]*"
          value={guess}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setGuess(e.target.value)}
          aria-label="Missing number"
        />
        <button type="submit" className="primary">
          Check
        </button>
        <button type="button" className="ghost" onClick={() => newPattern()}>
          New pattern
        </button>
      </form>

      <div className="status-row">
        <button className="pill soft" type="button" onClick={() => setHintShown(true)}>
          Show hint
        </button>
        {hintShown && (
          <span className="feedback neutral">Hint: Count by {pattern.step}s to fill the blank.</span>
        )}
        {feedback.message && <span className={`feedback ${feedback.tone}`}>{feedback.message}</span>}
      </div>
    </div>
  )
}

function App() {
  const [view, setView] = useState<View>('home')
  const sound = useSoundEffects()

  return (
    <>
      <div className="bg-decor" aria-hidden="true">
        <span className="bg-shape star one" />
        <span className="bg-shape cloud two" />
        <span className="bg-shape bubble three" />
        <span className="bg-shape star four" />
      </div>
      <div className="app-shell">
        {view === 'home' && <Landing onSelectGame={setView} />}
        {view === 'addition' && <AdditionAdventure onBack={() => setView('home')} sound={sound} />}
        {view === 'patterns' && <PatternGame onBack={() => setView('home')} sound={sound} />}
      </div>
    </>
  )
}

export default App
