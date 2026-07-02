import { Fragment } from 'react'
import { EXPERIENCE } from '../data/resume'
import Reveal from './Reveal'

/** Renders bullet text, highlighting <m>metrics</m> in amber */
function M({ text }) {
  const parts = text.split(/<m>|<\/m>/)
  return (
    <span>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <span className="m" key={i}>
            {p}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        )
      )}
    </span>
  )
}

export default function Experience() {
  return (
    <div className="xp-stack">
      {EXPERIENCE.map((e, i) => (
        <Reveal key={e.code} delay={i * 70} className="panel xp">
          <div className="xp-head">
            <div>
              <div className="xp-role">{e.role}</div>
              <div className="xp-org">
                {e.org} — {e.loc}
              </div>
            </div>
            <div className="xp-right">
              {e.link && (
                <a className="chip" href={e.link.href} target="_blank" rel="noreferrer">
                  {e.link.label}
                </a>
              )}
              {e.current && <span className="badge-live">Current</span>}
              <span className="xp-dates">{e.dates}</span>
            </div>
          </div>
          <div className="panel-body">
            <ul>
              {e.bullets.map((b, j) => (
                <li key={j}>
                  <M text={b} />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
