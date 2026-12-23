import { useEffect, useState } from 'react'

function CustomCursor() {
  const [cursor, setCursor] = useState({ x: -100, y: -100 })
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    if (!media.matches || reducedMotion.matches) return

    const move = (event) => {
      setCursor({ x: event.clientX, y: event.clientY })
      setVisible(true)

      const target = event.target
      setHovering(
        Boolean(
          target.closest(
            'a, button, input, textarea, select, [role="button"]'
          )
        )
      )
    }

    const leave = () => setVisible(false)

    window.addEventListener('mousemove', move, { passive: true })
    document.addEventListener('mouseleave', leave)

    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <div
      className={`custom-cursor ${visible ? 'cursor-visible' : ''} ${
        hovering ? 'cursor-hovering' : ''
      }`}
      style={{
        left: cursor.x,
        top: cursor.y,
      }}
      aria-hidden="true"
    />
  )
}

export default CustomCursor