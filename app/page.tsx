import { About } from "@/components/site/about"
import { Contact } from "@/components/site/contact"
import { Cursor } from "@/components/site/cursor"
import { Experience } from "@/components/site/experience"
import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/site/hero"
import { Marquee } from "@/components/site/marquee"
import { Nav } from "@/components/site/nav"
import { ResumeProvider } from "@/components/site/resume-provider"
import { Research } from "@/components/site/research"
import { ScrollProgress } from "@/components/site/scroll-progress"
import { Work } from "@/components/site/work"

export default function Page() {
  return (
    <ResumeProvider>
      <a href="#work" className="skip-link">
        Skip to content
      </a>
      <div className="aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="hex-lattice" aria-hidden="true" />
      <ScrollProgress />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Experience />
        <Research />
        <About />
        <Contact />
      </main>
      <Footer />
    </ResumeProvider>
  )
}
