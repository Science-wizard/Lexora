import { useMemo, useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, Lightbulb, ArrowRight, RotateCcw, Volume2 } from 'lucide-react'
import type { Exercise, Lesson } from '../types'
import { useStore } from '../store'
import { LESSONS } from '../data/lessons'

export const fadeUp = { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: .55, ease: [0.22, 1, 0.36, 1] as const } }

export function Ornament({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden>
      <span className="gold-rule flex-1" /><span className="text-gold text-sm">❦</span><span className="gold-rule flex-1" />
    </div>
  )
}

export function PageHead({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <motion.header {...fadeUp} className="mb-8">
      <p className="font-literary italic text-gold text-lg tracking-wide">{eyebrow}</p>
      <h1 className="font-display text-4xl md:text-5xl font-semibold mt-1 leading-tight">{title}</h1>
      {sub && <p className="font-reading text-soft mt-3 max-w-2xl leading-relaxed">{sub}</p>}
      <Ornament className="mt-6 max-w-md" />
    </motion.header>
  )
}

export function Badge({ children, tone = 'gold' }: { children: ReactNode; tone?: 'gold' | 'soft' }) {
  return <span className={`inline-flex items-center gap-1 text-[11px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full border ${tone === 'gold' ? 'border-liner text-gold' : 'border-line text-soft'}`}>{children}</span>
}

export function ProgressBar({ value, label }: { value: number; label?: string }) {
  return (
    <div>
      {label && <div className="flex justify-between text-xs text-soft mb-1.5"><span>{label}</span><span className="text-gold font-semibold">{Math.round(value)}%</span></div>}
      <div className="h-2 rounded-full bg-base2 border border-line overflow-hidden" role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
        <motion.div className="h-full bg-gradient-to-r from-bronze to-gold" initial={{ width: 0 }} animate={{ width: `${Math.min(100, Math.max(0, value))}%` }} transition={{ duration: .9, ease: 'easeOut' }} />
      </div>
    </div>
  )
}

export function speak(text: string, rate = 0.92) {
  try {
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = rate
    const v = window.speechSynthesis.getVoices().find(v => v.lang.startsWith('en-GB')) || window.speechSynthesis.getVoices().find(v => v.lang.startsWith('en'))
    if (v) u.voice = v
    window.speechSynthesis.speak(u)
  } catch { /* speech unsupported */ }
}

function check(ex: Exercise, val: string): boolean {
  const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ')
  if (norm(val) === norm(ex.answer)) return true
  if (ex.accepted?.some(a => norm(a) === norm(val))) return true
  return false
}

