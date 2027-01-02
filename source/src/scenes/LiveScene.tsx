import { useLayoutEffect, useRef } from 'react'
import { city } from './City'
import { merge } from './Merge'
import { theatre } from './Theatre'
import { desk } from './Desk'
const scenes = [merge, city, theatre, desk]
const descriptions = [
  'Two streams of passing commits converge and reveal a merge conflict.',
  'Bengaluru traffic passes under an elevated highway while a metro train crosses the city.',
  'A theatre fills with reservations until the last seat issues a golden ticket.',
  'An application is scanned, shortlisted and filed in a placement folder.',
]
export function LiveScene({
  index,
  paused,
  active,
}: {
  index: number
  paused: boolean
  active: boolean
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  const painter = useRef<ReturnType<typeof city> | null>(null)
  useLayoutEffect(() => {
    const el = canvas.current!
    if (!active) return
    const c = el.getContext('2d', { alpha: false })!
    const paint = (painter.current ??= scenes[index]())
    const ratio = el.width / 1120
    let last = 0,
      frame = 0,
      visible = true
    const draw = () => {
      c.save()
      c.setTransform(ratio, 0, 0, ratio, el.width / 2, el.height / 2)
      paint(c, elapsed.current)
      c.restore()
    }
    function loop(now: number) {
      if (!visible || document.hidden || paused) return
      if (!last || now - last >= 1000 / 60 - 0.9) {
        if (last) elapsed.current += Math.min(100, now - last) * 0.001
        last = now
        draw()
      }
      frame = requestAnimationFrame(loop)
    }
    const resume = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (visible && !document.hidden && !paused)
        frame = requestAnimationFrame(loop)
    }
    draw()
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      resume()
    })
    observer.observe(el)
    document.addEventListener('visibilitychange', resume)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', resume)
    }
  }, [index, paused, active])
  return (
    <canvas
      width={1512}
      height={1080}
      ref={canvas}
      className="scene"
      data-scene={index}
      role="img"
      aria-label={descriptions[index]}
    />
  )
}
