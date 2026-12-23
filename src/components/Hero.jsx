
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  CodeXml,
  BriefcaseBusiness,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'

const roles = [
  'Python Developer',
  'Django Developer',
  'Full Stack Developer',
]

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [deleting, setDeleting] = useState(false)

  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const currentRole = roles[roleIndex]

    const timer = setTimeout(() => {
      if (!deleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1))
        } else {
          setDeleting(true)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
        }
      }
    }, deleting ? 45 : 90)

    return () => clearTimeout(timer)
  }, [displayText, deleting, roleIndex])

  const handleImageMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const rect = e.currentTarget.getBoundingClientRect()

    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    setTilt({
      x: (0.5 - y) * 18,
      y: (x - 0.5) * 18,
    })
  }

  const resetImageTilt = () => {
    setTilt({ x: 0, y: 0 })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#0c0d0c] px-6 pt-32 pb-20 flex items-center"
    >
      {/* Background glow */}
      <div className="absolute top-20 left-[-150px] w-[350px] h-[350px] bg-lime-400/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-[-100px] w-[350px] h-[350px] bg-green-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl w-full mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="inline-flex items-center gap-2 border border-lime-400/20 bg-lime-400/5 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-sm text-lime-300">
              Available for opportunities
            </span>
          </div>

          <p className="text-gray-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            Muhammed
            <br />
            <span className="text-lime-400">Nishad K.</span>
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-2 text-2xl sm:text-3xl font-semibold">
            <span className="text-white">I'm a</span>
            <span className="text-lime-400">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </div>

          <p className="text-gray-400 text-base sm:text-lg leading-8 max-w-xl mt-7">
            I build full-stack web applications using Python, Django,
Django REST Framework, PostgreSQL, and React.
I enjoy creating responsive user interfaces and developing
scalable backend systems while continuously improving
my skills through practical projects.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#projects"
              className="group flex items-center gap-3 bg-lime-400 text-black px-7 py-4 rounded-xl font-bold hover:bg-lime-300 transition-all duration-300 hover:-translate-y-1"
            >
              Explore Projects
              <ArrowUpRight size={19} />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-3 border border-white/15 text-white px-7 py-4 rounded-xl font-semibold hover:border-lime-400 hover:text-lime-400 transition-all duration-300"
            >
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-7 mt-10">
           

            <a
              href="https://linkedin.com/in/muhammed-nishad-dev"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-lime-400 transition"
            >
              <BriefcaseBusiness size={20} />
              LinkedIn
              <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>

        {/* RIGHT PROFILE IMAGE WITH CINEMATIC EFFECTS */}
        <motion.div
          initial={{ opacity: 0, scale: 0.75, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
          className="relative flex justify-center items-center py-12"
        >

          {/* Outer animated glow */}
          <motion.div
            animate={{
              scale: [1, 1.12, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute w-[330px] h-[390px] sm:w-[390px] sm:h-[460px] bg-lime-400/20 blur-[90px] rounded-full"
          />

          {/* Orbit rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[370px] h-[370px] sm:w-[460px] sm:h-[460px] rounded-full border border-dashed border-lime-400/20"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[320px] h-[320px] sm:w-[410px] sm:h-[410px] rounded-full border border-lime-400/10"
          />

          {/* Orbit light */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[370px] h-[370px] sm:w-[460px] sm:h-[460px]"
          >
            <div className="absolute top-0 left-1/2 w-3 h-3 rounded-full bg-lime-300 shadow-[0_0_20px_5px_rgba(190,242,100,0.7)]" />
          </motion.div>

          {/* 3D image frame */}
          <div
            onPointerMove={handleImageMove}
            onPointerLeave={resetImageTilt}
            className="relative z-10"
            style={{ perspective: '1200px' }}
          >
            <motion.div
              animate={{
                rotateX: tilt.x,
                rotateY: tilt.y,
              }}
              transition={{
                type: 'spring',
                stiffness: 150,
                damping: 18,
              }}
              style={{
                transformStyle: 'preserve-3d',
              }}
              className="relative w-[280px] h-[350px] sm:w-[340px] sm:h-[420px] rounded-[30px] p-[2px] bg-gradient-to-br from-lime-300 via-lime-400/40 to-transparent shadow-[0_0_50px_rgba(163,230,53,0.15)]"
            >
              <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-[#171a14]">

                {/* Image */}
                <img
                  src="/img2.jpeg"
                  alt="Muhammed Nishad K"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-110"
                />

                {/* Glass overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-lime-400/10 via-transparent to-white/10 pointer-events-none" />

                {/* Bottom glow */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

              </div>
            </motion.div>
          </div>

          {/* Floating badge 1 */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute z-20 -left-2 sm:left-0 top-16 bg-[#191d17]/90 backdrop-blur-xl border border-lime-400/20 rounded-xl px-4 py-3 shadow-[0_0_25px_rgba(163,230,53,0.1)]"
          >
            <div className="flex items-center gap-2">
              <CodeXml className="text-lime-400" size={21} />
              <span className="text-sm font-semibold text-white">
                Python, Django & React
              </span>
            </div>
          </motion.div>

          {/* Floating badge 2 */}
          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, -2, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            className="absolute z-20 -right-2 sm:right-0 bottom-20 bg-[#191d17]/90 backdrop-blur-xl border border-lime-400/20 rounded-xl px-4 py-3 shadow-[0_0_25px_rgba(163,230,53,0.1)]"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="text-lime-400" size={20} />
              <span className="text-sm font-semibold text-white">
                Building & Learning
              </span>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}

export default Hero
