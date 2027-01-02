import { useEffect, useRef, useState } from 'react'
import { Github, Mail, Linkedin, Orbit, MapPin } from 'lucide-react'
import Water from './Water'
import { orbitalFlight } from './scenes/Orbit'
import { camera, gate, mix, smooth } from './gate'
import { home } from './demos'

type Props = {
  night: boolean
  phase: 'home' | 'enter' | 'exit' | 'work'
  enter: () => void
  finish: (inWork: boolean) => void
  project: number
  email: string
  linkedin: string
}
function Clock() {
  const [date, time] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => time(new Date()), 15000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="clock">
      <MapPin size={17} /> Bengaluru, IN <span />
      <time>
        {date.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })}{' '}
        IST
      </time>
    </div>
  )
}
function Flock() {
  return (
    <div className="flock" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg viewBox="0 0 32 20" key={i}>
          <path d="M0 3Q9 1 16 11 Q23 0 32 2Q24 3 16 16Q9 5 0 3Z" />
        </svg>
      ))}
    </div>
  )
}

export function Horizon({
  phase,
  enter,
  finish,
  project,
  night,
  email,
  linkedin,
}: Props) {
  const root = useRef<HTMLElement>(null),
    plate = useRef<HTMLDivElement>(null),
    canvas = useRef<HTMLCanvasElement>(null),
    vision = useRef<HTMLDivElement>(null),
    film = useRef<HTMLCanvasElement>(null),
    headline = useRef<HTMLDivElement>(null),
    bottom = useRef<HTMLDivElement>(null),
    lens = useRef<HTMLDivElement>(null),
    sky = useRef<HTMLDivElement>(null)
  const hot = useRef(false),
    clock = useRef(0)
  const isHome = phase === 'home',
    hide = phase === 'work'
  const [portrait, resize] = useState(
    () => matchMedia('(max-aspect-ratio: 4/5)').matches,
  )
  useEffect(() => {
    const media = matchMedia('(max-aspect-ratio: 4/5)')
    const changed = () => resize(media.matches)
    media.addEventListener('change', changed)
    return () => media.removeEventListener('change', changed)
  }, [])
  const suffix = portrait ? '-mobile.webp' : '.webp'
  const go = useRef(enter),
    complete = useRef(finish),
    dark = useRef(night)
  go.current = enter
  complete.current = finish
  dark.current = night
  // Wheel, keyboard and swipe use the same film as a click. Regular page scrolling
  // resumes immediately after arrival. No wheel or touch events are cancelled.
  useEffect(() => {
    if (!isHome) return
    const ready = () => !document.querySelector('nav.opened,dialog[open]')
    let sx = 0,
      sy = 0
    function wheel(e: WheelEvent) {
      if (ready() && !e.ctrlKey && e.deltaY > 4) go.current()
    }
    function touch(e: TouchEvent) {
      sy = e.touches[0].clientY
      sx = e.touches[0].clientX
    }
    function release(e: TouchEvent) {
      const point = e.changedTouches[0]
      if (
        ready() &&
        sy - point.clientY > 42 &&
        sy - point.clientY > Math.abs(point.clientX - sx)
      )
        go.current()
    }
    function key(e: KeyboardEvent) {
      if (!ready() || e.ctrlKey || e.altKey || e.metaKey) return
      if (
        ['ArrowDown', 'PageDown'].includes(e.key) ||
        (e.key === ' ' && e.target === document.body)
      ) {
        e.preventDefault()
        go.current()
      }
    }
    window.addEventListener('wheel', wheel, { passive: true })
    window.addEventListener('keydown', key)
    window.addEventListener('touchstart', touch, { passive: true })
    window.addEventListener('touchend', release, { passive: true })
    return () => {
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('keydown', key)
      window.removeEventListener('touchstart', touch)
      window.removeEventListener('touchend', release)
    }
  }, [isHome])
  useEffect(() => {
    if (hide) return
    const element = root.current!,
      can = canvas.current!,
      c = can.getContext('2d')!
    const view = vision.current!,
      photo = plate.current!,
      iris = lens.current!
    const screen = film.current!
    const lensContext = screen.getContext('2d')!
    const scene = document.querySelector<HTMLCanvasElement>(
      '#slide-window [data-scene="' + project + '"]',
    )!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let w = 1,
      h = 1,
      frame = 0,
      last = -100,
      origin = 0
    let mx = 0,
      my = 0,
      px = 0,
      py = 0,
      hover = 0
    let target: DOMRect
    const fit = () => {
      w = element.clientWidth
      h = element.clientHeight
      const d = Math.min(2, devicePixelRatio)
      can.width = w * d
      can.height = h * d
      c.setTransform(d, 0, 0, d, 0, 0)
      if (!isHome) {
        screen.width = Math.round(w * Math.min(1.5, d))
        screen.height = Math.round(h * Math.min(1.5, d))
      }
      target = document.querySelector('#slide-window')!.getBoundingClientRect()
      last = -100
    }
    const move = (e: PointerEvent) => {
      mx = e.clientX / w - 0.5
      my = e.clientY / h - 0.5
    }
    const skip = (e: KeyboardEvent) => {
      if (!isHome && e.key === 'Escape') complete.current(phase === 'enter')
    }
    function tick(now: number) {
      if (!element.isConnected) return
      if (!(w && h)) {
        fit()
        frame = requestAnimationFrame(tick)
        return
      }
      if (!origin) origin = now
      if (isHome && now - last < (motion.matches ? 200 : 24)) {
        frame = requestAnimationFrame(tick)
        return
      }
      const elapsed = now - origin
      // Keep the original 2.23 s camera curve for the entire lake approach.
      // Hold at full aperture for a separate orbital pass, then land on the
      // running gallery canvas. The return flight is deliberately quicker.
      const duration = phase === 'exit' ? 1850 : 4100
      const progress = motion.matches ? 1 : Math.min(1, elapsed / duration)
      const playhead = isHome
        ? 0
        : (phase === 'exit' ? 1 - progress : progress) * 4100
      const t =
        playhead < 1650
          ? playhead / 2230
          : 0.74 + 0.26 * Math.max(0, (playhead - 3150) / 950)
      const q = Math.max(0, Math.min(1, (playhead - 700) / 2530))
      const dt = Math.min(48, now - last)
      last = now
      if (!motion.matches) clock.current += dt * 0.001
      const life = clock.current
      const cam = camera(w, h, t)
      const { cx, cy, scale, r } = cam
      px += (mx - px) * 0.075
      py += (my - py) * 0.075
      hover += ((hot.current ? 1 : 0) - hover) * 0.08
      const fade = 1 - smooth(0.015, 0.235, t)
      const k = 1 + 0.43 * (Math.pow(scale, 1.04) - 1)
      const dx = motion.matches
        ? 0
        : fade * (px * Math.min(9, w * 0.01) + Math.sin(life * 0.41) * 1.12)
      const dy = motion.matches ? 0 : fade * py * 5
      const plateH = portrait ? 1.16 : 1
      photo.style.transformOrigin =
        '50% ' + 100 * (1 - (0.245 + cam.rad / h) / plateH) + '%'
      photo.style.transform =
        'translate3d(' +
        dx +
        'px,' +
        (dy + cy - (0.755 * h - cam.rad)) +
        'px,0) scale(' +
        k * 1.016 +
        ')'
      headline.current!.style.opacity = bottom.current!.style.opacity =
        String(fade)
      headline.current!.style.transform =
        'translate3d(0,' +
        (fade - 1) * h * 0.075 +
        'px,0) scale(' +
        (1 + (1 - fade) * 0.12) +
        ')'
      bottom.current!.style.transform = 'translateY(' + (1 - fade) * 55 + 'px)'
      sky.current!.style.opacity = String(1 - smooth(0.6, 0.7, t))
      const dock = 1 - Math.pow(1 - smooth(0.74, 1, t), 1.45)
      const aperture =
        r * smooth(0.1, 0.35, t) +
        smooth(0.6, 0.68, t) * Math.max(0, Math.hypot(w, h) * 0.52 - r)
      iris.style.clipPath =
        t > 0.68
          ? 'none'
          : 'circle(' + aperture + 'px at ' + cx + 'px ' + cy + 'px)'
      iris.style.opacity = String(smooth(0.1, 0.34, t))
      view.style.width = mix(w, target.width, dock) + 'px'
      view.style.height = mix(h, target.height, dock) + 'px'
      view.style.transform =
        'translate3d(' +
        target.left * dock +
        'px,' +
        target.top * dock +
        'px,0)'
      view.style.borderRadius = 22 * dock + 'px'
      if (!isHome && t > 0.09) {
        const cw = mix(w, target.width, dock),
          ch = mix(h, target.height, dock)
        const ctx = lensContext
        ctx.setTransform(screen.width / cw, 0, 0, screen.height / ch, 0, 0)
        const open = smooth(0.798, 0.999, q)
        if (open < 1) orbitalFlight(ctx, cw, ch, q, dark.current)
        if (open > 0) {
          ctx.save()
          const cy = ch * (0.65 + 0.045 * q - 0.16 * smooth(0.67, 0.995, q))
          const radius = Math.hypot(cw * 0.5, Math.max(cy, ch - cy)) * open
          if (open < 1) {
            ctx.beginPath()
            ctx.arc(cw * 0.5, cy, radius, 0, Math.PI * 2)
            ctx.clip()
          }
          const scale =
            Math.max(cw / scene.width, ch / scene.height) *
            (1 + 0.13 * (1 - dock))
          const iw = scene.width * scale,
            ih = scene.height * scale
          ctx.drawImage(scene, (cw - iw) / 2, (ch - ih) / 2, iw, ih)
          ctx.restore()
          if (open < 1) {
            ctx.save()
            ctx.beginPath()
            ctx.arc(cw * 0.5, cy, radius, 0, Math.PI * 2)
            ctx.strokeStyle = '#fff4d7'
            ctx.lineWidth = 4 * (1 - open) + 1
            ctx.shadowBlur = 24
            ctx.shadowColor = '#ffd586'
            ctx.stroke()
            ctx.restore()
          }
        }
      }
      if (!isHome)
        document.documentElement.style.setProperty(
          '--travel',
          String(smooth(0.74, 0.985, t)),
        )
      gate(
        c,
        w,
        h,
        cam,
        life,
        t,
        dark.current,
        motion.matches ? 0 : hover,
        motion.matches ? 0 : px,
        motion.matches ? 0 : py,
      )
      if (!isHome && progress === 1) {
        complete.current(phase === 'enter')
        return
      }
      frame = requestAnimationFrame(tick)
    }
    fit()
    window.addEventListener('resize', fit)
    window.addEventListener('pointermove', move)
    window.addEventListener('keydown', skip)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', fit)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('keydown', skip)
    }
  }, [phase, hide, isHome, portrait, project])
  const hoverOn = () => {
      hot.current = true
    },
    hoverOff = () => {
      hot.current = false
    }
  return (
    <section
      id="home"
      aria-labelledby="heroTitle"
      className={'horizon ' + phase}
      ref={root}
      hidden={hide}
      inert={!isHome}
    >
      <div className="sky" ref={sky} aria-hidden="true">
        <div className="plate" ref={plate}>
          <img
            className="daylight"
            alt=""
            src={'./day' + suffix}
            fetchPriority={night ? 'low' : 'high'}
          />
          <img
            className="moonlight"
            alt=""
            src={'./night' + suffix}
            fetchPriority={night ? 'high' : 'low'}
          />
          <Water
            key={String(night)}
            portrait={portrait}
            night={night}
            live={!hide}
          />
          <Flock />
        </div>
        <div className="shade" />
      </div>
      <div className="iris" ref={lens} aria-hidden="true">
        <div className="vision" ref={vision}>
          <canvas ref={film} />
        </div>
      </div>
      <canvas ref={canvas} className="gate" aria-hidden="true" />
      <button
        onClick={enter}
        className="through"
        aria-label="Travel through the portal to selected work"
        tabIndex={-1}
        onPointerEnter={hoverOn}
        onPointerLeave={hoverOff}
      />
      <div className="headcopy" ref={headline}>
        <p className="kicker">Software engineer</p>
        <h1 id="heroTitle" aria-label="Chandan Kumar K">
          {['Chandan', 'Kumar', 'K'].map((s, i) => (
            <span key={s}>
              <span style={{ animationDelay: 0.08 + i * 0.085 + 's' }}>
                {s}
              </span>
              {i === 2 ? '' : ' '}
            </span>
          ))}
        </h1>
        <div className="cta">
          <button
            onClick={enter}
            onPointerEnter={hoverOn}
            onPointerLeave={hoverOff}
            className="enterButton"
          >
            <Orbit strokeWidth={1.6} />
            Enter portfolio
          </button>
        </div>
      </div>
      <div className="floor" ref={bottom}>
        <Clock />
        <button
          className="scroll"
          aria-label="Scroll to explore"
          onClick={enter}
        >
          <span className="mouse" />
          <span>Scroll to explore</span>
        </button>
        <div className="icons">
          <a href={home} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github />
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>
          <a href={'mailto:' + email} aria-label="Send email">
            <Mail />
          </a>
        </div>
      </div>
    </section>
  )
}
