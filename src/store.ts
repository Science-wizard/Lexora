import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Theme } from './types'

const today = () => new Date().toISOString().slice(0, 10)

interface State {
  theme: Theme
  learnerName: string
  completedLessons: string[]
  completedGrammar: number[]
  xp: number
  /** word -> next review timestamp + stage */
  srs: Record<string, { stage: number; next: number }>
  favourites: string[]
  activity: Record<string, number>
  quizLog: { tag: string; correct: boolean; at: number }[]
  drafts: Record<string, string>
  writingsDone: string[]
  readingsDone: string[]
  setTheme: (t: Theme) => void
  setName: (n: string) => void
  completeLesson: (id: string, xp?: number) => void
  completeGrammar: (n: number) => void
  bump: (n?: number) => void
  logQuiz: (tag: string, correct: boolean) => void
  setSrs: (word: string, known: boolean) => void
  toggleFav: (word: string) => void
  saveDraft: (id: string, text: string) => void
  markWriting: (id: string) => void
  markReading: (id: string) => void
  resetAll: () => void
}

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      learnerName: 'Scholar',
      completedLessons: [],
      completedGrammar: [],
      xp: 0,
      srs: {},
      favourites: [],
      activity: {},
      quizLog: [],
      drafts: {},
      writingsDone: [],
      readingsDone: [],
      setTheme: (theme) => { document.documentElement.dataset.theme = theme; set({ theme }) },
      setName: (learnerName) => set({ learnerName }),
      bump: (n = 1) => {
        const d = today()
        set(s => ({ xp: s.xp + n * 2, activity: { ...s.activity, [d]: (s.activity[d] || 0) + n } }))
      },
      completeLesson: (id, xp = 20) => {
        const s = get(); if (s.completedLessons.includes(id)) return
        const d = today()
        set({ completedLessons: [...s.completedLessons, id], xp: s.xp + xp, activity: { ...s.activity, [d]: (s.activity[d] || 0) + 3 } })
      },
      completeGrammar: (n) => {
        const s = get(); if (s.completedGrammar.includes(n)) return
        const d = today()
        set({ completedGrammar: [...s.completedGrammar, n], xp: s.xp + 25, activity: { ...s.activity, [d]: (s.activity[d] || 0) + 3 } })
      },
      logQuiz: (tag, correct) => set(s => ({
        quizLog: [...s.quizLog.slice(-400), { tag, correct, at: Date.now() }],
        xp: s.xp + (correct ? 10 : 3),
      })),
      setSrs: (word, known) => {
        const s = get(); const cur = s.srs[word]?.stage ?? 0
        const stage = known ? Math.min(cur + 1, 5) : 0
        const intervals = [10 * 60e3, 86400e3, 3 * 86400e3, 7 * 86400e3, 21 * 86400e3, 60 * 86400e3]
        set({ srs: { ...s.srs, [word]: { stage, next: Date.now() + intervals[stage] } } })
      },
      toggleFav: (word) => set(s => ({ favourites: s.favourites.includes(word) ? s.favourites.filter(w => w !== word) : [...s.favourites, word] })),
      saveDraft: (id, text) => set(s => ({ drafts: { ...s.drafts, [id]: text } })),
      markWriting: (id) => { const s = get(); if (!s.writingsDone.includes(id)) { const d = today(); set({ writingsDone: [...s.writingsDone, id], xp: s.xp + 30, activity: { ...s.activity, [d]: (s.activity[d] || 0) + 4 } }) } },
      markReading: (id) => { const s = get(); if (!s.readingsDone.includes(id)) { const d = today(); set({ readingsDone: [...s.readingsDone, id], xp: s.xp + 20, activity: { ...s.activity, [d]: (s.activity[d] || 0) + 2 } }) } },
      resetAll: () => set({ completedLessons: [], completedGrammar: [], xp: 0, srs: {}, favourites: [], activity: {}, quizLog: [], drafts: {}, writingsDone: [], readingsDone: [] }),
    }),
    { name: 'lexora-store-v1' },
  ),
)

export function streakFrom(activity: Record<string, number>): number {
  let streak = 0
  const d = new Date()
  // allow today not yet active: start from yesterday if today empty
  if (!(d.toISOString().slice(0, 10) in activity)) d.setDate(d.getDate() - 1)
  while (true) {
    const key = d.toISOString().slice(0, 10)
    if (activity[key]) { streak++; d.setDate(d.getDate() - 1) } else break
  }
  return streak
}

export function weakTags(log: { tag: string; correct: boolean }[]): { tag: string; total: number; wrong: number }[] {
  const m = new Map<string, { total: number; wrong: number }>()
  log.forEach(q => { const c = m.get(q.tag) || { total: 0, wrong: 0 }; c.total++; if (!q.correct) c.wrong++; m.set(q.tag, c) })
  return [...m.entries()].map(([tag, v]) => ({ tag, ...v })).filter(x => x.wrong > 0).sort((a, b) => b.wrong / b.total - a.wrong / a.total)
}

export const TAG_LABELS: Record<string, string> = {
  'verb-be': 'The verb “be”', tenses: 'Tenses', articles: 'Articles (a / an / the)', agreement: 'Subject–verb agreement',
  pronouns: 'Pronouns', prepositions: 'Prepositions', vocabulary: 'Vocabulary', conditionals: 'Conditionals',
  passive: 'Passive voice', reported: 'Reported speech', modals: 'Modal verbs', gerund: 'Gerunds & infinitives',
  punctuation: 'Punctuation', spelling: 'Spelling', comparison: 'Comparatives', questions: 'Question formation',
  wordorder: 'Word order', reading: 'Reading comprehension', listening: 'Listening comprehension',
}
export const tagLabel = (t: string) => TAG_LABELS[t] || t
