const TABS = ['Log', 'Dashboard', 'Report']

export default function NavBar({ active, onChange }) {
  return (
    <nav
      style={{ borderBottom: '0.5px solid var(--border)', background: 'var(--bg2)' }}
      className="flex flex-shrink-0"
    >
      {TABS.map(tab => (
        <button
          key={tab}
          className={`nav-btn ${active === tab ? 'active' : ''}`}
          onClick={() => onChange(tab)}
        >
          {tab}
        </button>
      ))}
    </nav>
  )
}
