import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Feather, Check, Eye, EyeOff, Save, ListChecks } from 'lucide-react'
import { WRITING_PROMPTS } from '../data/reading'
import { useStore } from '../store'
import { PageHead, Badge } from '../components/ui'

const CHECKLIST = [
  'Every sentence has a subject and a finite verb',
  'Verb forms agree with auxiliaries (doesn’t + base verb)',
  'Articles chosen deliberately (a / an / the / zero)',
  'Punctuation: commas for clauses, full stops end thoughts',
  'Capital letters: sentence starts, names, places, “I”',
  'Tense is consistent within each paragraph',
  'Each paragraph has one clear idea (topic sentence)',
  'Connector used: firstly / moreover / however / in conclusion',
]

export default function Writing() {
  const drafts = useStore(s => s.drafts); const saveDraft = useStore(s => s.saveDraft); const markWriting = useStore(s => s.markWriting); const writingsDone = useStore(s => s.writingsDone)
  const [activeId, setActiveId] = useState(WRITING_PROMPTS[0].id)
  const [showModel, setShowModel] = useState(false)
  const [checks, setChecks] = useState<boolean[]>(Array(CHECKLIST.length).fill(false))
  const [savedNote, setSavedNote] = useState('')
  const prompt = WRITING_PROMPTS.find(p => p.id === activeId)!
  const text = drafts[activeId] || ''
  const words = useMemo(() => text.trim() ? text.trim().split(/\s+/).length : 0, [text])
  const sentences = useMemo(() => (text.match(/[.!?]+/g) || []).length, [text])
  const checkedCount = checks.filter(Boolean).length

  const save = (val: string) => { saveDraft(activeId, val); setSavedNote('Draft saved ✓') ; window.setTimeout(() => setSavedNote(''), 1600) }

  return (
    <div className="px-5 py-8 max-w-6xl mx-auto">
      <PageHead eyebrow="The Writing Studio" title="Write, Revise, Speak More Precisely" sub="Prompts climb from a first self-introduction to philosophical prose. Drafts save automatically in this browser. There is no pretend AI marking here — instead, an honest self-assessment checklist and a model answer to study." />

      <div className="flex flex-wrap gap-2 mb-6">
        {WRITING_PROMPTS.map(p => (
          <button key={p.id} onClick={() => { setActiveId(p.id); setShowModel(false) }} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${activeId === p.id ? 'bg-gold text-black border-gold' : 'border-line text-soft hover:text-gold hover:border-liner'}`}>
            {p.level} · {p.title} {writingsDone.includes(p.id) && '✓'}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
        <motion.section key={prompt.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-liner bg-card card-shadow overflow-hidden">
          <div className="p-6 md:p-8 paper">
            <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-gold">Prompt · {prompt.level}</p>
            <h2 className="font-display text-3xl mt-1">{prompt.title}</h2>
            <p className="font-reading text-soft mt-2 leading-relaxed">{prompt.brief}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {prompt.hints.map(h => <span key={h} className="text-xs rounded-full bg-base2 border border-line px-3 py-1.5 font-reading italic text-gold">{h}</span>)}
            </div>
          </div>
          <div className="px-6 md:px-8 pb-6">
            <label htmlFor="writing-area" className="text-xs font-bold tracking-widest uppercase text-faint">Your draft</label>
            <textarea id="writing-area" value={text} onChange={e => save(e.target.value)} rows={12}
              placeholder="Begin writing here… Aim for complete sentences. You can revise as often as you like."
              className="mt-2 w-full rounded-xl border border-line bg-base2 p-4 font-reading text-[17px] leading-relaxed placeholder:text-faint focus:border-liner resize-y" />
            <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
              <p className="text-sm text-soft"><b className="text-gold">{words}</b> words · <b className="text-gold">{sentences}</b> sentences {savedNote && <span className="text-good ml-2">{savedNote}</span>}</p>
              <div className="flex gap-2">
                <button onClick={() => setShowModel(!showModel)} className="inline-flex items-center gap-1.5 rounded-full border border-liner text-gold px-4 py-2 text-sm font-semibold hover:bg-gold/10">{showModel ? <EyeOff size={15} /> : <Eye size={15} />} {showModel ? 'Hide model' : 'Study model answer'}</button>
                <button disabled={words < 10} onClick={() => markWriting(prompt.id)} className="inline-flex items-center gap-1.5 rounded-full bg-gold text-black px-4 py-2 text-sm font-semibold disabled:opacity-40 hover:opacity-90"><Save size={15} /> {writingsDone.includes(prompt.id) ? 'Completed ✓' : 'Mark complete'}</button>
              </div>
            </div>
            <AnimatePresence>
              {showModel && (
                <motion.blockquote initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="mt-5 rounded-xl border-l-4 border-gold bg-gold/10 p-5">
                    <p className="text-[10px] font-bold tracking-widest uppercase text-gold mb-1.5">Model answer — study its structure, then write your own</p>
                    <p className="font-reading leading-relaxed">“{prompt.model}”</p>
                  </div>
                </motion.blockquote>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        <aside className="space-y-5">
          <section className="rounded-2xl border border-line bg-card p-5 card-shadow">
            <h3 className="font-display text-lg flex items-center gap-2"><ListChecks size={18} className="text-gold" /> Self-Assessment</h3>
            <p className="text-xs text-soft font-reading mt-1">Tick each point only when truly satisfied. {checkedCount}/{CHECKLIST.length} satisfied.</p>
            <div className="h-2 rounded-full bg-base2 border border-line mt-3 overflow-hidden"><div className="h-full bg-gradient-to-r from-bronze to-gold transition-all" style={{ width: `${(checkedCount / CHECKLIST.length) * 100}%` }} /></div>
            <ul className="mt-4 space-y-2.5">
              {CHECKLIST.map((c, i) => (
                <li key={c}>
                  <label className="flex gap-2.5 items-start cursor-pointer text-sm font-reading leading-snug">
                    <button role="checkbox" aria-checked={checks[i]} onClick={() => setChecks(checks.map((v, j) => j === i ? !v : v))}
                      className={`mt-0.5 shrink-0 w-5 h-5 rounded border flex items-center justify-center transition ${checks[i] ? 'bg-gold text-black border-gold' : 'border-liner text-transparent'}`}><Check size={13} /></button>
                    <span className={checks[i] ? 'text-soft line-through decoration-gold/50' : ''}>{c}</span>
                  </label>
                </li>
              ))}
            </ul>
            {checkedCount === CHECKLIST.length && <p className="mt-4 rounded-lg bg-good/10 border border-good/40 text-good text-sm p-3 font-reading">Every point satisfied — this draft meets the Lexora standard. Mark it complete.</p>}
          </section>
          <section className="rounded-2xl border border-line bg-card p-5">
            <h3 className="font-display text-lg flex items-center gap-2"><Feather size={17} className="text-gold" /> Grammar Reminders</h3>
            <ul className="font-reading text-sm text-soft space-y-2 mt-2 leading-relaxed list-none">
              <li>· After <b className="text-ink">doesn’t</b>, use the base verb: <i>doesn’t like</i>.</li>
              <li>· <b className="text-ink">Since</b> + point (since 2019); <b className="text-ink">for</b> + duration (for three years).</li>
              <li>· Uncountables take no “a”: <i>information, advice, research</i>.</li>
              <li>· One idea per paragraph; open with its topic sentence.</li>
              <li>· Read aloud — where you gasp, a comma belongs.</li>
            </ul>
            <div className="mt-4 flex gap-2"><Badge>{words} words drafted</Badge><Badge>{writingsDone.length} completed</Badge></div>
          </section>
        </aside>
      </div>
    </div>
  )
}
