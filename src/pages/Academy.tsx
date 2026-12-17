import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ChevronDown, Clock, Lock } from 'lucide-react'
import type { Go } from '../types'
import { LEVELS, LESSONS } from '../data/lessons'
import { useStore } from '../store'
import { PageHead, LessonPlayer, ProgressBar, fadeUp, Badge } from '../components/ui'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

export default function Academy({ go, route }: { go: Go; route: { level?: string; lessonId?: string } }) {
  const completed = useStore(s => s.completedLessons)
  const [levelCode, setLevelCode] = useState(route.level || 'A1')
  const [openLesson, setOpenLesson] = useState<string | null>(route.lessonId || null)
  const level = LEVELS.find(l => l.code === levelCode) || LEVELS[0]
  const startedLesson = route.lessonId ? LESSONS[route.lessonId] : null

  const selectLevel = (code: string) => { setLevelCode(code); setOpenLesson(null); go({ view: 'academy', level: code }) }
  const levelPct = (() => {
    const ids = level.modules.flatMap(m => m.lessonId ? [m.lessonId] : [])
    return ids.length ? (ids.filter(id => completed.includes(id)).length / ids.length) * 100 : 0
  })()

  return (
    <div className="px-5 py-8 max-w-6xl mx-auto">
      <PageHead eyebrow="The Academy · CEFR A1–C2" title="Six Levels, One Instrument" sub="Move through the levels in order, or enter where you stand. Featured lessons are complete — concept, examples, mistakes and assessed practice. The full syllabus of every module is shown for your road ahead." />

      <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="CEFR levels">
        {LEVELS.map(l => {
          const ids = l.modules.flatMap(m => m.lessonId ? [m.lessonId] : [])
          const done = ids.filter(id => completed.includes(id)).length
          return (
            <button key={l.code} role="tab" aria-selected={levelCode === l.code} onClick={() => selectLevel(l.code)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${levelCode === l.code ? 'bg-gold text-black border-gold' : 'border-line text-soft hover:text-gold hover:border-liner'}`}>
              {l.code} <span className="font-normal opacity-80 hidden sm:inline">· {l.name}</span> {done > 0 && <span className="ml-1">· {done}/{ids.length}</span>}
            </button>
          )
        })}
      </div>

      {startedLesson && openLesson === startedLesson.id ? (
        <div>
          <button onClick={() => { setOpenLesson(null); go({ view: 'academy', level: levelCode }) }} className="text-gold text-sm font-semibold mb-4">← Back to {levelCode} · {level.name}</button>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">{startedLesson.title}</h2>
          <p className="text-soft mt-1 mb-6 flex items-center gap-2 text-sm"><Clock size={14} /> {startedLesson.minutes} minutes {completed.includes(startedLesson.id) && <Badge>Completed ✓</Badge>}</p>
          <LessonPlayer lesson={startedLesson} />
        </div>
      ) : (
        <>
          <motion.section {...fadeUp} className="rounded-2xl border border-liner bg-card p-6 md:p-8 card-shadow mb-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <p className="font-literary italic text-gold text-xl">{level.theme}</p>
                <h2 className="font-display text-4xl mt-1"><span className="text-gold">{level.code}</span> — {level.title}</h2>
                <p className="font-reading text-soft mt-2 leading-relaxed">{level.goal}</p>
              </div>
              <div className="w-56"><ProgressBar value={levelPct} label={`Featured lessons at ${level.code}`} /></div>
            </div>
            <div className="grid sm:grid-cols-2 gap-2 mt-5">
              {level.objectives.map(o => <p key={o} className="flex gap-2 text-sm font-reading text-soft"><Check size={15} className="text-gold shrink-0 mt-0.5" />{o}</p>)}
            </div>
          </motion.section>

          <div className="space-y-4">
            {level.modules.map((m, mi) => {
              const lesson = m.lessonId ? LESSONS[m.lessonId] : null
              const done = lesson ? completed.includes(lesson.id) : false
              const isOpen = lesson ? openLesson === lesson.id : false
              return (
                <div key={m.title} className="rounded-2xl border border-line bg-card overflow-hidden card-shadow">
                  <div className="flex flex-wrap items-center gap-3 p-5">
                    <span className="font-display text-2xl text-gold w-10">{ROMAN[mi]}.</span>
                    <div className="flex-1 min-w-[200px]">
                      <h3 className="font-display text-xl">{m.title.replace(/^[IVX]+\.\s*/, '')}</h3>
                      <p className="text-xs text-faint mt-0.5">{lesson ? `${lesson.minutes} min featured lesson · ${lesson.exercises.length} exercises` : 'Syllabus preview — featured lesson in preparation'}</p>
                    </div>
                    {lesson ? (
                      <button onClick={() => setOpenLesson(isOpen ? null : lesson.id)} aria-expanded={isOpen}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${done ? 'bg-good/15 text-good border border-good/50' : 'bg-gold text-black hover:opacity-90'}`}>
                        {done ? <><Check size={15} /> Completed</> : 'Open lesson'} <ChevronDown size={15} className={`transition ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                    ) : <Badge tone="soft"><Lock size={11} /> Coming in sequence</Badge>}
                  </div>
                  <div className="px-5 pb-4 flex flex-wrap gap-1.5">
                    {m.topics.map(t => <span key={t} className="text-xs rounded-full bg-base2 border border-line px-2.5 py-1 text-soft">{t}</span>)}
                  </div>
                  {lesson && isOpen && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-t border-line p-5 md:p-6 bg-base2/40">
                      <h4 className="font-display text-2xl mb-4">{lesson.title}</h4>
                      <LessonPlayer lesson={lesson} />
                    </motion.div>
                  )}
                </div>
              )
            })}
          </div>
          <p className="font-reading italic text-soft text-center mt-8">“Do not artificially classify yourself. Mastery is earned module by module — the levels will recognise you when you are ready.”</p>
          {startedLesson && <p className="text-center mt-2"><button className="text-gold underline underline-offset-4 text-sm" onClick={() => setOpenLesson(startedLesson.id)}>Open: {startedLesson.title} →</button></p>}
        </>
      )}
    </div>
  )
}
