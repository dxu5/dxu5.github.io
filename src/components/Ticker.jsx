import { TICKER } from '../data/resume'

function Track({ hidden }) {
  return (
    <div className="ticker-track" aria-hidden={hidden || undefined}>
      {TICKER.map((x, i) => (
        <span className="tk" key={i}>
          <span className="t">{x.t} —</span>
          <span className="v">{x.v}</span>
        </span>
      ))}
    </div>
  )
}

export default function Ticker() {
  return (
    <div className="ticker" aria-label="Career highlights">
      <Track />
      <Track hidden />
    </div>
  )
}
