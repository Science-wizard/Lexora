import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Award, RefreshCw, Settings, Trash2, Volume2, Check, X } from 'lucide-react'
import type { Go, Theme } from '../types'
import { useStore, streakFrom, weakTags, tagLabel } from '../store'
import { VOCABULARY } from '../data/vocabulary'
import { GRAMMAR } from '../data/grammar'
import { LESSONS, LEVELS } from '../data/lessons'
import { READINGS } from '../data/reading'
import { PageHead, ProgressBar, speak, ExerciseCard } from '../components/ui'

export function ProgressPage({ go }: { go: Go }) {
  const s = useStore()
  const streak = streakFrom(s.activity)
  const weak = weakTags(s.quizLog)
  const totalAnswers = s.quizLog.length; const correct = s.quizLog.filter(q => q.correct).length
  const knownWords = Object.values(s.srs).filter(x => x.stage >= 1).length
  const dayEntries = Object.entries(s.activity).sort().slice(-14)
  const maxDay = Math.max(1, ...dayEntries.map(([, v]) => v))

  return (
    <div className="px-5 py-8 max-w-6xl mx-auto">
      <PageHead eyebrow="Personal Development" title="Your Progress, Plainly Told" sub="No invented levels, no flattery. These numbers come only from work you have actually done in this browser." />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          ['XP earned', s.xp], ['Day streak', streak], ['Lessons', `${s.completedLessons.length} / ${Object.keys(LESSONS).length}`], ['Grammar modules', `${s.completedGrammar.length} / 50`],
          ['Words known (SRS)', knownWords], ['Readings finished', `${s.readingsDone.length} / ${READINGS.length}`], ['Writing tasks', s.writingsDone.length], ['Answer accuracy', totalAnswers ? `${correct}/${totalAnswers} (${Math.round(correct / totalAnswers * 100)}%)` : '—'],
        ].map(([label, v]) => (
          <div key={label as string} className="rounded-2xl border border-line bg-card p-5 card-shadow">
            <p className="font-display text-3xl">{v}</p><p className="text-sm text-soft mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5 items-start">
        <section className="rounded-2xl border border-line bg-card p-6 card-shadow">
          <h2 className="font-display text-xl mb-4">Levels — featured lessons completed</h2>
          <div className="space-y-4">
            {LEVELS.map(l => {
              const ids = l.modules.flatMap(m => m.lessonId ? [m.lessonId] : [])
              const done = ids.filter(id => s.completedLessons.includes(id)).length
              return (
                <button key={l.code} onClick={() => go({ view: 'academy', level: l.code })} className="w-full text-left">
                  <div className="flex justify-between text-sm mb-1"><span><b className="text-gold font-display text-lg">{l.code}</b> <span className="text-soft">{l.name} · {l.title}</span></span><span className="text-faint">{done}/{ids.length}</span></div>
                  <ProgressBar value={ids.length ? done / ids.length * 100 : 0} />
                </button>
              )
            })}
          </div>
          <div className="gold-rule my-5" />
          <h3 className="font-display text-lg mb-3">Grammar by Part</h3>
          {[...new Set(GRAMMAR.map(g => g.part))].map(p => {
            const mods = GRAMMAR.filter(g => g.part === p); const done = mods.filter(g => s.completedGrammar.includes(g.n)).length
            return <div key={p} className="mb-2.5"><div className="flex justify-between text-sm"><span className="font-reading">{p}</span><span className="text-faint">{done}/{mods.length}</span></div><ProgressBar value={done / mods.length * 100} /></div>
          })}
        </section>

        <div className="space-y-5">
          <section className="rounded-2xl border border-line bg-card p-6 card-shadow">
            <h2 className="font-display text-xl mb-3">Recent Activity (activity points by day)</h2>
            {dayEntries.length === 0 ? <p className="font-reading text-soft">Complete a lesson, flashcards or an exercise and your days will appear here.</p> : (
              <div className="flex items-end gap-1.5 h-28">
                {dayEntries.map(([d, v]) => (
                  <div key={d} className="flex-1 flex flex-col items-center gap-1" title={`${d}: ${v} points`}>
                    <span className="text-[9px] text-faint">{v}</span>
                    <motion.div initial={{ height: 3 }} animate={{ height: `${Math.max(5, v / maxDay * 72)}px` }} className="w-full rounded-t bg-gradient-to-t from-bronze to-gold" />
                    <span className="text-[9px] text-faint">{d.slice(8)}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
          <section className="rounded-2xl border border-line bg-card p-6 card-shadow">
            <h2 className="font-display text-xl mb-2">Weak Areas — from your own answers</h2>
            {weak.length === 0 ? <p className="font-reading text-soft">No missed questions logged yet. As you practise, recurring errors will be charted here by topic.</p> : weak.map(w => (
              <div key={w.tag} className="py-2 border-b border-line last:border-0">
                <div className="flex justify-between text-sm"><span className="font-reading">{tagLabel(w.tag)}</span><span className="text-bad font-semibold">{w.wrong}/{w.total} missed</span></div>
                <ProgressBar value={(w.wrong / w.total) * 100} />
              </div>
            ))}
            <button onClick={() => go({ view: 'revision' })} className="mt-4 text-gold font-semibold text-sm hover:underline">Open targeted revision →</button>
          </section>
          <section className="rounded-2xl border border-line bg-card p-6">
            <h2 className="font-display text-xl mb-3 flex items-center gap-2"><Award size={18} className="text-gold" /> Achievements</h2>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                ['First Word', s.completedLessons.length >= 1], ['Grammar Explorer', s.completedGrammar.length >= 5],
                ['Vocabulary Collector', knownWords >= 10], ['Reading Enthusiast', s.readingsDone.length >= 3],
                ['Essay Writer', s.writingsDone.length >= 2], ['Sharp Mind', correct >= 20],
                ['Three-Day Flame', Object.keys(s.activity).length >= 3], ['Master of Expression', s.completedGrammar.length >= 25],
              ].map(([t, got]) => (
                <div key={t as string} className={`rounded-xl border p-3 ${got ? 'border-liner bg-gold/10' : 'border-line opacity-60'}`}>
                  <p className="font-semibold flex items-center gap-1.5">{got ? <Check size={14} className="text-good" /> : <span className="text-faint">○</span>}{t}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export function Revision({ go }: { go: Go }) {
  const s = useStore()
  const weak = weakTags(s.quizLog)
  const due = useMemo(() => VOCABULARY.filter(v => !s.srs[v.word] && Math.random() < 0.35).slice(0, 6), [])
  const overdue = VOCABULARY.filter(v => s.srs[v.word] && s.srs[v.word].next <= Date.now())
  const queue = [...overdue, ...due].slice(0, 8)
  const [grade, setGrade] = useState<Record<string, boolean>>({})

  const drills = useMemo(() => {
    const tags = weak.map(w => w.tag)
    const pool = [...GRAMMAR.flatMap(g => g.exercises), ...Object.values(LESSONS).flatMap(l => l.exercises)]
    const match = pool.filter(e => tags.includes(e.tag))
    return (match.length >= 3 ? match : pool).slice(0, 4)
  }, [weak.length]) // eslint-disable-line

  return (
    <div className="px-5 py-8 max-w-4xl mx-auto">
      <PageHead eyebrow="Personal Development" title="Revision Centre" sub="Spaced repetition, targeted drills, and your weakest topics first. Revision is scheduled by forgetting curves — not by whim." />

      <section className="rounded-2xl border border-line bg-card p-6 card-shadow mb-6">
        <h2 className="font-display text-xl flex items-center gap-2 mb-1"><RefreshCw size={18} className="text-gold" /> Words Due for Review</h2>
        <p className="font-reading text-soft text-sm mb-4">{queue.length ? `${queue.length} word(s) are scheduled. Recall the meaning, then grade yourself honestly.` : 'Nothing overdue. Mark vocabulary “still learning” in the Library and it will return here on schedule.'}</p>
        <div className="space-y-2.5">
          {queue.map(v => {
            const g = grade[v.word]
            return (
              <div key={v.word} className="rounded-xl border border-line bg-base2 p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-lg flex items-center gap-2">{v.word} <button onClick={() => speak(v.word, .85)} aria-label={`Hear ${v.word}`} className="text-gold hover:scale-110"><Volume2 size={15} /></button> <span className="font-reading text-xs text-faint">{v.level}</span></p>
                  {g !== undefined && <p className="font-reading text-sm text-soft mt-1">{v.meaning} — “{v.example}”</p>}
                </div>
                {g === undefined ? (
                  <button onClick={() => setGrade({ ...grade, [v.word]: true })} className="text-sm rounded-full border border-liner text-gold px-4 py-2 font-semibold hover:bg-gold/10">Reveal & recall</button>
                ) : (
                  <span className="flex gap-2">
                    <button onClick={() => { s.setSrs(v.word, false); setGrade({ ...grade, [v.word]: false }) }} className="inline-flex items-center gap-1 text-xs rounded-full border border-bad/60 text-bad px-3 py-1.5 font-semibold"><X size={13} /> Again soon</button>
                    <button onClick={() => { s.setSrs(v.word, true); setGrade({ ...grade, [v.word]: true }) }} className="inline-flex items-center gap-1 text-xs rounded-full bg-gold text-black px-3 py-1.5 font-semibold"><Check size={13} /> Known</button>
                  </span>
                )}
              </div>
            )
          })}
        </div>
        <button onClick={() => go({ view: 'vocabulary' })} className="text-gold text-sm font-semibold underline underline-offset-4 mt-4">Open full Vocabulary Library →</button>
      </section>

      <section>
        <h2 className="font-display text-2xl mb-1">Targeted Grammar Drills</h2>
        <p className="font-reading text-soft mb-4">{weak.length ? <>From your missed topics: {weak.map(w => tagLabel(w.tag)).join(', ')}. These drills attack exactly those.</> : 'Answer exercises across Lexora and this centre will prioritise your recurring errors automatically. Meanwhile, here is mixed practice:'}</p>
        <div className="space-y-4">{drills.map(d => <ExerciseCard key={d.id} ex={d} />)}</div>
      </section>
    </div>
  )
}

export function SettingsPage({ go }: { go: Go }) {
  const s = useStore()
  const [confirm, setConfirm] = useState(false)
  const themes: { id: Theme; name: string; desc: string }[] = [
    { id: 'dark', name: 'Dark Academia', desc: 'Charcoal ink and gold — the default reading room at midnight.' },
    { id: 'light', name: 'Light Reading', desc: 'Parchment-pale pages for bright rooms and long sessions.' },
    { id: 'parchment', name: 'Comfortable Parchment', desc: 'Warm sepia tones modelled on old paper, kindest for extended reading.' },
  ]
  return (
    <div className="px-5 py-8 max-w-3xl mx-auto">
      <PageHead eyebrow="Personal Development" title="Settings" sub="Your preferences live only in this browser. Change the room’s light, your scholar’s name, or begin the journey afresh." />
      <div className="space-y-5">
        <section className="rounded-2xl border border-line bg-card p-6 card-shadow">
          <h2 className="font-display text-xl mb-3 flex items-center gap-2"><Settings size={18} className="text-gold" /> Learner Profile</h2>
          <label className="text-xs font-bold tracking-widest uppercase text-faint" htmlFor="learner-name">Your name, scholar</label>
          <input id="learner-name" value={s.learnerName} onChange={e => s.setName(e.target.value)} className="mt-2 w-full rounded-lg border border-line bg-base2 px-4 py-2.5 font-reading focus:border-liner" placeholder="e.g. Ana" />
          <p className="text-xs text-faint mt-2">Used only to greet you on the Dashboard and sidebar.</p>
        </section>
        <section className="rounded-2xl border border-line bg-card p-6 card-shadow">
          <h2 className="font-display text-xl mb-3">Theme</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {themes.map(t => (
              <button key={t.id} onClick={() => s.setTheme(t.id)} aria-pressed={s.theme === t.id} className={`rounded-xl border p-4 text-left transition ${s.theme === t.id ? 'border-gold bg-gold/10' : 'border-line bg-base2 hover:border-liner'}`}>
                <p className="font-display text-lg">{t.name} {s.theme === t.id && <Check size={15} className="inline text-gold" />}</p>
                <p className="font-reading text-sm text-soft mt-1">{t.desc}</p>
              </button>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-line bg-card p-6">
          <h2 className="font-display text-xl mb-2">Your Record</h2>
          <p className="font-reading text-soft text-sm">{s.xp} XP · {s.completedLessons.length} lessons · {s.completedGrammar.length} grammar modules · {s.quizLog.length} answered questions · streak {streakFrom(s.activity)} days. All stored locally (LocalStorage key <code className="text-gold">lexora-store-v1</code>).</p>
          <div className="flex flex-wrap gap-2 mt-4">
            <button onClick={() => go({ view: 'progress' })} className="rounded-full border border-liner text-gold px-4 py-2 text-sm font-semibold hover:bg-gold/10">View full progress</button>
            {!confirm ? (
              <button onClick={() => setConfirm(true)} className="inline-flex items-center gap-1.5 rounded-full border border-bad/60 text-bad px-4 py-2 text-sm font-semibold hover:bg-bad/10"><Trash2 size={14} /> Reset all progress…</button>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-bad bg-bad/10 px-4 py-2 text-sm">
                Erase everything?
                <button onClick={() => { s.resetAll(); setConfirm(false) }} className="font-bold text-bad underline">Yes, reset</button>
                <button onClick={() => setConfirm(false)} className="text-soft">Keep my work</button>
              </span>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
