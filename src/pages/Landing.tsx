import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Feather, Headphones, Mic, ScrollText, GraduationCap, Sparkles, Library } from 'lucide-react'
import type { Go } from '../types'
import { LEVELS } from '../data/lessons'
import { GRAMMAR } from '../data/grammar'
import { VOCABULARY, dailyWord } from '../data/vocabulary'
import { Ornament, fadeUp } from '../components/ui'
import { useStore } from '../store'

const ROOMS = [
  { icon: <BookOpen size={22} />, title: 'Grammar Academy', desc: 'The complete 50-module system — from “what is a sentence?” to inversion and discourse grammar.', view: 'grammar', meta: '50 modules · exercises with explanations' },
  { icon: <Library size={22} />, title: 'Vocabulary Library', desc: 'Rich entries with IPA, collocations and word families — flashcards and spaced repetition included.', view: 'vocabulary', meta: `${VOCABULARY.length} words · flashcards · SRS` },
  { icon: <ScrollText size={22} />, title: 'Reading Room', desc: 'Graded stories to Swift and Woolf, with tap-to-define words and comprehension questions.', view: 'reading', meta: 'A1–C2 · distraction-free' },
  { icon: <Feather size={22} />, title: 'Writing Studio', desc: 'Guided prompts at every level, model answers, and a self-assessment checklist.', view: 'writing', meta: 'Prompts · drafts saved' },
  { icon: <Headphones size={22} />, title: 'Listening Lab', desc: 'Real speech at your pace — use your device’s voice, control speed, read the transcript.', view: 'listening', meta: 'Speed control · transcripts' },
  { icon: <Mic size={22} />, title: 'Speaking Lab', desc: 'Pronunciation drills and conversation ladders from first words to persuasive speeches.', view: 'speaking', meta: 'Model audio · your voice' },
]

const METHOD = [
  ['I', 'Concept before rule', 'Understand why a form exists before memorising its formula.'],
  ['II', 'Context always', 'Vocabulary lives in sentences and situations, never as bare translations.'],
  ['III', 'Active recall', 'You retrieve answers; exercises explain every miss rather than merely marking it.'],
  ['IV', 'Spaced revision', 'Words and grammar return at growing intervals until they are yours.'],
  ['V', 'Four skills together', 'Reading, writing, listening and speaking reinforce one another.'],
  ['VI', 'Express yourself', 'From recognition, to guided production, to independent eloquence.'],
]