export function ExerciseCard({ ex, onResult, compact = false }: { ex: Exercise; onResult?: (ok: boolean) => void; compact?: boolean }) {
  const logQuiz = useStore(s => s.logQuiz); const bump = useStore(s => s.bump)
  const [val, setVal] = useState('')
  const [done, setDone] = useState<null | boolean>(null)
  const [tokens, setTokens] = useState<string[]>([])
  const shuffled = useMemo(() => {
    if (ex.kind !== 'order' || !ex.tokens) return [] as string[]
    const pool = [...ex.tokens]
    // deterministic shuffle seeded by id length
    let seed = ex.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
    for (let i = pool.length - 1; i > 0; i--) { seed = (seed * 31 + 7) % 997; const j = seed % (i + 1); [pool[i], pool[j]] = [pool[j], pool[i]] }
    return pool
  }, [ex])

  const submit = (v: string) => {
    if (done !== null) return
    const ok = check(ex, v); setDone(ok); logQuiz(ex.tag, ok); if (ok) bump(1); onResult?.(ok)
  }
  const reset = () => { setDone(null); setVal(''); setTokens([]) }

  return (
    <div className={`rounded-xl border ${done === true ? 'border-good/60 bg-good/5' : done === false ? 'border-bad/50 bg-bad/5' : 'border-line bg-card'} ${compact ? 'p-4' : 'p-5'}`}>
      <p className="font-reading text-[17px] leading-relaxed">{ex.prompt}</p>
      {ex.kind === 'mcq' && ex.options && (
        <div className="mt-4 space-y-2">
          {ex.options.map(o => {
            const isAns = done !== null && o === ex.answer; const isWrongPick = done === false && val === o
            return (
              <button key={o} disabled={done !== null} onClick={() => { setVal(o); submit(o) }}
                className={`w-full text-left rounded-lg border px-4 py-2.5 text-sm transition ${isAns ? 'border-good text-good bg-good/10 font-semibold' : isWrongPick ? 'border-bad text-bad bg-bad/10' : 'border-line bg-base2 hover:border-liner hover:text-gold'}`}>
                <span className="flex items-center justify-between gap-2"><span>{o}</span>{isAns && <Check size={15} />}{isWrongPick && <X size={15} />}</span>
              </button>
            )
          })}
        </div>
      )}
      {ex.kind === 'fill' && (
        <form className="mt-4 flex gap-2" onSubmit={e => { e.preventDefault(); submit(val) }}>
          <input value={val} onChange={e => setVal(e.target.value)} disabled={done !== null} placeholder="Type your answer…"
            className="flex-1 rounded-lg border border-line bg-base2 px-4 py-2.5 text-sm placeholder:text-faint focus:border-liner" aria-label="Your answer" />
          <button disabled={done !== null || !val.trim()} className="rounded-lg bg-gold text-black font-semibold px-4 text-sm disabled:opacity-40 hover:opacity-90">Check</button>
        </form>
      )}
      {ex.kind === 'order' && (
        <div className="mt-4">
          <div className="flex flex-wrap gap-2 min-h-[42px] rounded-lg border border-dashed border-line bg-base2 p-2">
            {tokens.length === 0 && <span className="text-xs text-faint px-2 py-1">Tap the words in order…</span>}
            {tokens.map((t, i) => (
              <button key={i} onClick={() => { setDone(null); setTokens(tokens.filter((_, j) => j !== i)) }} className="rounded-md bg-gold/15 border border-liner text-gold px-3 py-1.5 text-sm font-medium">{t}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {shuffled.map((t, i) => {
              const inTokens = tokens.filter(x => x === t).length; const beforeSame = shuffled.slice(0, i).filter(x => x === t).length
              const disabled = inTokens > beforeSame
              return <button key={i} disabled={disabled || done !== null} onClick={() => setTokens([...tokens, t])} className="rounded-md border border-line bg-card px-3 py-1.5 text-sm disabled:opacity-30 hover:border-liner hover:text-gold transition">{t}</button>
            })}
          </div>
          <div className="flex gap-2 mt-4">
            <button disabled={!tokens.length || done !== null} onClick={() => submit(tokens.join(' '))} className="rounded-lg bg-gold text-black font-semibold px-4 py-2 text-sm disabled:opacity-40 hover:opacity-90">Check sentence</button>
            <button onClick={() => setTokens([])} className="rounded-lg border border-line px-3 py-2 text-sm text-soft hover:text-gold"><RotateCcw size={14} /></button>
          </div>
          {done !== null && tokens.join(' ') && !check(ex, tokens.join(' ')) && <p className="mt-2 text-sm text-bad">You built: “{tokens.join(' ')}”</p>}
        </div>
      )}
      <AnimatePresence>
        {done !== null && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
            <div className={`mt-4 rounded-lg border-l-4 ${done ? 'border-good bg-good/10' : 'border-bad bg-bad/10'} border border-line px-4 py-3`}>
              <p className={`font-semibold text-sm flex items-center gap-2 ${done ? 'text-good' : 'text-bad'}`}>{done ? <><Check size={16} /> Correct — well done.</> : <><X size={16} /> Not quite. The answer is: <span className="text-ink">“{ex.answer}”</span></>}</p>
              <p className="font-reading text-sm text-soft mt-1.5 leading-relaxed flex gap-2"><Lightbulb size={16} className="shrink-0 mt-0.5 text-gold" /><span>{ex.explanation}</span></p>
              <button onClick={reset} className="mt-2 text-xs text-gold underline underline-offset-4 hover:opacity-80">Try again</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function LessonPlayer({ lesson, onComplete, completeLabel = 'Mark lesson complete' }: { lesson: Lesson; onComplete?: () => void; completeLabel?: string }) {
  const completeLesson = useStore(s => s.completeLesson)
  const completed = useStore(s => s.completedLessons.includes(lesson.id))
  const [tab, setTab] = useState<'learn' | 'practice'>('learn')
  return (
    <div>
      <div className="flex gap-2 mb-6" role="tablist" aria-label="Lesson sections">
        {(['learn', 'practice'] as const).map(t => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${tab === t ? 'bg-gold text-black border-gold' : 'border-line text-soft hover:text-gold hover:border-liner'}`}>{t === 'learn' ? '❦ Learn the concept' : '✎ Guided practice'}</button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {tab === 'learn' ? (
          <motion.div key="learn" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .3 }}>
            <div className="grid md:grid-cols-[1fr_320px] gap-6">
              <div className="space-y-5">
                <section className="rounded-2xl border border-line bg-card p-6 card-shadow">
                  <h3 className="font-display text-xl text-gold mb-2">The Concept</h3>
                  <p className="font-reading leading-relaxed text-[17px]">{lesson.concept}</p>
                  <h3 className="font-display text-xl text-gold mt-6 mb-2">Why It Exists</h3>
                  <p className="font-reading leading-relaxed text-soft">{lesson.purpose}</p>
                  {lesson.structure && <><h3 className="font-display text-xl text-gold mt-6 mb-2">The Structure</h3><pre className="font-reading whitespace-pre-wrap rounded-lg bg-base2 border border-line p-4 leading-relaxed">{lesson.structure}</pre></>}
                </section>
                <PracticeList lessonId={lesson.id} onComplete={onComplete} />
              </div>
              <aside className="space-y-5">
                <section className="rounded-2xl border border-line bg-card p-5">
                  <h3 className="font-display text-lg text-gold mb-3">Examples <span className="text-xs text-faint font-body">(tap 🔊 to hear)</span></h3>
                  <ul className="space-y-3">
                    {lesson.examples.map((e, i) => (
                      <li key={i} className="flex gap-2 items-start rounded-lg bg-base2 border border-line p-3">
                        <button onClick={() => speak(e)} aria-label={`Listen: ${e}`} className="mt-0.5 text-gold hover:scale-110 transition shrink-0"><Volume2 size={16} /></button>
                        <span className="font-reading text-[15px] leading-relaxed">“{e}”</span>
                      </li>
                    ))}
                  </ul>
                </section>
                <section className="rounded-2xl border border-bad/30 bg-card p-5">
                  <h3 className="font-display text-lg text-bad mb-3">Common Mistakes</h3>
                  <div className="space-y-3">
                    {lesson.mistakes.map((m, i) => (
                      <div key={i} className="rounded-lg bg-base2 border border-line p-3 text-sm">
                        <p className="text-bad line-through decoration-bad/60">{m.wrong}</p>
                        <p className="text-good font-reading mt-1">{m.right}</p>
                        <p className="text-soft font-reading mt-1 leading-relaxed">{m.why}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </aside>
            </div>
          </motion.div>
        ) : (
          <motion.div key="practice" initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .3 }} className="max-w-2xl space-y-4">
            <p className="font-reading text-soft">Answer each question. Every answer is explained — wrong answers teach too. Aim for unaided correctness.</p>
            {lesson.exercises.map(ex => <ExerciseCard key={ex.id} ex={ex} />)}
            <button onClick={() => { completeLesson(lesson.id); onComplete?.() }} className="inline-flex items-center gap-2 rounded-full bg-gold text-black font-semibold px-6 py-3 hover:opacity-90 transition">
              {completed ? '✓ Completed — revisit anytime' : <>{completeLabel} <ArrowRight size={16} /></>}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function PracticeList({ lessonId, onComplete }: { lessonId: string; onComplete?: () => void }) {
  const completeLesson = useStore(s => s.completeLesson)
  const completed = useStore(s => s.completedLessons.includes(lessonId))
  return (
    <section className="rounded-2xl border border-line bg-card p-6">
      <h3 className="font-display text-xl text-gold mb-1">Try It Now — Quick Check</h3>
      <p className="text-sm text-soft font-reading mb-4">One question from the practice set. Full practice is in the Practice tab above.</p>
      <QuickCheck id={lessonId} />
      <button onClick={() => { completeLesson(lessonId); onComplete?.() }} className="mt-5 inline-flex items-center gap-2 rounded-full border border-liner text-gold font-semibold px-5 py-2.5 hover:bg-gold hover:text-black transition text-sm">
        {completed ? '✓ Lesson completed' : <>I have understood — mark complete <ArrowRight size={15} /></>}
      </button>
    </section>
  )
}

function QuickCheck({ id }: { id: string }) {
  const lesson = LESSONS[id]
  if (!lesson) return null
  return <ExerciseCard ex={lesson.exercises[0]} compact />
}
