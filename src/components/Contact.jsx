import { LINKS } from '../data/resume'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" className="sec contact">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">Say hello</div>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="contact-title">Get in touch</h2>
        </Reveal>
        <Reveal delay={120}>
          <a className="contact-email" href={`mailto:${LINKS.email}`}>
            {LINKS.email}
          </a>
        </Reveal>
        <Reveal delay={180} className="contact-links">
          <a className="btn" href={LINKS.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a className="btn" href={LINKS.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a className="btn btn-solid" href={LINKS.resume} download="DerekXu_Resume.pdf">
            Résumé (PDF) ⤓
          </a>
        </Reveal>
        <Reveal delay={240}>
          <div className="contact-loc">New York, NY</div>
        </Reveal>
      </div>
      <footer className="footer">
        <div className="wrap footer-in">
          <span>© 2026 Derek Xu</span>
          <span>Last updated July 2026</span>
          <span>Set in Fraunces &amp; Newsreader</span>
        </div>
      </footer>
    </section>
  )
}