export default function Landing({ go }: { go: Go }) {
  const dw = dailyWord(); const completed = useStore(s => s.completedLessons.length)
  return (
    <div className="paper">
      {/* HERO */}
      <section className="relative overflow-hidden px-5 pt-16 pb-14 md:pt-24 md:pb-20 text-center">
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="font-display text-[26vw] leading-none text-gold/[0.045] font-bold select-none">Lx</span>
        </div>
        <motion.div {...fadeUp} className="relative max-w-3xl mx-auto">
          <p className="font-literary italic text-gold text-xl md:text-2xl">Est. MMXXVI · A Literary Institution of English</p>
          <h1 className="font-display font-bold tracking-[0.14em] text-[17vw] sm:text-7xl md:text-8xl leading-none mt-4">LEXORA</h1>
          <p className="font-display italic text-2xl md:text-[34px] mt-3 text-gold">The Art of Language.</p>
          <Ornament className="max-w-sm mx-auto mt-7" />
          <blockquote className="font-reading italic text-lg md:text-xl text-soft mt-7 leading-relaxed">“Every word opens a door. Every sentence builds a world.”</blockquote>
          <p className="font-reading text-soft mt-3 leading-relaxed max-w-xl mx-auto">An immersive journey through the English language, from your very first words to the mastery of expression.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-9">
            <button onClick={() => go({ view: 'academy', level: 'A1', lessonId: 'a1-hello' })} className="inline-flex items-center gap-2 rounded-full bg-gold text-black font-semibold px-7 py-3.5 hover:opacity-90 transition shadow-lg">Begin Your Journey <ArrowRight size={17} /></button>
            <button onClick={() => go({ view: 'academy' })} className="inline-flex items-center gap-2 rounded-full border border-liner text-gold font-semibold px-7 py-3.5 hover:bg-gold/10 transition"><GraduationCap size={17} /> Explore the Academy</button>
          </div>
          {completed > 0 && <p className="mt-4 text-sm text-soft">Welcome back — you have completed {completed} lesson{completed === 1 ? '' : 's'}. <button className="text-gold underline underline-offset-4" onClick={() => go({ view: 'dashboard' })}>Continue →</button></p>}
        </motion.div>
        <motion.figure {...{ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: .7 } }} className="relative max-w-4xl mx-auto mt-14 rounded-2xl border border-liner bg-card/70 backdrop-blur p-6 md:p-8 card-shadow text-left">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-gold">Word of the Day · {dw.level}</p>
              <p className="font-display text-3xl md:text-4xl mt-1">{dw.word} <span className="font-reading text-base text-soft">{dw.ipa}</span></p>
              <p className="font-reading italic text-soft mt-1">{dw.pos} — {dw.meaning}</p>
              <p className="font-reading mt-3 text-[16px]">“{dw.example}”</p>
            </div>
            <span className="font-display text-5xl text-gold/30 select-none">§</span>
          </div>
          <div className="flex flex-wrap gap-2 mt-5">
            <button onClick={() => go({ view: 'vocabulary' })} className="rounded-full bg-gold text-black text-sm font-semibold px-4 py-2 hover:opacity-90">Study today’s word</button>
            <button onClick={() => go({ view: 'reading' })} className="rounded-full border border-liner text-gold text-sm font-semibold px-4 py-2 hover:bg-gold/10">Enter the Reading Room</button>
          </div>
        </motion.figure>
      </section>

      {/* CEFR */}
      <section className="px-5 py-14 max-w-6xl mx-auto">
        <p className="font-literary italic text-gold text-xl text-center">Chapter the First</p>
        <h2 className="font-display text-4xl md:text-5xl text-center font-semibold mt-1">Six Stages of the Journey</h2>
        <p className="text-center text-soft font-reading mt-3 max-w-2xl mx-auto">The Common European Framework, from first words to mastery. Each stage has modules, lessons, exercises and an honest goal.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {LEVELS.map((l, i) => (
            <motion.button key={l.code} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * .06 }} onClick={() => go({ view: 'academy', level: l.code })} className="text-left rounded-2xl border border-line bg-card p-6 hover:border-liner hover:-translate-y-1 transition card-shadow group">
              <div className="flex items-start justify-between">
                <span className="font-display text-5xl font-bold text-gold/90">{l.code}</span>
                <span className="font-literary italic text-faint text-lg">{['I', 'II', 'III', 'IV', 'V', 'VI'][i]}</span>
              </div>
              <h3 className="font-display text-xl mt-3 group-hover:text-gold transition">{l.title}</h3>
              <p className="font-literary italic text-soft">{l.theme}</p>
              <p className="font-reading text-sm text-soft mt-3 leading-relaxed line-clamp-3">{l.goal}</p>
              <p className="text-xs text-gold mt-4 font-semibold tracking-wide">{l.modules.length} modules · Enter →</p>
            </motion.button>
          ))}
        </div>
      </section>

      {/* METHOD */}
      <section className="px-5 py-14 border-y border-line bg-base2/50">
        <div className="max-w-6xl mx-auto">
          <p className="font-literary italic text-gold text-xl text-center">Chapter the Second</p>
          <h2 className="font-display text-4xl md:text-5xl text-center font-semibold mt-1">The Lexora Method</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-line rounded-2xl overflow-hidden border border-line mt-10">
            {METHOD.map(([n, t, d]) => (
              <div key={n} className="bg-card p-6">
                <span className="font-display text-gold text-2xl">{n}.</span>
                <h3 className="font-display text-lg mt-2">{t}</h3>
                <p className="font-reading text-sm text-soft mt-1.5 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROOMS */}
      <section className="px-5 py-14 max-w-6xl mx-auto">
        <p className="font-literary italic text-gold text-xl text-center">Chapter the Third</p>
        <h2 className="font-display text-4xl md:text-5xl text-center font-semibold mt-1">The Rooms of the House</h2>
        <p className="text-center text-soft font-reading mt-3 max-w-2xl mx-auto">Every room works. Every exercise explains itself. Your progress is kept here, in this browser, and grows with you.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {ROOMS.map(r => (
            <button key={r.title} onClick={() => go({ view: r.view })} className="text-left rounded-2xl border border-line bg-card p-6 hover:border-liner hover:-translate-y-1 transition card-shadow group">
              <span className="inline-flex rounded-full border border-liner bg-gold/10 text-gold p-3">{r.icon}</span>
              <h3 className="font-display text-xl mt-4 group-hover:text-gold transition">{r.title}</h3>
              <p className="font-reading text-sm text-soft mt-1.5 leading-relaxed">{r.desc}</p>
              <p className="text-[11px] font-bold tracking-widest uppercase text-faint mt-4 flex items-center gap-1.5"><Sparkles size={12} className="text-gold" />{r.meta}</p>
            </button>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-liner bg-card p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 card-shadow">
          <div>
            <h3 className="font-display text-2xl">Begin with grammar itself — all {GRAMMAR.length} modules.</h3>
            <p className="font-reading text-soft mt-1">Parts of speech, the full tense system, punctuation, and the Error Laboratory where mistakes become teachers.</p>
          </div>
          <button onClick={() => go({ view: 'grammar' })} className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gold text-black font-semibold px-6 py-3 hover:opacity-90">Open the Grammar Academy <ArrowRight size={16} /></button>
        </div>
      </section>

      <footer className="px-5 pb-12 pt-4 text-center">
        <Ornament className="max-w-md mx-auto" />
        <p className="font-display text-xl mt-6 tracking-[0.2em]">LEXORA</p>
        <p className="font-literary italic text-soft mt-1">Begin with a word. End with a world.</p>
        <p className="text-xs text-faint mt-4">British English by default · Progress saved locally in your browser · No account needed</p>
      </footer>
    </div>
  )
}
