import { Home, LayoutDashboard, GraduationCap, BookOpen, Feather, Headphones, Mic, BookMarked, ClipboardCheck, TrendingUp, RefreshCw, Settings, Menu, X, Sun, Moon, ScrollText, FlaskConical } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../store'
import type { Theme } from '../types'

export interface NavItem { view: string; label: string; icon: React.ReactNode }
const GROUPS: { title?: string; items: NavItem[] }[] = [
  { items: [
    { view: 'home', label: 'Home', icon: <Home size={17} /> },
    { view: 'dashboard', label: 'My Dashboard', icon: <LayoutDashboard size={17} /> },
  ]},
  { title: 'The Academy', items: [
    { view: 'academy', label: 'Six CEFR Levels', icon: <GraduationCap size={17} /> },
  ]},
  { title: 'Grammar Academy', items: [
    { view: 'grammar', label: '50 Grammar Modules', icon: <BookOpen size={17} /> },
    { view: 'errorlab', label: 'Error Laboratory', icon: <FlaskConical size={17} /> },
    { view: 'assessment', label: 'Assessments', icon: <ClipboardCheck size={17} /> },
  ]},
  { title: 'Language Library', items: [
    { view: 'vocabulary', label: 'Vocabulary & Flashcards', icon: <BookMarked size={17} /> },
  ]},
  { title: 'Literary World', items: [
    { view: 'reading', label: 'Reading Room', icon: <ScrollText size={17} /> },
    { view: 'writing', label: 'Writing Studio', icon: <Feather size={17} /> },
    { view: 'listening', label: 'Listening Lab', icon: <Headphones size={17} /> },
    { view: 'speaking', label: 'Speaking Lab', icon: <Mic size={17} /> },
  ]},
  { title: 'Personal Development', items: [
    { view: 'progress', label: 'My Progress', icon: <TrendingUp size={17} /> },
    { view: 'revision', label: 'Revision Centre', icon: <RefreshCw size={17} /> },
    { view: 'settings', label: 'Settings', icon: <Settings size={17} /> },
  ]},
]

const THEMES: { id: Theme; label: string; icon: React.ReactNode }[] = [
  { id: 'dark', label: 'Dark Academia', icon: <Moon size={14} /> },
  { id: 'light', label: 'Light', icon: <Sun size={14} /> },
  { id: 'parchment', label: 'Parchment', icon: <ScrollText size={14} /> },
]

export default function Sidebar({ view, go, xp, streak }: { view: string; go: (v: string, extra?: Partial<{ level: string }>) => void; xp: number; streak: number }) {
  const [open, setOpen] = useState(false)
  const theme = useStore(s => s.theme); const setTheme = useStore(s => s.setTheme)
  const name = useStore(s => s.learnerName)

  const content = (
    <div className="flex flex-col h-full">
      <button onClick={() => go('home')} className="text-left px-5 pt-6 pb-4" aria-label="Lexora home">
        <p className="font-display text-[26px] font-bold tracking-[0.18em] leading-none">LEXORA</p>
        <p className="font-literary italic text-gold text-[15px] mt-1">The Art of Language</p>
        <div className="gold-rule mt-4" />
      </button>
      <nav className="flex-1 overflow-y-auto px-3 pb-4" aria-label="Main navigation">
        {GROUPS.map((g, gi) => (
          <div key={gi} className="mb-4">
            {g.title && <p className="px-3 mb-1.5 text-[10px] font-bold tracking-[0.22em] uppercase text-faint">{g.title}</p>}
            {g.items.map(it => (
              <button key={it.view} onClick={() => { go(it.view); setOpen(false) }}
                className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-[14px] transition ${view === it.view ? 'bg-gold/15 text-gold font-semibold border border-liner' : 'text-soft hover:text-ink hover:bg-card2 border border-transparent'}`}>
                <span className="shrink-0">{it.icon}</span>{it.label}
                {it.view === 'grammar' && <span className="ml-auto text-[10px] text-faint">50</span>}
              </button>
            ))}
          </div>
        ))}
      </nav>
      <div className="px-4 pb-5 space-y-3">
        <div className="rounded-xl border border-line bg-card p-3.5 text-sm">
          <p className="font-literary text-lg leading-none">{name}</p>
          <p className="text-xs text-soft mt-1.5"><span className="text-gold font-bold">{xp}</span> XP &nbsp;·&nbsp; <span className="text-gold font-bold">{streak}</span> day streak 🔥</p>
        </div>
        <div>
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-faint mb-1.5 px-1">Theme</p>
          <div className="flex rounded-lg border border-line overflow-hidden" role="group" aria-label="Theme">
            {THEMES.map(t => (
              <button key={t.id} onClick={() => setTheme(t.id)} title={t.label} aria-pressed={theme === t.id}
                className={`flex-1 flex items-center justify-center gap-1 py-2 text-[11px] font-semibold transition ${theme === t.id ? 'bg-gold text-black' : 'text-soft hover:text-gold bg-card'}`}>{t.icon}<span className="hidden xl:inline">{t.label.split(' ')[0]}</span></button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <aside className="hidden lg:block w-[272px] shrink-0 sticky top-0 h-screen border-r border-line bg-base2/60 backdrop-blur">{content}</aside>
      <div className="lg:hidden sticky top-0 z-40 border-b border-line bg-base/90 backdrop-blur">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="text-gold">{open ? <X size={22} /> : <Menu size={22} />}</button>
          <button onClick={() => go('home')} className="font-display font-bold tracking-[0.2em] text-lg">LEXORA</button>
          <span className="text-xs text-gold font-bold">{xp} XP</span>
        </div>
        {open && <div className="border-t border-line bg-base2 max-h-[75vh] overflow-y-auto">{content}</div>}
      </div>
    </>
  )
}
