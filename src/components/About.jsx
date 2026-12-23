
import { motion } from 'motion/react'
import { Code2, GraduationCap, Target } from 'lucide-react'
import Reveal from './Reveal'

const aboutCards = [
  {
    icon: Code2,
    title: 'Development',
    description:
      'Building full-stack web applications using Python, Django, Django REST Framework, PostgreSQL, and React.',
  },
  {
    icon: GraduationCap,
    title: 'Continuous Learning',
    description:
      'Currently undergoing Python Full Stack Developer training at Brototype.',
  },
  {
    icon: Target,
    title: 'My Goal',
    description:
      'To become a skilled full stack developer and build useful real-world products.',
  },
]

function About() {
  return (
    <section id="about" className="bg-[#10120f] px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="text-lime-400 font-semibold tracking-widest uppercase text-sm">
            Get to know me
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-3">
            About <span className="text-lime-400">Me.</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mt-7 leading-8">
            I'm an aspiring Python Full Stack Developer interested in
            building practical web applications. I enjoy learning new
            technologies, solving problems and turning ideas into working
            products.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {aboutCards.map((card, index) => {
            const Icon = card.icon

            return (
              <Reveal key={card.title} delay={index * 0.15}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="h-full rounded-2xl border border-white/10 bg-[#171a15] p-7 hover:border-lime-400/50 hover:shadow-[0_15px_45px_rgba(198,245,66,0.07)] transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-lime-400/10 flex items-center justify-center mb-6">
                    <Icon size={25} className="text-lime-400" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {card.title}
                  </h3>

                  <p className="text-gray-400 leading-7">
                    {card.description}
                  </p>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About
