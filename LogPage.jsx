import { useState, useRef } from 'react'
import { formatRelative, intensityClass, daysSinceLast } from '../hooks/useEntries'

export default function LogPage({ entries, onLogTap }) {
  const [pressed, setPressed] = useState(false)
  const btnRef = useRef(null)

  const days = daysSinceLast(entries)
  const recent = entries.slice(0, 3)

  function handleTap() {
    // Haptic feedback (mobile)
    if (navigator.vibrate) navigator.vibrate([20, 10, 20])
    setPressed(true)
    setTimeout(() => setPressed(false), 600)
    onLogTap()
  }

  return (
    <div className="page-scroll flex flex-col items-center">

      {/* Pain-free banner */}
      <div
        style={{
          background: 'var(--teal-pale)',
          border: '0.5px solid rgba(78,205,196,0.25)',
          borderRadius: 14,
        }}
        className="mx-5 mt-5 w-[calc(100%-40px)] flex items-center gap-3 px-4 py-3"
      >
        <span style={{ fontSize: 18 }}>✦</span>
        <div>
          <div style={{ fontSize: 12, color: 'var(--teal)', fontWeight: 500 }}>
            {days === null ? 'No entries yet' :
             days === 0   ? 'Migraine logged today' :
             `Pain-free for ${days} day${days > 1 ? 's' : ''}`}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1 }}>
            {entries.length
              ? `Last: ${new Date(entries[0].ts).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}`
              : 'Tap the button below to start tracking'}
          </div>
        </div>
      </div>

      {/* Log Button */}
      <div className="flex flex-col items-center pt-8 pb-4 w-full px-5">
        <div className="log-btn-outer mb-6">
          <div className="log-btn-ring" />
          <div className="log-btn-mid" />
          <button
            ref={btnRef}
            className={`log-btn ${pressed ? 'pressed' : ''}`}
            onClick={handleTap}
            aria-label="Log migraine now"
          >
            <span style={{ fontSize: 28, lineHeight: 1 }}>⟡</span>
            <span style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>
              Log Now
            </span>
            <span style={{ fontSize: 10, color: 'var(--text3)' }}>Tap to record</span>
          </button>
        </div>
        <p style={{ fontSize: 12, color: 'var(--text3)', textAlign: 'center' }}>
          Tap to instantly log a migraine onset
        </p>
      </div>

      {/* Recent Entries */}
      <div className="w-full px-5">
        <p className="label-caps mb-3">Recent entries</p>

        {recent.length === 0 ? (
          <div style={{ fontSize: 13, color: 'var(--text3)', textAlign: 'center', padding: '24px 0' }}>
            No entries yet. Tap the button above to log your first migraine.
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {recent.map(entry => (
              <EntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function EntryCard({ entry }) {
  return (
    <div
      style={{ background: 'var(--surface)', border: '0.5px solid var(--border)', borderRadius: 14 }}
      className="flex items-center gap-3 px-3.5 py-3"
    >
      <div
        className={`${intensityClass(entry.pain)} flex items-center justify-center flex-shrink-0`}
        style={{ width: 38, height: 38, borderRadius: 10, fontSize: 15, fontWeight: 500 }}
      >
        {entry.pain}
      </div>
      <div className="flex-1 min-w-0">
        <div style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>
          {formatRelative(entry.ts)}
        </div>
        <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {entry.location}{entry.triggers.length ? ' · ' + entry.triggers.join(', ') : ''}
        </div>
      </div>
      <div
        style={{
          fontSize: 10, padding: '3px 8px', borderRadius: 99,
          background: 'var(--surface2)', color: 'var(--text3)',
          border: '0.5px solid var(--border)',
        }}
      >
        {entry.location}
      </div>
    </div>
  )
}
