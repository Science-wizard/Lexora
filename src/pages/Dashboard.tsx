import { motion } from 'framer-motion'
import { Play, Flame, BookOpen, Library, Target, Award, ArrowRight, RefreshCw } from 'lucide-react'
import type { Go } from '../types'
import { useStore, streakFrom, weakTags, tagLabel } from '../store'
import { LESSONS, LEVELS } from '../data/lessons'
import { VOCABULARY, dailyWord } from '../data/vocabulary'
import { GRAMMAR } from '../data/grammar'
import { PageHead, ProgressBar, fadeUp, Badge } from '../components/ui'

const ACHIEVEMENTS = [
  { id: 'first', title: 'First Word', desc: 'Complete your first lesson', check: (s: any) => s.completedLessons.length >= 1 },
  { id: 'explorer', title: 'Grammar Explorer', desc: 'Study 5 grammar modules', check: (s: any) => s.completedGrammar.length >= 5 },
  { id: 'collector', title: 'Vocabulary Collector', desc: 'Mark 10 words as known', check: (s: any) => Object.values(s.srs).filter((x: any) => x.stage >= 1).length >= 10 },
  { id: 'reader', title: 'Reading Enthusiast', desc: 'Finish 3 reading passages', check: (s: any) => s.readingsDone.length >= 3 },
  { id: 'writer', title: 'Essay Writer', desc: 'Complete 2 writing tasks', check: (s: any) => s.writingsDone.length >= 2 },
  { id: 'streak3', title: 'Three-Day Flame', desc: 'Learn on 3 different days', check: (s: any) => Object.keys(s.activity).length >= 3 },
  { id: 'quiz', title: 'Sharp Mind', desc: 'Answer 20 questions correctly', check: (s: any) => s.quizLog.filter((q: any) => q.correct).length >= 20 },
  { id: 'master', title: 'Master of Expression', desc: 'Complete 25 grammar modules', check: (s: any) => s.completedGrammar.length >= 25 },
]

