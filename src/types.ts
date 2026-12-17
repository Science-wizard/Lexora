export type Theme = 'dark' | 'light' | 'parchment'

export interface Exercise {
  id: string
  kind: 'mcq' | 'fill' | 'order'
  prompt: string
  options?: string[]
  answer: string
  /** for order: idle tokens; for fill: accepted alternatives */
  tokens?: string[]
  accepted?: string[]
  explanation: string
  tag: string
}

export interface Mistake { wrong: string; right: string; why: string }

export interface Lesson {
  id: string
  title: string
  minutes: number
  concept: string
  purpose: string
  structure?: string
  examples: string[]
  mistakes: Mistake[]
  exercises: Exercise[]
}

export interface Module { title: string; topics: string[]; lessonId?: string }
export interface Level {
  code: string; name: string; title: string; theme: string; goal: string
  objectives: string[]; modules: Module[]
}

export interface GrammarModule {
  n: number; part: string; title: string; level: string
  topics: string[]
  concept: string; purpose: string; rule: string
  examples: string[]; mistakes: Mistake[]; exercises: Exercise[]
}

export interface Vocab {
  word: string; ipa: string; pos: string; meaning: string; simple: string
  example: string; synonyms: string[]; antonyms: string[]; family: string[]
  level: string; collection: string; collocations: string[]
}

export interface ReadingPassage {
  id: string; title: string; author: string; level: string; minutes: number
  kind: string; blurb: string; paragraphs: string[]
  glossary: Record<string, string>
  questions: Exercise[]
}

export interface Route {
  view: string
  level?: string
  lessonId?: string
  grammarId?: number
  readingId?: string
}
export type Go = (r: Route) => void
