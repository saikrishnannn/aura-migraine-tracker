import { useMemo, useState } from 'react'
import {
  thisMonthEntries, topTriggers, peakTimeLabel, painColor,
} from '../hooks/useEntries'

export default function ReportPage({ entries }) {
  const [notes, setNotes] = useState('')
  const monthly   = useMemo(() => thisMonthEntries(entries), [entries])
  const triggers  = useMemo(() => topTriggers(entries, 3), [entries])
  const peakLabel = useMemo(() => peakTimeLabel(entries), [entries])

  const avgPain = monthly.length
    ? (monthly.reduce((s, e) => s + e.pain, 0) / monthly.length).toFixed(1)
    : null

  const locDist = useMemo(() => {
    const counts = {}
    entries.forEach(e => { counts[e.location] = (counts[e.location] || 0) + 1 })
    const total = Object.values(counts).reduce((a, b) => a + b, 0)
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([loc, count]) => ({ loc, count, pct: Math.round((count / total) * 100) }))
  }, [entries])

  const now = new Date()
  const monthName = now.toLocaleDateString([], { month: 'long', year: 'numeric' })

  return (
    <div className="page-scroll">
      <div className="px-5 pt-5 pb-6 flex flex-col gap-4">

        {/* Report header */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(139,124,248,0.1), rgba(91,138,245,0.08))',
            border: '0.5px solid var(--border2)',
            borderRadius: 14,
            padding: 16,
          }}
        >
          <h1 className="font-display" style={{ fontSize: 20, color: 'var(--text)' }}>
            Monthly Migraine Summary
          </h1>
          <p style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>{monthName}</p>
          <p style={{ fontSize: 11, color: 'var(--lavender)', marginTop: 8, lineHeight: 1.5 }}>
            Prepared for medical consultation — please share with your healthcare provider.
          </p>
        </div>

        {/* Overview */}
        <ReportSection title="Overview">
          <div className="grid grid-cols-2 gap-3">
            <MetricItem label="Total Attacks" value={monthly.length} highlight />
            <MetricItem label="Avg Intensity" value={avgPain ? `${avgPain}/10` : 'N/A'} />
            <MetricItem label="Peak Time" value={peakLabel ?? 'N/A'} small />
            <MetricItem label="Top Trigger" value={triggers[0]?.[0] ?? 'N/A'} small />
          </div>
        </ReportSection>

        {/* Attack Timeline */}
        <ReportSection title="Attack Timeline">
          {entries.length === 0 ? (
            <p style={{ fontSize: 12, color: 'var(--text3)', textAlign: 'center', padding: '8px 0' }}>No entries logged yet</p>
          ) : (
            <div className="flex flex-col gap-1.5">
              {entries.slice(0, 12).map(e => {
                const d = new Date(e.ts)
                return (
                  <div
                    key={e.id}
                    style={{ background: 'var(--bg3)', border: '0.5px solid var(--border)', borderRadius: 8 }}
                    className="flex items-center gap-2.5 px-2.5 py-2"
                  >
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--lavender)', flexShrink: 0, display: 'block' }} />
                    <span style={{ fontSize: 11, color: 'var(--text2)', minWidth: 90 }}>
                      {d.toLocaleDateString([], { month: 'short', day: 'numeric' })} {d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 500, color: painColor(e.pain) }}>
                      P:{e.pain}
                    </span>
                    <span style={{ fontSize: 10, color: 'var(--text3)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {e.location}{e.triggers.length ? ' · ' + e.triggers.slice(0, 2).join(', ') : ''}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </ReportSection>

        {/* Trigger Summary */}
        <ReportSection title="Trigger Frequency">
          {triggers.length === 0 ? (
            <p style={{ fontSize: 12, color: 'var(--text3)', textAlign: 'center', padding: '8px 0' }}>No trigger data</p>
          ) : (
            <div className="flex flex-col gap-2">
              {triggers.map(([name, count], i) => (
                <div key={name} className="flex items-center gap-2.5">
                  <span
                    style={{
                      width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                      background: 'var(--lavender-pale)', color: 'var(--lavender)',
                      fontSize: 10, fontWeight: 500,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    {i + 1}
                  </span>
                  <span style={{ fontSize: 13, color: 'var(--text2)', flex: 1 }}>{name}</span>
                  <span style={{ fontSize: 12, color: 'var(--text3)' }}>{count}×</span>
                </div>
              ))}
            </div>
          )}
        </ReportSection>

        {/* Location Distribution */}
        <ReportSection title="Pain Location">
          {locDist.length === 0 ? (
            <p style={{ fontSize: 12, color: 'var(--text3)', textAlign: 'center', padding: '8px 0' }}>No data available</p>
          ) : (
            <div className="flex flex-col gap-2">
              {locDist.map(({ loc, pct }) => (
                <div key={loc} className="flex items-center gap-2.5">
                  <span style={{ fontSize: 12, color: 'var(--text2)', width: 68, flexShrink: 0 }}>{loc}</span>
                  <div style={{ flex: 1, height: 5, background: 'var(--bg3)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: 'var(--lavender)', borderRadius: 3 }} />
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text3)', width: 30, textAlign: 'right' }}>{pct}%</span>
                </div>
              ))}
            </div>
          )}
        </ReportSection>

        {/* Patient Notes */}
        <ReportSection title="Patient Notes">
          <textarea
            style={{ width: '100%', padding: '10px 12px', fontSize: 13, height: 80 }}
            placeholder="Add notes for your doctor (symptoms, medications tried, etc.)…"
            value={notes}
            onChange={e => setNotes(e.target.value)}
          />
        </ReportSection>

        {/* Print hint */}
        <p style={{ fontSize: 11, color: 'var(--text3)', textAlign: 'center' }}>
          Screenshot or print this page to share with your doctor
        </p>
      </div>
    </div>
  )
}

function ReportSection({ title, children }) {
  return (
    <div style={{ background: 'var(--surface)', border: '0.5px solid var(--border)', borderRadius: 14, padding: 14 }}>
      <p className="card-title">{title}</p>
      {children}
    </div>
  )
}

function MetricItem({ label, value, highlight, small }) {
  return (
    <div className="flex flex-col gap-1">
      <span style={{ fontSize: 10, color: 'var(--text3)' }}>{label}</span>
      <span style={{
        fontSize: small ? 14 : 18,
        fontWeight: 500,
        color: highlight ? 'var(--lavender)' : 'var(--text)',
        lineHeight: 1.2,
      }}>
        {value}
      </span>
    </div>
  )
}
