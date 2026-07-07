import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0
    const move = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = `${mouseX}px`
        dotRef.current.style.top = `${mouseY}px`
      }
    }
    window.addEventListener('mousemove', move)

    let raf
    const animate = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`
        ringRef.current.style.top = `${ringY}px`
      }
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    const interactive = 'a, button, input, textarea, [data-cursor-hover]'
    const onOver = (e) => { if (e.target.closest(interactive)) setHovering(true) }
    const onOut = (e) => { if (e.target.closest(interactive)) setHovering(false) }
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div
        ref={ringRef}
        className="cursor-ring hidden md:block"
        style={{
          width: hovering ? 52 : 32,
          height: hovering ? 52 : 32,
          background: hovering ? 'rgba(139,92,246,0.12)' : 'transparent',
          borderColor: hovering ? 'rgba(34,211,238,0.8)' : 'rgba(139,92,246,0.6)',
        }}
      />
    </>
  )
}
