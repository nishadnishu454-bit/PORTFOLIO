import { useEffect, useState } from 'react'

const particles = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 13) % 100}%`,
  top: `${(index * 53 + 7) % 100}%`,
  delay: `${(index % 8) * -0.7}s`,
  duration: `${7 + (index % 6)}s`,
  size: `${2 + (index % 3)}px`,
}))

function BackgroundEffects() {
  const [position, setPosition] = useState({ x: 50, y: 35 })

  useEffect(() => {
    const handleMouseMove = (event) => {
      setPosition({
        x: (event.clientX / window.innerWidth) * 100,
        y: (event.clientY / window.innerHeight) * 100,
      })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <div className="background-effects" aria-hidden="true">
      <div className="background-grid" />

      <div
        className="mouse-glow"
        style={{
          left: `${position.x}%`,
          top: `${position.y}%`,
        }}
      />

      <div className="ambient-glow ambient-glow-one" />
      <div className="ambient-glow ambient-glow-two" />

      {particles.map((particle) => (
        <span
          key={particle.id}
          className="particle"
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            width: particle.size,
            height: particle.size,
          }}
        />
      ))}
    </div>
  )
}

export default BackgroundEffects