import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FlaskConical, Wrench, Check, Shuffle, Trophy, RotateCcw, Volume2 } from 'lucide-react'
import type { Go } from '../types'
import { ERROR_CASES, ASSESSMENT_BANK } from '../data/reading'
import { useStore, weakTags, tagLabel } from '../store'
import { PageHead, ExerciseCard, Badge, ProgressBar, speak } from '../components/ui'

export function ErrorLab({ go }: { go: Go }) {
  const [idx, setIdx] = useState(0); const [revealed, setRevealed] = useState(false); const [solved, setSolved] = useState<string[]>([])
  const c = ERROR_CASES[idx % ERROR_CASES.length]
  const next = () => { setRevealed(false); setIdx(idx + 1) }
  return (
    <div className="px-5 py-8 max-w-4xl mx-auto">
      <PageHead eyebrow="Grammar Academy · Module 50 in Practice" title="The Error Laboratory" sub="Mistakes become teachers here. Read the broken sentence, study each fault — what is wrong, which rule it breaks, and how to prevent it — then try the targeted exercise that follows." />
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <Badge>Case {idx + 1} · {tagLabel(c.tag)}</Badge>
        <span className="text-sm text-soft">Diagnosed & solved: <b className="text-gold">{solved.length}</b> / {ERROR_CASES.length}</span>
      </div>

      <motion.section key={c.id + idx} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-liner bg-card card-shadow overflow-hidden">
        <div className="p-6 md:p-8 paper">
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-bad flex items-center gap-2"><Wrench size={14} /> Incorrect sentence</p>
          <p className="font-reading text-[21px] leading-relaxed mt-2 text-bad">“{c.wrong}”</p>
          <div className="flex flex-wrap gap-2 mt-5">
            <button onClick={() => setRevealed(true)} className="rounded-full bg-gold text-black font-semibold px-5 py-2.5 text-sm hover:opacity-90">Reveal the diagnosis</button>
            <button onClick={() => speak(c.corrected)} className="inline-flex items-center gap-1.5 rounded-full border border-liner text-gold px-4 py-2.5 text-sm font-semibold hover:bg-gold/10"><Volume2 size={15} /> Hear correct version</button>
          </div>
        </div>
        {revealed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-6 md:px-8 pb-8">
            <div className="space-y-3">
              {c.fixes.map((f, i) => (
                <div key={i} className="rounded-xl border border-line bg-base2 p-4 flex gap-3 flex-wrap">
                  <span className="font-display text-gold text-xl shrink-0">{i + 1}.</span>
                  <div className="flex-1 min-w-[220px] text-sm">
                    <p><span className="text-bad line-through">“{f.wrong}”</span> <span className="text-faint">→</span> <span className="text-good font-semibold">“{f.right}”</span></p>
                    <p className="font-reading text-soft mt-1 leading-relaxed">{f.why}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-xl border-l-4 border-good bg-good/10 p-4 mt-4">
              <p className="font-semibold text-good text-sm">The corrected sentence</p>
              <p className="font-reading text-[17px] mt-1">“{c.corrected}”</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-5">
              <button onClick={() => { if (!solved.includes(c.id)) setSolved([...solved, c.id]); next() }} className="inline-flex items-center gap-2 rounded-full bg-gold text-black font-semibold px-5 py-2.5 text-sm hover:opacity-90"><Check size={15} /> I understand — next case</button>
              <button onClick={() => go({ view: 'grammar' })} className="rounded-full border border-liner text-gold px-5 py-2.5 text-sm font-semibold hover:bg-gold/10">Study the module</button>
            </div>
          </motion.div>
        )}
      </motion.section>

      <section className="mt-8">
        <h2 className="font-display text-2xl mb-1 flex items-center gap-2"><FlaskConical size={20} className="text-gold" /> Targeted Drill — {tagLabel(c.tag)}</h2>
        <p className="font-reading text-soft mb-4">Your weak areas, fed back as practice. Answer first, then check the correction above if needed.</p>
        {ASSESSMENT_BANK.filter(a => a.tag === c.tag).slice(0, 2).map(q => <div key={q.id} className="mb-3"><ExerciseCard ex={q} /></div>)}
        {ASSESSMENT_BANK.filter(a => a.tag === c.tag).length === 0 && <p className="font-reading text-soft">Open the <button className="text-gold underline" onClick={() => go({ view: 'assessment' })}>Assessment</button> for {tagLabel(c.tag)} practice.</p>}
      </section>
    </div>
  )
}

export function Assessment() {
  const logQuiz = useStore(s => s.quizLog)
  const [started, setStarted] = useState(false)
  const [seed, setSeed] = useState(0)
  const [results, setResults] = useState<Record<string, boolean>>({})
  const questions = useMemo(() => { void seed; const pool = [...ASSESSMENT_BANK]; for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]] } return pool.slice(0, 8) }, [seed])
  const answered = Object.keys(results).length
  const score = Object.values(results).filter(Boolean).length
  const weak = weakTags(logQuiz).slice(0, 3)

  if (!started) return (
    <div className="px-5 py-8 max-w-3xl mx-auto text-center">
      <PageHead eyebrow="Interactive Assessment" title="Measure Honestly" sub="Eight questions, mixed topics, shuffled each sitting. Every answer is explained. Your misses are recorded to build your personal revision list — no inflated grades here." />
      <button onClick={() => { setStarted(true); setSeed(seed + 1); setResults({}) }} className="inline-flex items-center gap-2 rounded-full bg-gold text-black font-semibold px-7 py-3.5 hover:opacity-90"><Shuffle size={17} /> Begin assessment</button>
      <p className="text-sm text-faint mt-3">90%+ in a sitting signals mastery of that sitting’s topics — not a CEFR certificate.</p>
    </div>
  )
  return (
    <div className="px-5 py-8 max-w-3xl mx-auto">
      <PageHead eyebrow="Assessment in Progress" title={`${answered} of ${questions.length} answered`} sub={answered === questions.length ? 'Sitting complete — see your result below.' : 'Answer each question; explanations appear immediately.'} />
      <ProgressBar value={(answered / questions.length) * 100} label="Progress" />
      <div className="space-y-4 mt-6">
        {questions.map((q, i) => (
          <div key={q.id + seed}>
            <p className="text-[11px] font-bold tracking-widest uppercase text-gold mb-1.5">Question {i + 1} · {tagLabel(q.tag)}</p>
            <ExerciseCard ex={q} onResult={ok => setResults(r => ({ ...r, [q.id]: ok }))} />
          </div>
        ))}
      </div>
      {answered === questions.length && (
        <motion.section initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} className="mt-8 rounded-3xl border border-liner bg-card p-7 text-center card-shadow">
          <Trophy size={32} className="text-gold mx-auto" />
          <h2 className="font-display text-3xl mt-2">Score: {score} / {questions.length} <span className="text-gold">({Math.round((score / questions.length) * 100)}%)</span></h2>
          <p className="font-reading text-soft mt-2">{score >= 7 ? 'Excellent — revision of the missed topics will secure this. ✦' : score >= 5 ? 'A fair sitting. The explanations above are your revision plan.' : 'Every miss has been logged with its reason. Study those explanations, then sit again.'}</p>
          {weak.length > 0 && <p className="mt-3 text-sm">Recurring weak areas: {weak.map(w => <span key={w.tag} className="text-bad font-semibold">{tagLabel(w.tag)} </span>)}</p>}
          <div className="flex flex-wrap justify-center gap-2 mt-5">
            <button onClick={() => { setSeed(seed + 1); setResults({}) }} className="inline-flex items-center gap-2 rounded-full bg-gold text-black font-semibold px-5 py-2.5 hover:opacity-90"><RotateCcw size={15} /> New sitting</button>
            <button onClick={() => setStarted(false)} className="rounded-full border border-liner text-gold font-semibold px-5 py-2.5">Done for now</button>
          </div>
        </motion.section>
      )}
    </div>
  )
}
