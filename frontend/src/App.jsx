import { useState } from 'react'
import './index.css'
import './App.css'
import './styles/animations.css'
import usePortfolio from './hooks/usePortfolio'
import PageLoader from './components/ui/PageLoader'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Education from './components/sections/Education'
import Achievements from './components/sections/Achievements'
import Contact from './components/sections/Contact'

function App() {
  const { data } = usePortfolio()
  const [pageReady, setPageReady] = useState(false)

  return (
    <>
      {!pageReady && <PageLoader onDone={() => setPageReady(true)} />}
      {/* Navbar is OUTSIDE the animated wrapper so position:fixed is never broken */}
      <Navbar />
      <div className={pageReady ? 'page-ready' : 'page-hidden'}>
        <main>
          <Hero profile={data.profile} />
          <About profile={data.profile} />
          <Skills skills={data.skills} />
          <Projects projects={data.projects} />
          <Education education={data.education} />
          <Achievements achievements={data.achievements} softSkills={data.softSkills} />
          <Contact profile={data.profile} />
        </main>
        <Footer name={data.profile?.name} social={data.profile?.social} />
      </div>
    </>
  )
}

export default App
