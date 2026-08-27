import { useMemo } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import {
  thisMonthEntries, topTriggers, peakTimeLabel, heatmapData,
} from '../hooks/useEntries'

function heatColor(pain) {
  if (pain === 0)    return 'var(--surface2)'
  if (pain <= 3)     return 'rgba(139,124,248,0.28)'
  if (pain <= 6)     return 'rgba(139,124,248,0.58)'
  return 'var(--lavender)'
}

export default function Dashboard({ entries }) {
  const monthly   = useMemo(() => thisMonthEntries(entries), [entries])
  const triggers  = useMemo(() => topTriggers(entries, 5), [entries])
  const peakLabel = useMemo(() => peakTimeLabel(entries), [entries])
  const heat      = useMemo(() => heatmapData(entries), [entries])

  const avgPain = monthly.length
    ? (monthly.reduce((s, e) => s + e.pain, 0) / monthly.length).toFixed(1)
    : null

  // Chunk heatmap into rows of 6
  const heatRows = useMemo(() => {
    const rows = []
    for (let i = 0; i < heat.length; i += 6) rows.push(heat.slice(i, i + 6))
    return rows
  }, [heat])

  // Bar chart data for triggers
  const barData = triggers.map(([name, count]) => ({ name, count }))
  const maxCount = barData.length ? barData[0].count : 1

  return (
    <div className="page-scroll">
      <div className="px-5 pt-5 pb-6 flex flex-col gap-4">

        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-2.5">
          <StatCard label="This Month" value={monthly.length} sub="attacks logged" color="var(--lavender)" />
          <StatCard label="Avg Intensity" value={avgPain ?? '—'} sub="pain scale /10" color="var(--amber)" />
        </div>

        {/* 30-Day Heatmap */}
        <Section title="30-Day Activity Map">
          <div className="flex flex-col gap-1">
            {heatRows.map((row, ri) => (
              <div key={ri} className="flex gap-1">
                {row.map((cell, ci) => (
                  <div
                    key={ci}
                    className="hm-cell"
                    style={{ background: heatColor(cell.pain) }}
                    title={`${cell.date}: ${cell.count ? `Pain ${cell.pain}` : 'None'}`}
                  />
                ))}
              </div>
            ))}
          </div>
          <HeatLegend />
        </Section>

        {/* Triggers Bar Chart */}
        <Section title="Top Triggers">
          {barData.length === 0 ? (
            <EmptyMsg>Log entries to reveal trigger patterns</EmptyMsg>
          ) : (
            <div className="flex flex-col gap-2.5">
              {barData.map(({ name, count }) => (
                <div key={name} className="flex items-center gap-2.5">
                  <span style={{ fontSize: 12, color: 'var(--text2)', width: 56, flexShrink: 0 }}>{name}</span>
                  <div style={{ flex: 1, height: 6, background: 'var(--bg3)', borderRadius: 3, overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${Math.round((count / maxCount) * 100)}%`,
                        height: '100%',
                        borderRadius: 3,
                        background: 'linear-gradient(90deg, var(--lavender2), var(--lavender))',
                        transition: 'width 0.4s ease',
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text3)', width: 18, textAlign: 'right' }}>{count}</span>
                </div>
              ))}
            </div>
          )}
        </Section>

        {/* Pain Distribution (mini bar chart via Recharts) */}
        {entries.length > 0 && (
          <Section title="Pain Distribution">
            <PainDistChart entries={entries} />
          </Section>
        )}

        {/* Peak Times */}
        <Section title="Peak Occurrence">
          {peakLabel
            ? <div style={{ fontSize: 13, color: 'var(--text2)', textAlign: 'center', padding: '6px 0' }}>{peakLabel}</div>
            : <EmptyMsg>No data yet</EmptyMsg>
          }
        </Section>

      </div>
    </div>
  )
}

function StatCard({ label, value, sub, color }) {
  return (
    <div style={{ background: 'var(--surface)', border: '0.5px solid var(--border)', borderRadius: 14 }} className="p-3.5">
      <p className="label-caps" style={{ marginBottom: 6 }}>{label}</p>
      <p style={{ fontSize: 28, fontWeight: 300, color, lineHeight: 1 }}>{value}</p>
      <p style={{ fontSize: 10, color: 'var(--text3)', marginTop: 4 }}>{sub}</p>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div style={{ background: 'var(--surface)', border: '0.5px solid var(--border)', borderRadius: 14, padding: 14 }}>
      <p className="card-title">{title}</p>
      {children}
    </div>
  )
}

function EmptyMsg({ children }) {
  return <p style={{ fontSize: 12, color: 'var(--text3)', textAlign: 'center', padding: '10px 0' }}>{children}</p>
}

function HeatLegend() {
  const items = [
    { color: 'var(--surface2)', label: 'None' },
    { color: 'rgba(139,124,248,0.28)', label: 'Mild' },
    { color: 'rgba(139,124,248,0.58)', label: 'Moderate' },
    { color: 'var(--lavender)', label: 'Severe' },
  ]
  return (
    <div className="flex items-center gap-2 mt-2">
      {items.map(({ color, label }) => (
        <div key={label} className="flex items-center gap-1">
          <div className="hm-cell" style={{ background: color }} />
          <span style={{ fontSize: 9, color: 'var(--text3)' }}>{label}</span>
        </div>
      ))}
    </div>
  )
}

function PainDistChart({ entries }) {
  // Count entries per pain level bucket
  const buckets = [
    { name: '1–3', range: [1, 3], count: 0 },
    { name: '4–6', range: [4, 6], count: 0 },
    { name: '7–8', range: [7, 8], count: 0 },
    { name: '9–10', range: [9, 10], count: 0 },
  ]
  entries.forEach(e => {
    const b = buckets.find(b => e.pain >= b.range[0] && e.pain <= b.range[1])
    if (b) b.count++
  })
  const colors = ['var(--teal)', 'var(--amber)', '#e0946b', 'var(--red)']

  return (
    <ResponsiveContainer width="100%" height={100}>
      <BarChart data={buckets} barSize={28} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
        <XAxis dataKey="name" tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
        <YAxis allowDecimals={false} tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ background: 'var(--surface2)', border: '0.5px solid var(--border2)', borderRadius: 8, fontSize: 12, color: 'var(--text)' }}
          cursor={{ fill: 'rgba(139,124,248,0.07)' }}
          formatter={(val) => [val, 'attacks']}
        />
        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
          {buckets.map((_, i) => <Cell key={i} fill={colors[i]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
