import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Volume2, Heart, RotateCcw, Check, X, Shuffle } from 'lucide-react'
import { VOCABULARY, COLLECTIONS, dailyWord } from '../data/vocabulary'
import type { Vocab } from '../types'
import { useStore } from '../store'
import { PageHead, Badge, speak } from '../components/ui'
import { ExerciseCard } from '../components/ui'

export default function VocabularyPage() {
  const srs = useStore(st => st.srs); const favourites = useStore(st => st.favourites); const toggleFav = useStore(st => st.toggleFav); const setSrs = useStore(st => st.setSrs)
  const [q, setQ] = useState(''); const [level, setLevel] = useState('All'); const [coll, setColl] = useState('All'); const [mode, setMode] = useState<'library' | 'flashcards' | 'quiz'>('library')
  const [favOnly, setFavOnly] = useState(false)

  const filtered = useMemo(() => VOCABULARY.filter(v =>
    (level === 'All' || v.level === level) && (coll === 'All' || v.collection === coll) &&
    (!favOnly || favourites.includes(v.word)) &&
    (v.word + ' ' + v.meaning + ' ' + v.pos).toLowerCase().includes(q.toLowerCase())), [q, level, coll, favOnly, favourites])

  const due = VOCABULARY.filter(v => !srs[v.word] || srs[v.word].next <= Date.now())
  const dw = dailyWord()

  return (
    <div className="px-5 py-8 max-w-6xl mx-auto">
      <PageHead eyebrow="The Language Library" title="Vocabulary, Kept Like Treasure" sub="Full entries — pronunciation, meaning, examples, synonyms, antonyms and word families. Learn with flashcards; spaced repetition returns each word just before you would forget it." />

      <div className="rounded-2xl border border-liner bg-card p-5 mb-6 flex flex-wrap items-center justify-between gap-4 card-shadow">
        <div>
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold">Word of the Day · {dw.level} · {dw.collection}</p>
          <p className="font-display text-2xl mt-1">{dw.word} <span className="font-reading text-sm text-soft">{dw.ipa}</span> <button onClick={() => speak(dw.word, .8)} aria-label={`Hear ${dw.word}`} className="text-gold hover:scale-110 inline-block transition"><Volume2 size={17} /></button></p>
          <p className="font-reading text-soft italic text-sm">{dw.meaning} — “{dw.example}”</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setMode('flashcards')} className={`rounded-full px-4 py-2 text-sm font-semibold border transition ${mode === 'flashcards' ? 'bg-gold text-black border-gold' : 'border-liner text-gold hover:bg-gold/10'}`}>Flashcards ({due.length} due)</button>
          <button onClick={() => setMode('quiz')} className={`rounded-full px-4 py-2 text-sm font-semibold border transition ${mode === 'quiz' ? 'bg-gold text-black border-gold' : 'border-liner text-gold hover:bg-gold/10'}`}>Quiz</button>
          <button onClick={() => setMode('library')} className={`rounded-full px-4 py-2 text-sm font-semibold border transition ${mode === 'library' ? 'bg-gold text-black border-gold' : 'border-liner text-gold hover:bg-gold/10'}`}>Library</button>
        </div>
      </div>

      {mode === 'flashcards' && <Flashcards due={due.length ? due : VOCABULARY} />}
      {mode === 'quiz' && <WordQuiz />}
      {mode === 'library' && (
        <>
          <div className="flex flex-wrap gap-2 items-center mb-5">
            <label className="flex items-center gap-2 flex-1 min-w-[200px] rounded-full border border-line bg-card px-4 py-2.5"><Search size={16} className="text-faint" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search words or meanings…" className="bg-transparent flex-1 text-sm placeholder:text-faint" aria-label="Search vocabulary" /></label>
            <select value={level} onChange={e => setLevel(e.target.value)} className="rounded-full border border-line bg-card px-3 py-2.5 text-sm" aria-label="Filter by level">{['All', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(l => <option key={l}>{l}</option>)}</select>
            <select value={coll} onChange={e => setColl(e.target.value)} className="rounded-full border border-line bg-card px-3 py-2.5 text-sm" aria-label="Filter by collection"><option>All</option>{COLLECTIONS.map(c => <option key={c}>{c}</option>)}</select>
            <button onClick={() => setFavOnly(!favOnly)} aria-pressed={favOnly} className={`rounded-full border px-3.5 py-2.5 text-sm font-semibold ${favOnly ? 'bg-gold text-black border-gold' : 'border-line text-soft hover:text-gold'}`}>♥ Favourites ({favourites.length})</button>
          </div>
          <p className="text-sm text-faint mb-4">{filtered.length} entr{filtered.length === 1 ? 'y' : 'ies'} shown · {Object.values(srs).filter(x => x.stage >= 1).length} marked known</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(v => (
              <WordCard key={v.word} v={v} fav={favourites.includes(v.word)} stage={srs[v.word]?.stage ?? 0} onFav={() => toggleFav(v.word)} onKnown={() => setSrs(v.word, true)} />
            ))}
          </div>
          {filtered.length === 0 && <p className="font-reading text-soft text-center py-10">No words match. Clear the filters, or try “resilient”, “wander”, “courage”.</p>}
        </>
      )}
    </div>
  )
}

