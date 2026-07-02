import { useScrollSpy, useKeyNav } from './hooks'
import Chrome from './components/Chrome'
import Ticker from './components/Ticker'
import Hero from './components/Hero'
import Section from './components/Section'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'

const SECTIONS = [
  { id: 'summary', label: 'Summary' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
const IDS = SECTIONS.map((s) => s.id)

export default function App() {
  const active = useScrollSpy(IDS)
  useKeyNav(IDS)

  return (
    <>
      <div className="bg-glow" aria-hidden="true" />
      <div className="bg-noise" aria-hidden="true" />
      <Chrome sections={SECTIONS} active={active} />
      <Ticker />
      <main>
        <Hero />
        <Section id="experience" num="02" title="Experience">
          <Experience />
        </Section>
        <Section id="projects" num="03" title="Projects">
          <Projects />
        </Section>
        <Section id="skills" num="04" title="Skills">
          <Skills />
        </Section>
        <Section id="education" num="05" title="Education">
          <Education />
        </Section>
      </main>
      <Contact />
    </>
  )
}
