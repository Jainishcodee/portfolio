import { About } from './components/About'
import { Contact, Footer } from './components/Contact'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Stack } from './components/Stack'
import { Work } from './components/Work'

export default function App() {
  return (
    <div className="grain min-h-screen overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About />
        <Work />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