function WordCard({ v, fav, stage, onFav, onKnown }: { v: Vocab; fav: boolean; stage: number; onFav: () => void; onKnown: (k: boolean) => void }) {
  const setSrs = useStore(s => s.setSrs)
  return (
    <motion.article layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-line bg-card p-5 card-shadow flex flex-col">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-[22px] leading-tight">{v.word}</h3>
          <p className="text-xs text-soft mt-0.5">{v.ipa} · <i className="font-literary text-gold text-[15px]">{v.pos}</i></p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <Badge>{v.level}</Badge>
          <button onClick={onFav} aria-label={fav ? 'Remove favourite' : 'Add favourite'} aria-pressed={fav} className={`transition ${fav ? 'text-gold scale-110' : 'text-faint hover:text-gold'}`}><Heart size={18} fill={fav ? 'currentColor' : 'none'} /></button>
        </div>
      </div>
      <p className="font-reading mt-3 leading-relaxed">{v.meaning}</p>
      <p className="font-reading italic text-soft text-sm mt-1">{v.simple}</p>
      <button onClick={() => speak(v.example)} className="mt-3 text-left rounded-lg bg-base2 border border-line p-3 hover:border-liner transition flex gap-2 items-start">
        <Volume2 size={15} className="text-gold shrink-0 mt-0.5" />
        <span className="font-reading text-sm italic">“{v.example}”</span>
      </button>
      <dl className="text-xs space-y-1.5 mt-3 font-reading text-soft">
        <div><dt className="inline font-bold text-faint">Synonyms: </dt><dd className="inline">{v.synonyms.join(', ')}</dd></div>
        <div><dt className="inline font-bold text-faint">Antonyms: </dt><dd className="inline">{v.antonyms.join(', ')}</dd></div>
        <div><dt className="inline font-bold text-faint">Word family: </dt><dd className="inline">{v.family.join(', ')}</dd></div>
        <div><dt className="inline font-bold text-faint">Collocations: </dt><dd className="inline">{v.collocations.join(' · ')}</dd></div>
      </dl>
      <div className="mt-auto pt-4 flex items-center justify-between">
        <span className="text-[11px] text-faint">{v.collection}{stage > 0 && <> · SRS stage {stage} ✓</>}</span>
        <span className="flex gap-1.5">
          <button onClick={() => setSrs(v.word, false)} className="text-xs rounded-full border border-line px-3 py-1.5 text-soft hover:border-bad hover:text-bad">Again</button>
          <button onClick={() => onKnown(true)} className="text-xs rounded-full bg-gold text-black font-semibold px-3 py-1.5 hover:opacity-90">I know this</button>
        </span>
      </div>
    </motion.article>
  )
}

