import { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, Volume2, Square, Check, BookOpen } from 'lucide-react'
import type { Go } from '../types'
import { READINGS } from '../data/reading'
import { useStore } from '../store'
import { PageHead, ExerciseCard, Badge, fadeUp, speak } from '../components/ui'

function Annotated({ text, glossary, onKnown }: { text: string; glossary: Record<string, string>; onKnown: (w: string) => void }) {
  const [selected, setSelected] = useState<string | null>(null)
  const keys = Object.keys(glossary).sort((a, b) => b.length - a.length)
  const render = () => {
    // split at glossary words (case-insensitive, word-ish boundaries)
    const parts: React.ReactNode[] = []
    let rest = text; let k = 0
    while (rest.length) {
      let bestIdx = -1; let bestKey = ''
      for (const key of keys) {
        const i = rest.toLowerCase().indexOf(key.toLowerCase())
        if (i >= 0 && (bestIdx === -1 || i < bestIdx)) { bestIdx = i; bestKey = key }
      }
      if (bestIdx === -1) { parts.push(<span key={k++}>{rest}</span>); break }
      if (bestIdx > 0) parts.push(<span key={k++}>{rest.slice(0, bestIdx)}</span>)
      const word = rest.slice(bestIdx, bestIdx + bestKey.length)
      parts.push(
        <button key={k++} onClick={() => setSelected(word.toLowerCase())} title={`“${word}” — click for definition`}
          className={`underline decoration-gold/70 decoration-dotted underline-offset-4 hover:text-gold rounded px-0.5 ${selected === word.toLowerCase() ? 'text-gold bg-gold/15' : ''}`}>{word}</button>
      )
      rest = rest.slice(bestIdx + bestKey.length)
    }
    return parts
  }
  const defKey = selected ? keys.find(k => k.toLowerCase() === selected) : null
  return (
    <div>
      <p className="font-reading text-[18px] leading-[1.85]">{render()}</p>
      {selected && defKey && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-xl border border-liner bg-gold/10 p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-reading"><b className="font-display text-gold text-lg">{selected}</b> <span className="text-soft">— {glossary[defKey]}</span></p>
          <span className="flex gap-2">
            <button onClick={() => speak(selected, .8)} className="text-gold" aria-label={`Hear ${selected}`}><Volume2 size={17} /></button>
            <button onClick={() => { onKnown(selected); setSelected(null) }} className="text-xs rounded-full border border-liner text-gold px-3 py-1.5 font-semibold hover:bg-gold/10">Mark learned</button>
            <button onClick={() => setSelected(null)} className="text-xs text-soft px-2">Close</button>
          </span>
        </motion.div>
      )}
    </div>
  )
}

export default function Reading({ go, route }: { go: Go; route: { readingId?: string } }) {
  const markReading = useStore(s => s.markReading); const setSrs = useStore(s => s.setSrs); const readingsDone = useStore(s => s.readingsDone)
  const selected = route.readingId ? READINGS.find(r => r.id === route.readingId) : null
  const [answers, setAnswers] = useState<Record<string, boolean>>({})

  if (selected) {
    const all = Object.values(answers).length === selected.questions.length
    const score = Object.values(answers).filter(Boolean).length
    return (
      <div className="px-5 py-8 max-w-3xl mx-auto">
        <button onClick={() => go({ view: 'reading' })} className="text-gold text-sm font-semibold mb-4">← The Reading Room</button>
        <motion.article {...fadeUp} className="rounded-3xl border border-liner bg-card p-6 md:p-10 card-shadow paper">
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-gold">{selected.kind} · {selected.level}</p>
          <h1 className="font-display text-4xl font-semibold mt-2 leading-tight">{selected.title}</h1>
          <p className="font-literary italic text-soft text-lg mt-1">by {selected.author}</p>
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <Badge><Clock size={11} /> {selected.minutes} min</Badge>
            <button onClick={() => speak(selected.paragraphs.join(' '), .92)} className="inline-flex items-center gap-1.5 text-sm text-gold font-semibold hover:underline"><Volume2 size={15} /> Listen to the text</button>
            <button onClick={() => window.speechSynthesis?.cancel()} className="inline-flex items-center gap-1.5 text-sm text-soft hover:text-bad"><Square size={13} /> Stop</button>
          </div>
          <div className="gold-rule my-6" />
          <p className="text-xs text-faint mb-4 font-reading italic">Gold-underlined words have definitions — click one to learn it in context.</p>
          <div className="space-y-7">
            {selected.paragraphs.map((p, i) => <Annotated key={i} text={p} glossary={selected.glossary} onKnown={w => setSrs(w, true)} />)}
          </div>
        </motion.article>

        <section className="mt-8">
          <h2 className="font-display text-2xl mb-1">Comprehension</h2>
          <p className="font-reading text-soft mb-4">Answer from the text. Each answer explains itself — re-read the relevant paragraph if you miss one.</p>
          <div className="space-y-4">
            {selected.questions.map(q => <ExerciseCard key={q.id} ex={q} onResult={ok => setAnswers(a => ({ ...a, [q.id]: ok }))} />)}
          </div>
          {all && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 rounded-2xl border border-liner bg-gold/10 p-5 flex flex-wrap items-center justify-between gap-3">
              <p className="font-reading">You scored <b className="text-gold text-xl">{score}/{selected.questions.length}</b>. {score === selected.questions.length ? 'A flawless reading. ✦' : 'Re-read once — the text will teach you the rest.'}</p>
              <button onClick={() => { markReading(selected.id) }} className="inline-flex items-center gap-2 rounded-full bg-gold text-black font-semibold px-5 py-2.5 hover:opacity-90">{readingsDone.includes(selected.id) ? <><Check size={15} /> Recorded</> : 'Record as read ✓'}</button>
            </motion.div>
          )}
        </section>
      </div>
    )
  }

  return (
    <div className="px-5 py-8 max-w-6xl mx-auto">
      <PageHead eyebrow="The Literary World" title="The Reading Room" sub="Distraction-free reading at six levels — from a first story to literary prose. Click any gold-underlined word for its meaning in context, then answer comprehension questions." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {READINGS.map((r, i) => (
          <motion.button key={r.id} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * .05 }} onClick={() => go({ view: 'reading', readingId: r.id })} className="text-left rounded-2xl border border-line bg-card p-6 card-shadow hover:border-liner hover:-translate-y-1 transition group paper">
            <div className="flex items-center justify-between">
              <span className="font-display text-4xl text-gold/25 select-none">{['I', 'II', 'III', 'IV', 'V', 'VI'][i]}</span>
              {readingsDone.includes(r.id) && <Badge>Read ✓</Badge>}
            </div>
            <p className="text-[11px] font-bold tracking-widest uppercase text-gold mt-2">{r.kind} · {r.level}</p>
            <h3 className="font-display text-[22px] leading-snug mt-1 group-hover:text-gold transition">{r.title}</h3>
            <p className="font-literary italic text-soft">{r.author}</p>
            <p className="font-reading text-sm text-soft mt-2 leading-relaxed line-clamp-3">{r.blurb}</p>
            <p className="flex items-center gap-1.5 text-xs text-faint mt-4"><Clock size={12} /> {r.minutes} min · <BookOpen size={12} /> {r.paragraphs.length} passages · {Object.keys(r.glossary).length} annotated words</p>
          </motion.button>
        ))}
      </div>
      <p className="font-reading italic text-soft text-center mt-8 max-w-xl mx-auto">Public-domain voices are studied with guidance; modern passages are original to Lexora. Tap 🔊 inside any reading to hear it spoken aloud.</p>
    </div>
  )
}
