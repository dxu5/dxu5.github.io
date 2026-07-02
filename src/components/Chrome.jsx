import { prefersReduced } from '../hooks'

export default function Chrome({ sections, active }) {
  const jump = (id) =>
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReduced() ? 'auto' : 'smooth',
    })

  return (
    <header className="chrome">
      <div className="wrap chrome-bar">
        <div className="chrome-id">
          Derek Xu<span className="chrome-dot">.</span>
        </div>
      </div>
      <nav className="wrap chrome-nav" aria-label="Sections">
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={`navkey${active === s.id ? ' on' : ''}`}
            aria-current={active === s.id ? 'true' : undefined}
            onClick={() => jump(s.id)}
          >
            <span className="kn">{i + 1}</span>
            {s.label}
          </button>
        ))}
        <span className="spacer" />
        <span className="keyhint">Press 1–6 to browse</span>
      </nav>
    </header>
  )
}
