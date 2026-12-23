
import { motion } from 'motion/react'
import Reveal from './Reveal'

const education = [
  {
    number: '01',
    title: 'Higher Secondary Education',
    course: 'Plus Two – Computer Science',
    institution: 'Higher Secondary Education',
    description:
      'Completed higher secondary education with Computer Science as my stream.',
    status: 'Completed',
  },
  {
    number: '02',
    title: 'Python Full Stack Development',
    course: 'Professional Skill Training',
    institution: 'Brototype',
    description:
      'Currently undergoing practical training in Python, Django, Django ORM, SQL, Django REST Framework and React.',
    status: 'Ongoing',
  },
]

function Education() {
  return (
    <section id="education" className="bg-[#0c0d0c] px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="text-lime-400 font-semibold tracking-widest uppercase text-sm">
            My learning journey
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-3">
            Education & <span className="text-lime-400">Training.</span>
          </h2>
        </Reveal>

        <div className="relative mt-14 max-w-4xl">
          <div className="absolute left-[19px] top-5 bottom-5 w-px bg-lime-400/20" />

          <div className="space-y-10">
            {education.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.2}>
                <motion.div
                  whileHover={{ x: 6 }}
                  className="relative pl-16"
                >
                  <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-lime-400/10 border border-lime-400/40 flex items-center justify-center text-lime-400 text-sm font-bold">
                    {item.number}
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#151713] p-7 hover:border-lime-400/40 transition-colors">
                    <div className="flex flex-wrap justify-between items-center gap-3">
                      <p className="text-lime-400 text-sm">
                        {item.institution}
                      </p>
                      <span className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-gray-300">
                        {item.status}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white mt-3">
                      {item.title}
                    </h3>

                    <p className="text-gray-300 mt-2">{item.course}</p>

                    <p className="text-gray-400 leading-7 mt-4">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
