import { useState } from 'react'
import { daysSinceLast } from '../hooks/useEntries'

export default function Header({ entries, onReset, synced, loading }) {
  const [confirming, setConfirming] = useState(false)
  const days = daysSinceLast(entries)
  const statusText =
    days === null ? 'No data' :
    days === 0    ? 'Active today' :
    `${days}d pain-free`

  function handleReset() {
    if (!confirming) { setConfirming(true); return }
    onReset()
    setConfirming(false)
  }

  return (
    <header
      style={{ borderBottom: '0.5px solid var(--border)' }}
      className="flex items-center justify-between px-5 py-4 bg-bg-primary flex-shrink-0"
    >
      <div className="flex items-center gap-2">
        <span
          style={{ background: 'var(--lavender)', boxShadow: '0 0 8px var(--lavender)' }}
          className="w-2 h-2 rounded-full block"
        />
        <span className="font-display text-[17px] text-text-primary tracking-wide">
          Aura<span style={{ color: 'var(--lavender)' }}>Track</span>
        </span>
        {/* Sync indicator */}
        <span style={{
          fontSize: 9,
          padding: '2px 6px',
          borderRadius: 99,
          background: loading ? 'rgba(245,166,35,0.1)' : synced ? 'rgba(78,205,196,0.1)' : 'var(--surface)',
          color: loading ? 'var(--amber)' : synced ? 'var(--teal)' : 'var(--text3)',
          border: `0.5px solid ${loading ? 'rgba(245,166,35,0.3)' : synced ? 'rgba(78,205,196,0.3)' : 'var(--border)'}`,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}>
          {loading ? 'Syncing…' : synced ? '✓ Synced' : 'Local'}
        </span>
      </div>

      <div className="flex items-center gap-2">
        {entries.length > 0 && (
          <button
            onClick={handleReset}
            onBlur={() => setConfirming(false)}
            style={{
              fontSize: 11,
              padding: '4px 10px',
              borderRadius: 99,
              border: `0.5px solid ${confirming ? 'rgba(224,107,107,0.5)' : 'var(--border)'}`,
              background: confirming ? 'rgba(224,107,107,0.1)' : 'var(--surface)',
              color: confirming ? 'var(--red)' : 'var(--text3)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
            }}
          >
            {confirming ? 'Confirm reset?' : 'Reset logs'}
          </button>
        )}
        <span style={{
          background: 'var(--surface)',
          border: '0.5px solid var(--border)',
          color: 'var(--text3)',
          fontSize: 11,
        }}
          className="px-3 py-1 rounded-full"
        >
          {statusText}
        </span>
      </div>
    </header>
  )
}
