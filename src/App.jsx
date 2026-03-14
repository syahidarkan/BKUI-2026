import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WhyJoin from './components/WhyJoin'
import Timeline from './components/Timeline'
import Divisions from './components/Divisions'
import FAQ from './components/FAQ'
import CTA from './components/CTA'

function App() {
  return (
    <div className="min-h-screen bg-white text-[#111111] overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyJoin />
        <Timeline />
        <Divisions />
        <FAQ />
        <CTA />
      </main>
    </div>
  )
}

export default App
