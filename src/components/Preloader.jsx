import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

function Preloader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const timer = window.setTimeout(
      () => setLoading(false),
      reducedMotion ? 100 : 1000
    )

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="loader-logo"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            N<span>.</span>
          </motion.div>

          <div className="loader-track">
            <motion.div
              className="loader-fill"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.85, ease: 'easeInOut' }}
            />
          </div>

          <p>INITIALIZING PORTFOLIO</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Preloader