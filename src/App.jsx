import { motion } from 'motion/react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

import BackgroundEffects from './components/BackgroundEffects'
import CustomCursor from './components/CustomCursor'
import Preloader from './components/Preloader'
import Scroll from './components/Scroll'

function App() {
  return (
    <>
      <Preloader />
      <BackgroundEffects />
      <CustomCursor />
      <Scroll />

      <div className="app-shell">
        <Navbar />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </motion.main>

        <Footer />
      </div>
    </>
  )
}

export default App