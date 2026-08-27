import { useState, useEffect } from 'react'

const LOCATIONS = ['Left', 'Right', 'Both', 'Sinus']
const TRIGGERS  = ['Stress', 'Light', 'Sleep', 'Weather', 'Food']

export default function SymptomModal({ timestamp, onSave, onClose }) {
  const [pain, setPain]         = useState(5)
  const [location, setLocation] = useState(null)
  const [triggers, setTriggers] = useState([])
  const [notes, setNotes]       = useState('')

  // Reset on open
  useEffect(() => {
    if (timestamp) {
      setPain(5); setLocation(null); setTriggers([]); setNotes('')
    }
  }, [timestamp])

  if (!timestamp) return null

  function toggleTrigger(t) {
    setTriggers(prev =>
      prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]
    )
  }

  function handleSave() {
    onSave({
      id:       Date.now(),
      ts:       timestamp.toISOString(),
      pain,
      location: location || 'Unspecified',
      triggers,
      notes,
    })
  }

  const timeStr = timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-sheet">
        {/* Handle */}
        <div style={{ width: 36, height: 4, background: 'var(--border2)', borderRadius: 2, margin: '12px auto 0' }} />

        {/* Header */}
        <div
          style={{ borderBottom: '0.5px solid var(--border)' }}
          className="flex items-center justify-between px-5 py-4"
        >
          <h2 className="font-display text-[18px]" style={{ color: 'var(--text)' }}>
            Log Entry
          </h2>
          <span
            style={{ background: 'var(--lavender-pale)', color: 'var(--lavender)', fontSize: 11 }}
            className="px-3 py-1 rounded-full"
          >
            {timeStr}
          </span>
        </div>

        {/* Body */}
        <div className="px-5 py-4 flex flex-col gap-5">

          {/* Pain Scale */}
          <div>
            <p className="label-caps mb-3">Pain Intensity</p>
            <div className="flex items-center gap-3">
              <input
                type="range" min={1} max={10} step={1}
                value={pain}
                onChange={e => setPain(Number(e.target.value))}
                style={{ flex: 1 }}
              />
              <div
                style={{
                  width: 44, height: 44,
                  borderRadius: 10,
                  background: 'var(--lavender-pale)',
                  border: '0.5px solid rgba(139,124,248,0.25)',
                  color: 'var(--lavender)',
                  fontSize: 17,
                  fontWeight: 500,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                {pain}
              </div>
            </div>
            <div className="flex justify-between mt-1" style={{ fontSize: 9, color: 'var(--text3)' }}>
              <span>Mild</span><span>Moderate</span><span>Severe</span>
            </div>
          </div>

          {/* Location */}
          <div>
            <p className="label-caps mb-2">Location</p>
            <div className="grid grid-cols-2 gap-1.5">
              {LOCATIONS.map(loc => (
                <button
                  key={loc}
                  className={`loc-btn ${location === loc ? 'active' : ''}`}
                  onClick={() => setLocation(loc === location ? null : loc)}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          {/* Triggers */}
          <div>
            <p className="label-caps mb-2">Triggers</p>
            <div className="flex flex-wrap gap-1.5">
              {TRIGGERS.map(t => (
                <button
                  key={t}
                  className={`chip ${triggers.includes(t) ? 'active' : ''}`}
                  onClick={() => toggleTrigger(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <p className="label-caps mb-2">Notes (optional)</p>
            <textarea
              className="w-full px-3 py-2 text-[13px]"
              style={{ height: 60 }}
              placeholder="Describe what you noticed…"
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 pb-2">
          <button
            onClick={handleSave}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: 14,
              background: 'linear-gradient(135deg, #7c6ef0, #5b8af5)',
              border: 'none',
              color: '#fff',
              fontSize: 14,
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: 500,
              cursor: 'pointer',
              letterSpacing: '0.03em',
            }}
          >
            Save Entry
          </button>
        </div>
      </div>
    </div>
  )
}
