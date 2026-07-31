import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Focus from '@/components/Focus'
import About from '@/components/About'
import Achievements from '@/components/Achievements'
import Experience from '@/components/Experience'
import Education from '@/components/Education'
import ResearchSection from '@/components/ResearchSection'
import Projects from '@/components/Projects'
import SkillsTraining from '@/components/SkillsTraining'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Focus />
        <About />
        <Achievements />
        <Experience />
        <Education />
        <ResearchSection />
        <Projects />
        <SkillsTraining />
        <Contact />
      </main>
      <footer className="border-t border-zinc-200 dark:border-zinc-800/50 py-8 text-center text-zinc-400 dark:text-zinc-600 text-sm">
        © 2026 Aarushi Jaitly
      </footer>
    </>
  )
}
