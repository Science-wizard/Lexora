import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Square, Volume2, Mic, MicOff, Repeat2, Gauge, Captions, CaptionsOff } from 'lucide-react'
import { LISTENING_SCRIPTS, SPEAKING_PROMPTS, PRONUNCIATION } from '../data/reading'
import { useStore } from '../store'
import { PageHead, ExerciseCard, Badge, speak, fadeUp } from '../components/ui'

function useVoicesReady() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const fn = () => setReady(true)
    window.speechSynthesis?.addEventListener?.('voiceschanged', fn); fn()
    return () => window.speechSynthesis?.removeEventListener?.('voiceschanged', fn)
  }, [])
  return ready
}

export function Listening() {
  useVoicesReady()
  const bump = useStore(s => s.bump)
  const [active, setActive] = useState(LISTENING_SCRIPTS[0])
  const [playing, setPlaying] = useState(false)
  const [rate, setRate] = useState(0.95)
  const [showTranscript, setShowTranscript] = useState(false)
  const [repeatIdx, setRepeatIdx] = useState<number | null>(null)

  const play = (text: string) => {
    try {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = rate
      const v = window.speechSynthesis.getVoices().find(v => v.lang.startsWith('en-GB')) || window.speechSynthesis.getVoices().find(v => v.lang.startsWith('en'))
      if (v) u.voice = v
      u.onend = () => setPlaying(false); u.onerror = () => setPlaying(false)
      setPlaying(true); window.speechSynthesis.speak(u); bump(1)
    } catch { setPlaying(false) }
  }
  const stop = () => { window.speechSynthesis?.cancel(); setPlaying(false) }
  useEffect(() => () => window.speechSynthesis?.cancel(), [])
  const sentences = active.script.split(/(?<=[.!?])\s+/)

  return (
    <div className="px-5 py-8 max-w-5xl mx-auto">
      <PageHead eyebrow="Communication · Real Speech" title="The Listening Laboratory" sub="Your device’s own voice reads each script aloud — a real audio player, not a simulation. Change the speed, replay any sentence, reveal the transcript only when listening fails you." />
      <div className="flex flex-wrap gap-2 mb-6">
        {LISTENING_SCRIPTS.map(l => (
          <button key={l.id} onClick={() => { setActive(l); stop(); setShowTranscript(false) }} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${active.id === l.id ? 'bg-gold text-black border-gold' : 'border-line text-soft hover:text-gold hover:border-liner'}`}>{l.level} · {l.title}</button>
        ))}
      </div>

      <motion.section {...fadeUp} className="rounded-3xl border border-liner bg-card card-shadow overflow-hidden">
        <div className="p-6 md:p-8 paper">
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-gold">Now Listening · {active.level}</p>
          <h2 className="font-display text-3xl mt-1">{active.title}</h2>
          <p className="font-reading text-soft mt-1 italic">{active.speedNote}</p>
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button onClick={() => playing ? stop() : play(active.script)} className="inline-flex items-center gap-2 rounded-full bg-gold text-black font-semibold px-6 py-3 hover:opacity-90">
              {playing ? <><Square size={16} /> Stop</> : <><Play size={16} /> Play script</>}
            </button>
            <div className="flex items-center gap-2 rounded-full border border-line bg-base2 px-3 py-2">
              <Gauge size={15} className="text-gold" />
              {[0.7, 0.95, 1.25].map(r => (
                <button key={r} onClick={() => setRate(r)} aria-pressed={rate === r} className={`text-xs font-bold px-2 py-1 rounded-full ${rate === r ? 'bg-gold text-black' : 'text-soft hover:text-gold'}`}>{r}×</button>
              ))}
            </div>
            <button onClick={() => setShowTranscript(!showTranscript)} className="inline-flex items-center gap-1.5 text-sm text-gold font-semibold hover:underline">{showTranscript ? <CaptionsOff size={16} /> : <Captions size={16} />} {showTranscript ? 'Hide' : 'Show'} transcript</button>
          </div>
          {playing && <div className="mt-4 flex gap-1 items-end h-6" aria-hidden>{[0, 1, 2, 3, 4, 5, 6].map(i => <span key={i} className="w-1.5 bg-gold rounded animate-pulse" style={{ height: `${8 + ((i * 7) % 16)}px`, animationDelay: `${i * 120}ms` }} />)}<span className="text-xs text-soft ml-2 font-reading italic">Speaking at {rate}× — use “Replay sentence” below the transcript</span></div>}
        </div>
        {showTranscript && (
          <div className="px-6 md:px-8 pb-8">
            <div className="rounded-xl bg-base2 border border-line p-5 space-y-2.5">
              {sentences.map((s, i) => (
                <p key={i} className={`font-reading leading-relaxed flex gap-2 items-start rounded-lg p-2 transition ${repeatIdx === i ? 'bg-gold/10' : ''}`}>
                  <button onClick={() => { setRepeatIdx(i); play(s) }} aria-label={`Replay sentence ${i + 1}`} className="text-gold hover:scale-110 shrink-0 mt-1"><Repeat2 size={15} /></button>
                  <span>{s}</span>
                </p>
              ))}
            </div>
            <p className="text-xs text-faint mt-2">Tap 🔁 beside any sentence to hear just that sentence again — the heart of ear training.</p>
          </div>
        )}
      </motion.section>

      <section className="mt-8 max-w-2xl">
        <h2 className="font-display text-2xl mb-1">Listening Comprehension</h2>
        <p className="font-reading text-soft mb-4">Listen first without looking. If needed, replay at 0.7×, then check the transcript.</p>
        <div className="space-y-4">{active.questions.map(q => <ExerciseCard key={q.id} ex={q} />)}</div>
      </section>
    </div>
  )
}

interface Recog { new (): any }
function useRecognition() {
  const Ctor = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition as Recog | undefined
  return Ctor
}

export function Speaking() {
  const bump = useStore(s => s.bump)
  const [active, setActive] = useState(SPEAKING_PROMPTS[0])
  const [heard, setHeard] = useState('')
  const [listening, setListening] = useState(false)
  const recRef = useRef<any>(null)
  const Recog = useRecognition()
  const supported = !!Recog

  const startListen = () => {
    if (!Recog) return
    try {
      const r: any = new Recog(); recRef.current = r
      r.lang = 'en-GB'; r.interimResults = true; r.maxAlternatives = 1
      r.onresult = (e: any) => { const t = Array.from(e.results).map((res: any) => res[0].transcript).join(' '); setHeard(t) }
      r.onend = () => setListening(false); r.onerror = () => setListening(false)
      r.start(); setListening(true); setHeard('')
    } catch { setListening(false) }
  }
  const stopListen = () => { recRef.current?.stop?.(); setListening(false) }
  useEffect(() => () => { recRef.current?.abort?.() }, [])

  const similarity = heard.trim() ? (() => {
    const norm = (s: string) => s.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/).filter(Boolean)
    const a = norm(active.model), b = norm(heard)
    const setB = new Set(b); return Math.round((a.filter(w => setB.has(w)).length / a.length) * 100)
  })() : null

  return (
    <div className="px-5 py-8 max-w-5xl mx-auto">
      <PageHead eyebrow="Communication · Your Voice" title="The Speaking Laboratory" sub="Hear a model, repeat it aloud, and — where your browser allows — have your speech transcribed and compared word by word. Practice, not certification: no machine here pretends to award a CEFR grade." />
      {supported
        ? <p className="mb-5"><Badge>✓ Speech recognition available in this browser</Badge></p>
        : <p className="mb-5 font-reading text-sm text-soft rounded-xl border border-line bg-card p-4">Your browser does not expose speech recognition here (Chrome supports it best). You can still listen, shadow aloud, and re-record with any voice app — the ladder below is yours.</p>}

      <div className="flex flex-wrap gap-2 mb-6">
        {SPEAKING_PROMPTS.map(p => (
          <button key={p.level} onClick={() => { setActive(p); setHeard('') }} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${active.level === p.level ? 'bg-gold text-black border-gold' : 'border-line text-soft hover:text-gold hover:border-liner'}`}>{p.level} · {p.title}</button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5 items-start">
        <motion.section key={active.level} {...fadeUp} className="rounded-3xl border border-liner bg-card p-6 md:p-8 card-shadow">
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-gold">Challenge · {active.level}</p>
          <h2 className="font-display text-3xl mt-1">{active.title}</h2>
          <p className="font-reading text-soft mt-2 leading-relaxed">{active.prompt}</p>
          <div className="rounded-xl border border-line bg-base2 p-4 mt-5">
            <p className="text-[10px] font-bold tracking-widest uppercase text-gold mb-1">Model — listen, then shadow it aloud three times</p>
            <p className="font-reading leading-relaxed flex gap-2">
              <button onClick={() => speak(active.model)} aria-label="Hear model" className="text-gold shrink-0 mt-1 hover:scale-110 transition"><Volume2 size={18} /></button>
              <span>“{active.model}”</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2 mt-5">
            <button onClick={() => speak(active.model, .8)} className="rounded-full border border-liner text-gold px-4 py-2 text-sm font-semibold hover:bg-gold/10">Slow model (0.8×)</button>
            <button disabled={!supported} onClick={listening ? stopListen : startListen} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold disabled:opacity-40 ${listening ? 'bg-bad text-white' : 'bg-gold text-black hover:opacity-90'}`}>
              {listening ? <><MicOff size={15} /> Stop ({heard ? '…' : 'listening'})</> : <><Mic size={15} /> Speak to the machine</>}
            </button>
            {heard && <span className="text-xs text-good self-center">+5 XP for speaking practice</span>}
          </div>
          {heard && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 rounded-xl border border-line bg-base2 p-4">
              <p className="text-[10px] font-bold tracking-widest uppercase text-gold">The machine heard</p>
              <p className="font-reading mt-1">“{heard}”</p>
              {similarity !== null && <p className="text-sm text-soft mt-2">Word overlap with the model: <b className="text-gold">{similarity}%</b> — a practice signal only. Meaning and naturalness matter more than exact words; {similarity >= 70 ? 'well spoken. ✦' : 'try once more, phrase by phrase.'}</p>}
              <button onClick={() => { bump(3); setHeard('') }} className="mt-3 text-sm text-gold font-semibold underline underline-offset-4">Count this practice (+XP)</button>
            </motion.div>
          )}
        </motion.section>

        <section className="rounded-3xl border border-line bg-card p-6 card-shadow">
          <h3 className="font-display text-xl text-gold mb-1">Pronunciation Drills</h3>
          <p className="font-reading text-sm text-soft mb-4">The classics: sound contrasts, stress and connected speech. Listen, then repeat aloud before reading the tip.</p>
          <div className="space-y-3">
            {PRONUNCIATION.map((p, i) => (
              <div key={i} className="rounded-xl border border-line bg-base2 p-4">
                <div className="flex items-start gap-2.5">
                  <button onClick={() => { speak(p.sentence, .85); bump(1) }} aria-label={`Hear drill ${i + 1}`} className="text-gold shrink-0 mt-1 hover:scale-110 transition"><Volume2 size={17} /></button>
                  <div>
                    <p className="font-reading">“{p.sentence}” <span className="text-xs text-gold font-semibold ml-1">{p.target}</span></p>
                    <p className="text-sm text-soft font-reading mt-1 leading-relaxed">{p.tip}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="font-literary italic text-soft mt-5">“The voice is the first instrument — tune it daily, briefly, kindly.”</p>
        </section>
      </div>
    </div>
  )
}
