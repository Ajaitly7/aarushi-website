import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import ResearchSection from '@/components/ResearchSection'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <ResearchSection />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-zinc-200 dark:border-zinc-800/50 py-8 text-center text-zinc-400 dark:text-zinc-600 text-sm">
        © 2026 Aarushi Jaitly
      </footer>
    </>
  )
}
