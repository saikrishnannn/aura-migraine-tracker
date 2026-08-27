import { useState, useEffect } from 'react'
import Header       from './components/Header'
import NavBar       from './components/NavBar'
import LogPage      from './components/LogPage'
import SymptomModal from './components/SymptomModal'
import Dashboard    from './components/Dashboard'
import ReportPage   from './components/ReportPage'
import Toast        from './components/Toast'
import { useEntries } from './hooks/useEntries'
import { useToast }   from './hooks/useToast'
import { initAuth }   from './firebase'

export default function App() {
  const [tab, setTab]            = useState('Log')
  const [logTimestamp, setLogTs] = useState(null)
  const [uid, setUid]            = useState(null)
  const [authReady, setAuthReady] = useState(false)

  // Silent anonymous auth on mount
  useEffect(() => {
    initAuth()
      .then(id => { setUid(id); setAuthReady(true) })
      .catch(err => { console.error('Auth failed:', err); setAuthReady(true) })
  }, [])

  const { entries, addEntry, resetEntries, loading, synced } = useEntries(uid)
  const { toast, showToast } = useToast()

  function handleReset() {
    resetEntries()
    showToast('All logs cleared')
  }

  function handleLogTap() {
    setLogTs(new Date())
  }

  function handleSaveEntry(entry) {
    addEntry(entry)
    setLogTs(null)
    showToast('Entry saved ✓')
  }

  return (
    <div className="app-shell">
      <Header
        entries={entries}
        onReset={handleReset}
        synced={synced}
        loading={loading}
      />
      <NavBar active={tab} onChange={setTab} />

      <div style={{ display: tab === 'Log'       ? 'contents' : 'none' }}>
        <LogPage entries={entries} onLogTap={handleLogTap} />
      </div>
      <div style={{ display: tab === 'Dashboard' ? 'contents' : 'none' }}>
        <Dashboard entries={entries} />
      </div>
      <div style={{ display: tab === 'Report'    ? 'contents' : 'none' }}>
        <ReportPage entries={entries} />
      </div>

      {logTimestamp && (
        <SymptomModal
          timestamp={logTimestamp}
          onSave={handleSaveEntry}
          onClose={() => setLogTs(null)}
        />
      )}

      <Toast visible={toast.visible} msg={toast.msg} />
    </div>
  )
}
