import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './components/Sidebar'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Academy from './pages/Academy'
import Grammar from './pages/Grammar'
import VocabularyPage from './pages/Vocabulary'
import Reading from './pages/Reading'
import Writing from './pages/Writing'
import { Listening, Speaking } from './pages/ListeningSpeaking'
import { ErrorLab, Assessment } from './pages/Labs'
import { ProgressPage, Revision, SettingsPage } from './pages/Personal'
import { useStore, streakFrom } from './store'
import type { Route } from './types'

export default function App() {
  const [route, setRoute] = useState<Route>({ view: 'home' })
  const theme = useStore(s => s.theme)
  const xp = useStore(s => s.xp)
  const activity = useStore(s => s.activity)

  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => {
    const on = (e: PopStateEvent) => { if (e.state?.view) setRoute(e.state as Route) }
    window.addEventListener('popstate', on); return () => window.removeEventListener('popstate', on)
  }, [])

  const go = (r: Route) => {
    setRoute(r); window.scrollTo({ top: 0, behavior: 'smooth' })
    try { window.history.pushState(r, '', `#${r.view}`) } catch { /* file protocol */ }
  }

  const render = () => {
    switch (route.view) {
      case 'dashboard': return <Dashboard go={go} />
      case 'academy': return <Academy go={go} route={route} />
      case 'grammar': return <Grammar go={go} route={route} />
      case 'vocabulary': return <VocabularyPage />
      case 'reading': return <Reading go={go} route={route} />
      case 'writing': return <Writing />
      case 'listening': return <Listening />
      case 'speaking': return <Speaking />
      case 'errorlab': return <ErrorLab go={go} />
      case 'assessment': return <Assessment />
      case 'progress': return <ProgressPage go={go} />
      case 'revision': return <Revision go={go} />
      case 'settings': return <SettingsPage go={go} />
      default: return <Landing go={go} />
    }
  }

  return (
    <div className="min-h-screen bg-base text-ink">
      <div className="flex flex-col lg:flex-row">
        <Sidebar view={route.view} go={v => go({ view: v })} xp={xp} streak={streakFrom(activity)} />
        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div key={route.view + (route.lessonId || '') + (route.grammarId || '') + (route.readingId || '') + (route.level || '')}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .32 }}>
              {render()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
