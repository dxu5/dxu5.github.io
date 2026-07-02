import { SKILLS } from '../data/resume'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <Reveal className="panel">
      <div className="panel-head">
        <span className="ph-label">Toolbox</span>
      </div>
      <div className="skills-rows">
        {SKILLS.map((g) => (
          <div className="skill-row" key={g.group}>
            <div className="skill-group">{g.group}</div>
            <div className="skill-chips">
              {g.items.map((it) => (
                <span className="chip" key={it}>
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
