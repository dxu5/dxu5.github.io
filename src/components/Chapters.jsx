import { CHAPTERS } from '../data/resume'
import { useInView } from '../hooks'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

export default function Chapters() {
  const [ref, inView] = useInView()
  return (
    <div className="panel">
      <div className="panel-head">
        <span className="ph-label">Fig. 1 — The road so far · 2016 to present</span>
        <span className="fig-note">in five chapters</span>
      </div>
      <ol ref={ref} className={`toc${inView ? ' in' : ''}`}>
        {CHAPTERS.map((m, i) => {
          const last = i === CHAPTERS.length - 1
          return (
            <li
              key={m.year}
              className={`toc-row${last ? ' now' : ''}`}
              style={{ '--d': `${120 + i * 90}ms` }}
            >
              <div className="toc-ch">Ch. {ROMAN[i]}</div>
              <div>
                <div className="toc-title">{m.label}</div>
                <div className="toc-line">
                  <span className="toc-detail">{m.detail}</span>
                  <span className="toc-leader" aria-hidden="true" />
                  <span className="toc-year">{m.year}</span>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
