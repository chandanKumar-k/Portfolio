import { smooth } from '../gate'
import { type Context, frac, noise, tau, grad, glow, disc, line } from './brush'

// Particle depth is measured along the camera path. The image plane and the
// projected horizon both move toward the viewer on the final approach.
const stars = Array.from({ length: 550 }, (_, i) => ({
  x: noise(i * 71 + 4) - 0.5,
  y: noise(i * -23) - 0.5,
  z: noise(i * 21 + 5),
  brightness: noise(i + 8),
}))
const lights = Array.from({ length: 1900 }, (_, i) => ({
  x: noise(i * 41) * 2 - 1,
  depth: noise(i + 4) ** 2,
  phase: noise(i * 34),
}))
export function orbitalFlight(
  c: Context,
  w: number,
  h: number,
  q: number,
  night: boolean,
) {
  const depart = smooth(0.67, 0.995, q)
  const zoom = 1 + 0.24 * q + depart * 1.35
  const f = Math.min(w, h * 1.35)
  const x = w * 0.5,
    horizon = h * (0.65 + 0.045 * q - 0.16 * depart)
  const accent = night ? '#a4edff' : '#ffd7a1'
  c.fillStyle = grad(
    c,
    0,
    0,
    0,
    horizon,
    '#030717',
    '#0a1632',
    '#16285c',
    '#644c89',
  )
  c.fillRect(0, 0, w, h)
  c.save()
  c.translate(x, horizon)
  c.scale(1, 0.67)
  glow(c, 0, 0, f * 0.95, '#7469f07a')
  glow(c, 0, 0, f * 0.48, night ? '#41b0efcc' : '#ff9957b5')
  c.restore()
  c.save()
  c.translate(x, horizon)
  const R = Math.max(w * 1.02, h * 0.94) * zoom
  // Night side and sunlit atmosphere
  c.beginPath()
  c.arc(0, R, R, 0, tau)
  c.fillStyle = grad(
    c,
    0,
    0,
    0,
    h * 0.38,
    '#5964b4',
    '#273871',
    '#0a1735',
    '#030914',
  )
  c.fill()
  c.save()
  c.clip()
  for (const l of lights) {
    const r = l.depth
    const sx = l.x * w * 0.67 * (1 + 0.2 * q + r * 0.18)
    const sy =
      R - Math.sqrt(Math.max(0, R * R - sx * sx)) + 3 + r * h * 0.52 * zoom
    const power =
      Math.cos(l.x * 37 + q + l.depth * 6) + Math.cos(l.depth * 62 + 5 * l.x)
    if (power < 0.13) continue
    c.fillStyle = l.phase > 0.5 ? accent : '#83cfff'
    c.globalAlpha = (1 - r) * (0.25 + 0.55 * l.phase)
    const sz = Math.min(4, 0.7 + r * 2.5) * zoom
    c.fillRect(sx, sy, sz * 1.8, sz * 0.7)
  }
  c.restore()
  for (const [size, alpha] of [
    [66, 0.06],
    [32, 0.1],
    [14, 0.17],
    [6, 0.35],
    [1.6, 1],
  ]) {
    c.beginPath()
    c.arc(0, R, R, Math.PI, 2 * Math.PI)
    c.globalAlpha = alpha
    c.strokeStyle = '#b7ebff'
    c.lineWidth = size
    c.stroke()
  }
  c.globalAlpha = 1
  c.globalCompositeOperation = 'lighter'
  glow(c, 0, 0, f * 0.185, accent + '94')
  glow(c, 0, 0, f * 0.072, accent)
  c.save()
  c.scale(1, 0.07)
  glow(c, 0, 0, f * 0.55, accent + '88')
  c.restore()
  disc(c, 0, 0, f * 0.015, '#fff', f * 0.004)
  c.restore()
  c.save()
  c.translate(x, h * 0.49)
  for (const a of stars) {
    const z = 0.035 + frac(a.z - 0.32 * q - depart * 0.2)
    const u = (a.x * w * 0.86) / z,
      v = (a.y * h * 0.95) / z
    if (
      Math.abs(u) > w * 0.51 ||
      Math.abs(v) > h * 0.51 ||
      v > horizon - h * 0.49
    )
      continue
    const streak =
      (0.04 * (1 - smooth(0.08, 0.4, q)) + 0.001 + depart * 0.18) / z
    c.globalAlpha = a.brightness * 0.74 + 0.23
    line(
      c,
      '#ddebff',
      Math.min(2, 0.4 + 0.35 / z),
      [u, v],
      [u * (1 + streak), v * (1 + streak)],
    )
  }
  c.globalAlpha = 1
  c.scale(zoom, zoom)
  for (let i = 0; i < 3; i++) {
    c.save()
    c.rotate([-0.25, 0.2, -0.095][i] + 0.08 * q)
    c.scale(1, [0.34, 0.4, 0.53][i])
    const r = f * (0.446 + i * 0.077)
    const a = (i === 1 ? -1 : 1) * (q * 2.9 + i * 2.05 + 0.2)
    c.lineWidth = 1
    c.strokeStyle = '#d6ebff48'
    c.beginPath()
    c.arc(0, 0, r, 0, tau)
    c.stroke()
    for (let j = 0; j < 28; j++) {
      c.globalAlpha = (1 - j / 28) * 0.85
      c.beginPath()
      c.arc(0, 0, r, a - 0.031 * (j + 1), a - 0.03 * j)
      c.lineWidth = 2
      c.strokeStyle = i === 1 ? accent : '#c8f0ff'
      c.stroke()
    }
    c.globalAlpha = 1
    c.translate(r * Math.cos(a), r * Math.sin(a))
    c.scale(1, 2.3)
    glow(c, 0, 0, 21, i === 1 ? accent : '#76baff')
    disc(c, 0, 0, 3, '#ffffff')
    c.restore()
  }
  c.restore()
  const alpha = smooth(0.17, 0.41, q) * (1 - smooth(0.68, 0.87, q))
  if (alpha) {
    c.save()
    c.globalAlpha = alpha
    c.translate(x, h * 0.495 + f * 0.05 * (1 - alpha))
    const size = Math.min(f * 0.101, 135) * (1 + 0.13 * q + depart * 0.25)
    c.font = '530 ' + size + 'px "Inter Variable",sans-serif'
    c.letterSpacing = (-0.063 + 0.093 * (1 - alpha)) * size + 'px'
    c.fillStyle = '#fff'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.shadowBlur = 25
    c.shadowColor = '#132357'
    c.fillText('Selected work', 0, 0)
    c.restore()
  }
}
