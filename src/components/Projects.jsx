import { PROJECTS } from '../data/resume'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <div className="prj-grid">
      {PROJECTS.map((p, i) => (
        <Reveal key={p.code} delay={i * 80} className="panel prj">
          <div className="panel-head">
            <span className="ph-label">Project No. {p.code}</span>
            <span className="chip">2020</span>
          </div>
          <div className="prj-top">
            <div className="prj-title">
              <div className="prj-name">{p.name}</div>
              <div className="prj-sub">{p.sub}</div>
            </div>
            <a className="prj-link" href={p.href} target="_blank" rel="noreferrer">
              {p.linkLabel}
            </a>
          </div>
          <ul>
            {p.bullets.map((b, j) => (
              <li key={j}>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="prj-chips">
            {p.chips.map((c) => (
              <span className="chip" key={c}>
                {c}
              </span>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  )
}
