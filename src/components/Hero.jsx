import { LINKS, SUMMARY, STATS } from '../data/resume'
import { useCountUp } from '../hooks'
import Reveal from './Reveal'
import Chapters from './Chapters'
import headshot from '../assets/headshot.jpg'

function StatRow({ s }) {
  const [ref, val] = useCountUp(s.value, s.decimals)
  return (
    <div className="qrow" ref={ref}>
      <span className="ql">{s.label}</span>
      <span className="qv">
        {val}
        <span className="sfx">{s.suffix}</span>
      </span>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="summary" className="hero sec" style={{ paddingTop: 0 }}>
      <div className="wrap hero-grid" style={{ paddingTop: 'clamp(40px, 7vw, 84px)' }}>
        <div>
          <Reveal>
            <div className="eyebrow">{SUMMARY.eyebrow}</div>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="hero-name">
              Derek Xu<span className="dot">.</span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="deck">{SUMMARY.deck}</p>
          </Reveal>
          <Reveal delay={180}>
            <p className="hero-body">{SUMMARY.body}</p>
          </Reveal>
          <Reveal delay={240} className="hero-ctas">
            <a className="btn btn-solid" href={LINKS.resume} download="DerekXu_Resume.pdf">
              Résumé (PDF)&nbsp;⤓
            </a>
            <a className="btn" href="#contact">
              Get in touch
            </a>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="panel">
            <div className="panel-head">
              <span className="ph-label">At a glance</span>
            </div>
            <div className="id-photo">
              <img src={headshot} alt="Derek Xu" width="800" height="800" />
            </div>
            <div className="id-caption">Derek Xu · New York, NY</div>
            <div className="quote-rows">
              {STATS.map((s) => (
                <StatRow key={s.label} s={s} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="wrap">
        <Reveal delay={140} className="chart-panel">
          <Chapters />
        </Reveal>
      </div>
    </section>
  )
}