function Flashcards({ due }: { due: Vocab[] }) {
  const setSrs = useStore(s => s.setSrs); const bump = useStore(s => s.bump)
  const [queue, setQueue] = useState<Vocab[]>(() => shuffle([...due]))
  const [idx, setIdx] = useState(0); const [flipped, setFlipped] = useState(false)
  const [done, setDone] = useState<Vocab[]>([]); const [again, setAgain] = useState<Vocab[]>([])
  const card = queue[idx]

  const grade = (known: boolean) => {
    if (!card) return
    setSrs(card.word, known); bump(1)
    if (known) setDone([...done, card]); else setAgain([...again, card])
    setFlipped(false)
    if (idx + 1 >= queue.length) { setQueue(shuffle(again.concat(known ? [] : [card]))); /* will recompute below */ setIdx(0) }
    else setIdx(idx + 1)
  }
  const finish = () => { setQueue(shuffle([...again])); setIdx(0); setFlipped(false) }

  if (!card || queue.length === 0) return (
    <div className="rounded-2xl border border-liner bg-card p-8 text-center card-shadow">
      <p className="font-display text-2xl">Session complete 🎉</p>
      <p className="font-reading text-soft mt-2">Known: {done.length} · To re-study: {again.length}. Spaced repetition will bring the rest back at the right moment.</p>
      <button onClick={() => { setQueue(shuffle([...again, ...done])); setIdx(0); setDone([]); setAgain([]) }} className="mt-5 rounded-full bg-gold text-black font-semibold px-5 py-2.5 inline-flex items-center gap-2"><RotateCcw size={15} /> New session</button>
    </div>
  )
  return (
    <div className="max-w-xl mx-auto">
      <p className="text-center text-sm text-faint mb-3">Card {idx + 1} of {queue.length} · Known this session {done.length} · Keep for later {again.length}</p>
      <div className="flip-scene h-[340px] cursor-pointer" onClick={() => setFlipped(!flipped)} role="button" tabIndex={0} aria-label="Flashcard — activate to flip" onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped(!flipped) } }}>
        <div className={`flip-inner relative w-full h-full ${flipped ? 'flipped' : ''}`}>
          <div className="flip-face absolute inset-0 rounded-3xl border border-liner bg-card card-shadow flex flex-col items-center justify-center p-8 text-center">
            <Badge>{card.level} · {card.pos}</Badge>
            <p className="font-display text-5xl mt-4">{card.word}</p>
            <p className="font-reading text-soft mt-2">{card.ipa}</p>
            <button onClick={e => { e.stopPropagation(); speak(card.word, .8) }} aria-label="Hear word" className="mt-4 text-gold hover:scale-110 transition"><Volume2 size={22} /></button>
            <p className="text-xs text-faint mt-4">Tap the card to reveal the meaning</p>
          </div>
          <div className="flip-face flip-back absolute inset-0 rounded-3xl border border-liner bg-gold/10 card-shadow flex flex-col items-center justify-center p-8 text-center overflow-y-auto">
            <p className="font-display text-3xl">{card.word}</p>
            <p className="font-reading mt-3 leading-relaxed">{card.meaning}</p>
            <p className="font-reading italic text-soft text-sm mt-2">“{card.example}”</p>
            <p className="text-xs text-soft mt-3">Synonyms: {card.synonyms.join(', ')} · Family: {card.family.join(', ')}</p>
          </div>
        </div>
      </div>
      <div className="flex justify-center gap-3 mt-6">
        <button disabled={!flipped} onClick={() => grade(false)} className="inline-flex items-center gap-2 rounded-full border border-bad/60 text-bad font-semibold px-5 py-2.5 disabled:opacity-40 hover:bg-bad/10"><X size={16} /> Still learning</button>
        <button disabled={!flipped} onClick={() => grade(true)} className="inline-flex items-center gap-2 rounded-full bg-gold text-black font-semibold px-5 py-2.5 disabled:opacity-40 hover:opacity-90"><Check size={16} /> I know this</button>
      </div>
      {idx + 1 >= queue.length && again.length > 0 && <p className="text-center mt-3"><button onClick={finish} className="text-gold underline text-sm">Re-study the {again.length} missed after this round</button></p>}
      <AnimatePresence><motion.p key={card.word} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-xs text-faint mt-3">{flipped ? 'Grade honestly — “again” is not failure, it is scheduling.' : ''}</motion.p></AnimatePresence>
    </div>
  )
}

function shuffle<T>(a: T[]): T[] { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

function WordQuiz() {
  const [seed, setSeed] = useState(0)
  const qs = useMemo(() => {
    void seed
    return shuffle(VOCABULARY).slice(0, 6).map(v => {
      const wrong = shuffle(VOCABULARY.filter(x => x.word !== v.word)).slice(0, 3).map(x => x.meaning)
      const options = shuffle([v.meaning, ...wrong])
      return { id: 'vq-' + v.word + '-' + seed, kind: 'mcq' as const, prompt: `What does “${v.word}” (${v.pos}) mean?`, options, answer: v.meaning, explanation: `“${v.word}” — ${v.meaning}. Example: “${v.example}”`, tag: 'vocabulary' }
    })
  }, [seed])
  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between"><p className="font-reading text-soft">Six words, shuffled meanings. Every answer explains itself.</p><button onClick={() => setSeed(seed + 1)} className="inline-flex items-center gap-1.5 text-sm text-gold font-semibold hover:underline shrink-0 ml-3"><Shuffle size={14} /> New quiz</button></div>
      {qs.map(q => <ExerciseCard key={q.id} ex={q} />)}
    </div>
  )
}
