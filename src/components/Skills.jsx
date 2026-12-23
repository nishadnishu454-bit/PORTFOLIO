
import { motion } from 'motion/react'
import { Code2, Database, Monitor, Wrench } from 'lucide-react'
import Reveal from './Reveal'

const skillGroups = [
  {
    title: 'Backend Development',
    icon: Code2,
    skills: ['Python', 'Django', 'Django ORM', 'Django REST Framework'],
  },
  {
    title: 'Frontend Development',
    icon: Monitor,
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['PostgreSQL', 'SQL'],
  },
  {
    title: 'Tools & Concepts',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'REST APIs',"DSA"],
  },
]

function Skills() {
  return (
    <section id="skills" className="bg-[#0c0d0c] px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="text-lime-400 font-semibold tracking-widest uppercase text-sm">
            What I work with
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-3">
            Technical <span className="text-lime-400">Skills.</span>
          </h2>
          <p className="text-gray-400 mt-5 max-w-2xl leading-7">
            Technologies and tools I use while learning and building
            full stack applications.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6 mt-14">
          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <Reveal key={group.title} delay={index * 0.12}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="h-full rounded-2xl border border-white/10 bg-[#151713] p-7 hover:border-lime-400/40 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-7">
                    <div className="w-12 h-12 rounded-xl bg-lime-400/10 flex items-center justify-center">
                      <Icon className="text-lime-400" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {group.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + skillIndex * 0.07 }}
                        className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-sm hover:bg-lime-400/10 hover:border-lime-400/40 hover:text-lime-300 transition-colors"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
