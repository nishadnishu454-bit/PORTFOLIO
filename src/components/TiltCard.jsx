import { useState } from 'react'

function TiltCard({ children, className = '' }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMove = (event) => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    setTilt({
      x: (0.5 - y) * 9,
      y: (x - 0.5) * 9,
    })
  }

  const resetTilt = () => setTilt({ x: 0, y: 0 })

  return (
    <div
      className={`tilt-card ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      {children}
    </div>
  )
}

export default TiltCard