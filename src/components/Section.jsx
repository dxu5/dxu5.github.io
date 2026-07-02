import Reveal from './Reveal'

export default function Section({ id, num, title, children }) {
  return (
    <section id={id} className="sec">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="sec-ghost" aria-hidden="true">
            {num}
          </span>
          <h2 className="sec-title">{title}</h2>
          <span className="sec-rule" aria-hidden="true" />
          <span className="sec-tag">No. {num}</span>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
