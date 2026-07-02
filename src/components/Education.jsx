import { Fragment } from 'react'
import { EDUCATION } from '../data/resume'
import Reveal from './Reveal'

export default function Education() {
  return (
    <div className="edu-stack">
      {EDUCATION.map((ed, i) => (
        <Reveal key={ed.school} delay={i * 80} className="panel">
          <div className="panel-head">
            <span className="ph-label">{ed.dates}</span>
            <span className="chip">{ed.loc}</span>
          </div>
          <div className="edu-body">
            <div className="edu-degree">
              {ed.school} — {ed.degree}
            </div>
            {ed.note && <div className="edu-note">{ed.note}</div>}
            {ed.rows.map((r) => (
              <Fragment key={r.label}>
                <div className="edu-line">{r.label}</div>
                <div className="edu-chips">
                  {r.chips.map((c) => (
                    <span key={c} className={`chip${r.accent ? ' chip-amber' : ''}`}>
                      {c}
                    </span>
                  ))}
                </div>
              </Fragment>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  )
}
