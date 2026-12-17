import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Check, Volume2, ArrowRight, FlaskConical } from 'lucide-react'
import type { Go, GrammarModule } from '../types'
import { GRAMMAR, GRAMMAR_PARTS } from '../data/grammar'
import { useStore } from '../store'
import { PageHead, ExerciseCard, Badge, ProgressBar, fadeUp, speak } from '../components/ui'

function GrammarLesson({ g, go }: { g: GrammarModule; go: Go }) {
  const completeGrammar = useStore(s => s.completeGrammar)
  const done = useStore(s => s.completedGrammar.includes(g.n))
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35 }}>
      <button onClick={() => go({ view: 'grammar' })} className="text-gold text-sm font-semibold mb-4">← All 50 modules</button>
      <p className="font-literary italic text-gold text-xl">{g.part} · Level {g.level}</p>
      <h2 className="font-display text-3xl md:text-4xl font-semibold mt-1">Module {g.n}: {g.title}</h2>
      <div className="flex flex-wrap gap-1.5 mt-3">{g.topics.map(t => <span key={t} className="text-xs rounded-full bg-base2 border border-line px-2.5 py-1 text-soft">{t}</span>)}</div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-6 mt-6">
        <div className="space-y-5">
          <section className="rounded-2xl border border-line bg-card p-6 card-shadow">
            <h3 className="font-display text-xl text-gold">The Concept</h3>
            <p className="font-reading leading-relaxed text-[17px] mt-2 dropcap">{g.concept}</p>
            <h3 className="font-display text-xl text-gold mt-6">The Rule</h3>
            <p className="rounded-lg bg-base2 border border-liner p-4 font-reading leading-relaxed mt-2">{g.rule}</p>
            <h3 className="font-display text-xl text-gold mt-6">Why It Matters</h3>
            <p className="font-reading text-soft leading-relaxed mt-2">{g.purpose}</p>
          </section>
          <section className="rounded-2xl border border-line bg-card p-6">
            <h3 className="font-display text-xl text-gold mb-3">Correct Models <span className="text-xs font-body text-faint">(tap 🔊 to hear)</span></h3>
            <ul className="space-y-2.5">
              {g.mistakes.map((m, i) => (
                <li key={i}><button onClick={() => speak(m.right)} className="w-full flex gap-2.5 items-start text-left rounded-lg bg-base2 border border-line p-3 hover:border-liner transition">
                  <Volume2 size={16} className="text-gold shrink-0 mt-0.5" /><span className="font-reading text-[15px]">“{m.right}”</span>
                </button></li>
              ))}
            </ul>
          </section>
          <button onClick={() => { completeGrammar(g.n) }} className="inline-flex items-center gap-2 rounded-full bg-gold text-black font-semibold px-6 py-3 hover:opacity-90">
            {done ? <><Check size={16} /> Module completed</> : <>Mark module complete <ArrowRight size={16} /></>}
          </button>
        </div>
        <aside className="space-y-5">
          <section className="rounded-2xl border border-bad/30 bg-card p-5">
            <h3 className="font-display text-lg text-bad mb-3">Error Diagnosis</h3>
            <div className="space-y-3">
              {g.mistakes.map((m, i) => (
                <div key={i} className="text-sm">
                  <p className="text-bad line-through decoration-bad/60 font-reading">✗ {m.wrong}</p>
                  <p className="text-good font-reading mt-0.5">✓ {m.right}</p>
                  <p className="text-soft font-reading mt-0.5 leading-relaxed">{m.why}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-2xl border border-line bg-card p-5">
            <h3 className="font-display text-lg text-gold mb-3">Guided Practice</h3>
            <div className="space-y-3">{g.exercises.map(ex => <ExerciseCard key={ex.id} ex={ex} compact />)}</div>
          </section>
        </aside>
      </div>
    </motion.div>
  )
}

export default function Grammar({ go, route }: { go: Go; route: { grammarId?: number } }) {
  const completed = useStore(s => s.completedGrammar)
  const [q, setQ] = useState('')
  const [part, setPart] = useState('All')
  const [openPart, setOpenPart] = useState<string | null>(GRAMMAR_PARTS[0])
  const selected = route.grammarId ? GRAMMAR.find(g => g.n === route.grammarId) : null

  const filtered = useMemo(() => GRAMMAR.filter(g =>
    (part === 'All' || g.part === part) &&
    (g.title + ' ' + g.topics.join(' ')).toLowerCase().includes(q.toLowerCase())), [q, part])

  if (selected) return <div className="px-5 py-8 max-w-6xl mx-auto"><GrammarLesson g={selected} go={go} /></div>

  return (
    <div className="px-5 py-8 max-w-6xl mx-auto">
      <PageHead eyebrow="The Grammar Academy · Parts I–X" title="The Complete Architecture of English" sub="Fifty modules, progressively arranged from first principles to advanced precision. Each module teaches the concept before the rule, diagnoses common errors, and assesses you with explained practice." />
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <label className="flex items-center gap-2 flex-1 min-w-[220px] rounded-full border border-line bg-card px-4 py-2.5">
          <Search size={16} className="text-faint" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search modules — try “articles”, “passive”, “comma”…" className="bg-transparent flex-1 text-sm placeholder:text-faint" aria-label="Search grammar modules" />
        </label>
        <Badge>{completed.length} / 50 complete</Badge>
        <button onClick={() => go({ view: 'errorlab' })} className="inline-flex items-center gap-1.5 text-sm text-gold font-semibold hover:underline"><FlaskConical size={15} /> Error Laboratory →</button>
      </div>
      <div className="max-w-sm mb-6"><ProgressBar value={(completed.length / 50) * 100} label="Grammar Academy progress" /></div>

      <div className="flex flex-wrap gap-2 mb-6">
        {['All', ...GRAMMAR_PARTS].map(p => (
          <button key={p} onClick={() => setPart(p)} className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${part === p ? 'bg-gold text-black border-gold' : 'border-line text-soft hover:text-gold hover:border-liner'}`}>{p}</button>
        ))}
      </div>

      {part !== 'All' || q ? (
        <div className="grid sm:grid-cols-2 gap-3">
          {filtered.map(g => <ModuleRow key={g.n} g={g} done={completed.includes(g.n)} onOpen={() => go({ view: 'grammar', grammarId: g.n })} />)}
          {filtered.length === 0 && <p className="font-reading text-soft">No module matches “{q}”. Try a topic like “tense” or “pronoun”.</p>}
        </div>
      ) : GRAMMAR_PARTS.map(p => {
        const mods = GRAMMAR.filter(g => g.part === p)
        const doneCount = mods.filter(g => completed.includes(g.n)).length
        const open = openPart === p
        return (
          <section key={p} className="rounded-2xl border border-line bg-card mb-4 overflow-hidden card-shadow">
            <button onClick={() => setOpenPart(open ? null : p)} aria-expanded={open} className="w-full flex items-center gap-3 p-5 text-left hover:bg-card2/60 transition">
              <span className="font-display text-2xl text-gold">{p.split(' · ')[0]}</span>
              <span className="flex-1"><span className="font-display text-xl block">{p.split(' · ')[1]}</span><span className="text-xs text-faint">{doneCount}/{mods.length} complete · Level {mods[0].level}–{mods[mods.length - 1].level}</span></span>
              <span className={`text-gold transition ${open ? 'rotate-180' : ''}`}>⌄</span>
            </button>
            {open && <div className="px-3 pb-3 grid sm:grid-cols-2 gap-2">{mods.map(g => <ModuleRow key={g.n} g={g} done={completed.includes(g.n)} onOpen={() => go({ view: 'grammar', grammarId: g.n })} />)}</div>}
          </section>
        )
      })}
      <motion.p {...fadeUp} className="font-reading italic text-soft text-center mt-6">British English is the reference standard here; American variants are noted where they differ — variation is not error.</motion.p>
    </div>
  )
}

function ModuleRow({ g, done, onOpen }: { g: GrammarModule; done: boolean; onOpen: () => void }) {
  return (
    <button onClick={onOpen} className={`text-left rounded-xl border p-4 transition hover:-translate-y-0.5 ${done ? 'border-good/50 bg-good/5' : 'border-line bg-base2 hover:border-liner'}`}>
      <span className="flex items-center justify-between">
        <span className="text-[11px] font-bold tracking-widest uppercase text-gold">Module {g.n} · {g.level}</span>
        {done && <span className="text-good inline-flex items-center gap-1 text-xs font-bold"><Check size={13} /> Done</span>}
      </span>
      <span className="font-display text-lg block mt-1">{g.title}</span>
      <span className="font-reading text-xs text-soft line-clamp-2 block mt-1">{g.topics.join(' · ')}</span>
    </button>
  )
}
