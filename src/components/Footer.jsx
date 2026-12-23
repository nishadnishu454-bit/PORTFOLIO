
import { motion } from 'motion/react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-[#0c0d0c] border-t border-white/10 px-6 py-9"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-5">
        <div>
          <a
            href="#home"
            className="text-2xl font-bold text-white tracking-tight"
          >
            MUHAMMED NISHAD<span className="text-lime-400"></span>
          </a>
          <p className="text-gray-500 text-sm mt-2">
            Python Full Stack Developer
          </p>
        </div>

        <p className="text-gray-500 text-sm text-center">
          © {new Date().getFullYear()} Muhammed Nishad K. All rights reserved.
        </p>

        <a
          href="#home"
          className="flex items-center gap-2 text-gray-400 hover:text-lime-400 transition-colors text-sm"
        >
          Back to top
          <ArrowUp size={17} />
        </a>
      </div>
    </motion.footer>
  )
}

export default Footer