export default function Dashboard({ go }: { go: Go }) {
  const s = useStore()
  const streak = streakFrom(s.activity)
  const weak = weakTags(s.quizLog).slice(0, 3)
  const knownWords = Object.values(s.srs).filter(x => x.stage >= 1).length
  const nextLessonId = Object.keys(LESSONS).find(id => !s.completedLessons.includes(id)) || 'c2-rhetoric'
  const nextLesson = LESSONS[nextLessonId]
  const levelDone = LEVELS.map(l => {
    const ids = l.modules.flatMap(m => m.lessonId ? [m.lessonId] : [])
    const done = ids.filter(id => s.completedLessons.includes(id)).length
    return { code: l.code, pct: ids.length ? (done / ids.length) * 100 : 0, done, total: ids.length }
  })
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i))
    const key = d.toISOString().slice(0, 10)
    return { label: d.toLocaleDateString('en-GB', { weekday: 'short' }), v: s.activity[key] || 0 }
  })
  const maxWeek = Math.max(1, ...week.map(w => w.v))
  const dw = dailyWord()
  const dueCount = Object.values(s.srs).filter(x => x.next <= Date.now()).length

  return (
    <div className="px-5 py-8 max-w-6xl mx-auto">
      <PageHead eyebrow="Welcome to your study" title={<>Your Dashboard, <span className="italic text-gold">{s.learnerName}</span></>} sub="A quiet record of a loud ambition. Everything here is earned by your own work in this browser — nothing is invented." />

      <div className="grid md:grid-cols-[1.5fr_1fr] gap-5 mb-5">
        <motion.section {...fadeUp} className="rounded-2xl border border-liner bg-card p-6 md:p-8 card-shadow relative overflow-hidden">
          <span aria-hidden className="absolute -right-4 -top-6 font-display text-[120px] text-gold/10 select-none">✦</span>
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-gold">Continue Learning</p>
          <h2 className="font-display text-2xl md:text-3xl mt-2">{nextLesson.title}</h2>
          <p className="font-reading text-soft mt-2 line-clamp-2">{nextLesson.concept}</p>
          <div className="flex flex-wrap gap-2 mt-5">
            <button onClick={() => go({ view: 'academy', lessonId: nextLessonId })} className="inline-flex items-center gap-2 rounded-full bg-gold text-black font-semibold px-6 py-3 hover:opacity-90"><Play size={16} /> Continue — {nextLesson.minutes} min</button>
            <button onClick={() => go({ view: 'assessment' })} className="rounded-full border border-liner text-gold font-semibold px-5 py-3 hover:bg-gold/10">Take an assessment</button>
          </div>
          <p className="text-xs text-faint mt-3">{s.completedLessons.length} lesson(s) completed · {s.xp} XP earned</p>
        </motion.section>

        <motion.section {...fadeUp} transition={{ ...fadeUp.transition, delay: .08 }} className="rounded-2xl border border-line bg-card p-6 card-shadow">
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-gold">This Week</p>
          <div className="flex items-end gap-2 h-28 mt-4" role="img" aria-label={`Activity this week: ${week.map(w => `${w.label} ${w.v}`).join(', ')}`}>
            {week.map((w, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <motion.div initial={{ height: 4 }} animate={{ height: `${Math.max(6, (w.v / maxWeek) * 84)}px` }} transition={{ duration: .6, delay: i * .05 }} className={`w-full rounded-t-md ${w.v ? 'bg-gradient-to-t from-bronze to-gold' : 'bg-base2 border border-line'}`} />
                <span className="text-[10px] text-faint">{w.label}</span>
                <span className="text-[10px] text-soft font-bold">{w.v || ''}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-3 text-sm"><Flame size={16} className="text-gold" /><span><b className="text-gold">{streak}</b> day streak — learn a little today to keep it alive.</span></div>
        </motion.section>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {[
          { icon: <BookOpen size={18} />, label: 'Lessons completed', value: s.completedLessons.length, sub: `of ${Object.keys(LESSONS).length} featured lessons` },
          { icon: <Library size={18} />, label: 'Words learned', value: knownWords, sub: `of ${VOCABULARY.length} in the library` },
          { icon: <Target size={18} />, label: 'Grammar mastered', value: s.completedGrammar.length, sub: `of ${GRAMMAR.length} modules` },
          { icon: <Award size={18} />, label: 'XP earned', value: s.xp, sub: `${s.quizLog.filter(q => q.correct).length} correct answers` },
        ].map((c, i) => (
          <motion.div key={c.label} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * .06 }} className="rounded-2xl border border-line bg-card p-5 card-shadow">
            <span className="text-gold">{c.icon}</span>
            <p className="font-display text-4xl mt-2">{c.value}</p>
            <p className="font-semibold text-sm mt-1">{c.label}</p>
            <p className="text-xs text-faint">{c.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <section className="rounded-2xl border border-line bg-card p-6 card-shadow">
          <h2 className="font-display text-xl mb-4">Your Journey Through the Levels</h2>
          <div className="space-y-4">
            {levelDone.map(l => (
              <button key={l.code} onClick={() => go({ view: 'academy', level: l.code })} className="w-full text-left group">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="font-display"><b className="text-gold text-lg">{l.code}</b> <span className="text-soft text-sm group-hover:text-gold">{LEVELS.find(x => x.code === l.code)?.name}</span></span>
                  <span className="text-xs text-faint">{l.done}/{l.total} featured lessons</span>
                </div>
                <ProgressBar value={l.pct} />
              </button>
            ))}
          </div>
          <div className="gold-rule my-5" />
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold">Word of the Day</p>
              <p className="font-display text-xl mt-1">{dw.word} <span className="text-sm text-soft font-reading">{dw.ipa}</span></p>
              <p className="font-reading text-sm text-soft italic">{dw.meaning}</p>
            </div>
            <button onClick={() => go({ view: 'vocabulary' })} className="text-sm text-gold font-semibold inline-flex items-center gap-1 hover:underline">Study <ArrowRight size={14} /></button>
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-card p-6 card-shadow">
          <h2 className="font-display text-xl mb-1">Achievements</h2>
          <p className="text-sm text-soft font-reading mb-4">Earned, never given. Complete work to unlock each one.</p>
          <div className="grid grid-cols-2 gap-2.5">
            {ACHIEVEMENTS.map(a => {
              const got = a.check(s)
              return (
                <div key={a.id} className={`rounded-xl border p-3.5 ${got ? 'border-liner bg-gold/10' : 'border-line bg-base2 opacity-70'}`}>
                  <Award size={18} className={got ? 'text-gold' : 'text-faint'} />
                  <p className="font-semibold text-sm mt-1.5">{a.title}</p>
                  <p className="text-xs text-soft">{a.desc}</p>
                  <p className={`text-[10px] font-bold tracking-widest uppercase mt-1.5 ${got ? 'text-gold' : 'text-faint'}`}>{got ? 'Earned ✓' : 'Locked'}</p>
                </div>
              )
            })}
          </div>
          <div className="gold-rule my-5" />
          <h3 className="font-display text-lg flex items-center gap-2 mb-2"><RefreshCw size={16} className="text-gold" /> Needs Attention</h3>
          {weak.length === 0 ? (
            <p className="font-reading text-sm text-soft">{dueCount > 0 ? `${dueCount} word(s) are due for revision — open the Revision Centre.` : 'Answer some exercises and Lexora will chart the areas that need work here.'}</p>
          ) : weak.map(w => (
            <div key={w.tag} className="flex items-center justify-between py-1.5">
              <span className="font-reading">{tagLabel(w.tag)}</span>
              <span className="text-sm text-bad font-semibold">{w.wrong}/{w.total} missed</span>
            </div>
          ))}
          <div className="flex flex-wrap gap-2 mt-4">
            <Badge>Streak {streak}d</Badge>
            <button onClick={() => go({ view: 'revision' })} className="text-sm text-gold font-semibold hover:underline">Open Revision Centre →</button>
            <button onClick={() => go({ view: 'progress' })} className="text-sm text-gold font-semibold hover:underline">Full progress →</button>
          </div>
        </section>
      </div>
    </div>
  )
}
