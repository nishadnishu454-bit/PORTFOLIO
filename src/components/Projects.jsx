
import { motion } from 'motion/react'
import { CodeXml, ShoppingBag, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

const projects = [
  {
    title: 'Style-Hub',
    category: 'E-Commerce Application',
    description:
      'A men’s e-commerce application built with Django and PostgreSQL. Includes authentication, product management, cart, wishlist, coupons, wallet and Razorpay integration.',
    technologies: [
      'Python',
      'Django',
      'PostgreSQL',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    status: 'Deployed',
    github: 'https://github.com/nishadnishu454-bit/style-hub',
    live: 'https://nishad.site',
    icon: CodeXml,
  },
  {
    title: 'OLX Marketplace',
    category: 'Full Stack Web Application',
    description:
      'A full-stack marketplace application inspired by OLX. Includes user authentication with JWT, product listings, product management, favorites and shopping cart functionality, with a Django REST API and React frontend.',
    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'React',
      'PostgreSQL',
      'JWT',
    ],
    status: 'Developed',
    github: '',
    live: '',
    icon: ShoppingBag,
  },
]

function Projects() {
  return (
    <section id="projects" className="bg-[#10120f] px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="text-lime-400 font-semibold tracking-widest uppercase text-sm">
            What I've built
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-3">
            Featured <span className="text-lime-400">Projects.</span>
          </h2>
          <p className="text-gray-400 mt-5 max-w-2xl leading-7">
            A selection of applications and practical work from my
            development journey.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-7 mt-14">
          {projects.map((project, index) => {
            const Icon = project.icon

            return (
              <Reveal key={project.title} delay={index * 0.15}>
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="h-full rounded-2xl border border-white/10 bg-[#171a15] p-7 sm:p-9 hover:border-lime-400/40 hover:shadow-[0_20px_50px_rgba(198,245,66,0.06)] transition-colors"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-lime-400/10 flex items-center justify-center">
                      <Icon size={28} className="text-lime-400" />
                    </div>

                    <span className="text-xs text-lime-300 bg-lime-400/10 border border-lime-400/20 rounded-full px-3 py-2">
                      {project.status}
                    </span>
                  </div>

                  <p className="text-lime-400 text-sm mt-7">
                    {project.category}
                  </p>

                  <h3 className="text-2xl font-bold text-white mt-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 leading-7 mt-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs text-gray-300 bg-white/5 border border-white/10 rounded-md px-3 py-2"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-5 mt-8 pt-6 border-t border-white/10">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm text-gray-300 hover:text-lime-400 transition-colors"
                      >
                        <CodeXml size={18} />
                        Source Code
                        <ArrowUpRight size={14} />
                      </a>
                    )}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm text-gray-300 hover:text-lime-400 transition-colors"
                      >
                        Live Website
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
