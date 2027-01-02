import {
  type Context,
  type Painter,
  noise,
  frac,
  rect,
  glow,
  line,
  poly,
  disc,
  grad,
  label,
  layer,
} from './brush'
import { smooth } from '../gate'
function folder(c: Context, front: boolean) {
  c.save()
  c.shadowColor = '#25125155'
  c.shadowBlur = 22
  c.shadowOffsetY = 12
  if (!front) {
    rect(c, -209, -104, 418, 297, 22, '#233695')
    rect(c, -209, -133, 162, 74, 20, '#233695')
    c.shadowBlur = 0
    c.shadowOffsetY = 0
    rect(c, -209, -109, 418, 290, 22, '#304ece')
    rect(c, -209, -138, 162, 57, 20, '#304ece')
    rect(c, -179, -124, 97, 6, 4, '#9fc3fe')
  } else {
    const path = new Path2D(
      'M-214 3 Q-218 -24 -190 -24 L-53 -24 Q-36 -24 -24 -38 L-7 -55 Q5 -67 24 -67 L198 -67 Q224 -67 220 -40 L199 171 Q196 196 173 196 L-176 196 Q-199 196 -201 173 Z',
    )
    c.fillStyle = grad(c, -136, -65, 1, 200, '#92e7ff', '#5083ff', '#4050e1')
    c.fill(path)
    c.shadowBlur = 0
    c.shadowOffsetY = 0
    c.lineWidth = 4
    c.strokeStyle = '#c8faffc7'
    c.stroke(path)
    c.translate(0, 75)
    c.scale(0.85, 0.85)
    rect(c, -26, -35, 52, 47, 9, '#daf9ff')
    rect(c, -18, -27, 36, 44, 4, '#5778ef')
    rect(c, -60, -17, 120, 75, 12, '#e6f5ff')
    line(c, '#5778ef', 4, [-60, 6], [0, 21], [60, 6])
    rect(c, -7, 10, 14, 19, 3, '#5778ef')
  }
  c.restore()
}
function paper(c: Context, key: number, phase: number) {
  c.save()
  c.shadowColor = '#25246855'
  c.shadowBlur = 22
  c.shadowOffsetY = 7
  rect(
    c,
    -146,
    -160,
    292,
    320,
    12,
    grad(c, 0, -160, 0, 130, '#fffef7', '#fffaf0', '#e8e2d9'),
  )
  c.shadowBlur = 0
  c.shadowOffsetY = 0
  const col = ['#ff804a', '#01ab9b', '#8762e9', '#f4a23f'][key % 4]
  disc(c, -87, -94, 32, col)
  disc(c, -87, -101, 10, '#fffaf0')
  disc(c, -87, -77, 18, '#fffaf0', 10)
  rect(c, -37, -112, 100 + 42 * noise(key), 12, 6, '#2e3367')
  rect(c, -37, -88, 86, 8, 4, '#939ab0')
  for (let i = 0; i < 6; i++)
    rect(c, -113, -40 + i * 24, 180 + noise(i + key) * 45, 7, 4, '#a1abc9')
  const scan = smooth(0.05, 0.51, phase) * (1 - smooth(0.51, 0.65, phase))
  if (scan > 0) {
    const y = -155 + smooth(0.06, 0.57, phase) * 189
    c.fillStyle = grad(c, 0, y - 60, 0, y, '#49b9ff00', '#3acbff85')
    c.fillRect(-148, y - 60, 296, 60)
    rect(c, -149, y - 1, 298, 4, 2, '#36dfff')
  }
  const stamp = smooth(0.53, 0.63, phase)
  if (stamp > 0) {
    c.save()
    c.translate(54, -29)
    c.rotate(-0.22)
    const size = 1 + 1.45 * (1 - stamp) + 0.1 * Math.sin(stamp * Math.PI)
    c.scale(size, size)
    c.globalAlpha = stamp
    rect(c, -82, -24, 164, 48, 8, '#00866b')
    rect(c, -78, -20, 156, 40, 4, '#e4fff3')
    label(c, 'SHORTLISTED', 7, 20, '#00866b')
    c.restore()
  }
  c.restore()
}
export function desk(): Painter {
  const bg = layer((c) => {
    c.fillStyle = grad(
      c,
      -450,
      -360,
      430,
      425,
      '#ff8d53',
      '#ffd58b',
      '#ffac67',
      '#ff7a51',
    )
    c.fillRect(-560, -400, 1120, 800)
    glow(c, 180, -140, 394, '#fff6bb95')
    c.strokeStyle = '#fff5be98'
    c.setLineDash([9, 11])
    c.lineWidth = 3
    c.stroke(
      new Path2D(
        'M-600 66C-220 227 -461 -390 -295 -257 S-602 -98 -306 37 S475 224 384 -3 S225 287 604 81',
      ),
    )
    for (let i = 0; i < 120; i++) {
      const u = (noise(i) - 0.5) * 1100,
        v = (noise(i + 37) - 0.5) * 810
      disc(c, u, v, noise(i + 3) * 3, '#fff6bf9e')
    }
  })
  return (c, t) => {
    bg(c)
    const ph = frac(t / 5.5)
    const key = Math.floor(t / 5.5)
    disc(c, 0, 253, 180 + 5 * Math.cos(2 * t), '#a8434228', 16)
    c.save()
    c.translate(0, 36 + 7 * Math.cos(t * 1.7))
    c.scale(0.926, 0.926)
    c.rotate(-0.055 + 0.024 * Math.sin(t * 1.8))
    folder(c, false)
    for (const s of [-1, 1]) {
      c.save()
      c.translate(s * 22, -49 + Math.cos(t + s) * 6)
      c.rotate(s * 0.145)
      paper(c, key + 2 + s, 0)
      c.restore()
    }
    const arrival = smooth(0, 0.225, ph)
    const fly = smooth(0.784, 0.992, ph)
    const read = smooth(0.217, 0.376, ph)
    c.save()
    c.translate(
      -810 * (1 - arrival) + 800 * fly,
      -59 - 98 * read - 174 * (1 - arrival) - 297 * fly,
    )
    c.rotate(-0.62 * (1 - arrival) + fly * 0.74)
    paper(c, key, ph)
    c.restore()
    folder(c, true)
    c.restore()
    for (let i = 0; i < 2; i++) {
      const u = frac(t * 0.2 + i * 0.5)
      c.save()
      c.translate(
        870 * u - 450,
        122 * Math.cos(u * 6.28 + t * 0.2) + (i === 0 ? 90 : -109),
      )
      c.rotate(-0.36 + Math.sin(u * 5) * 0.37)
      c.scale(i === 0 ? 1.18 : 0.82, i === 0 ? 1.18 : 0.82)
      if (Math.abs(u - 0.5) > 0.29) {
        c.globalAlpha = smooth(0.29, 0.36, Math.abs(u - 0.5))
        poly(c, '#fffcf0', [-58, -27], [61, -32], [-20, 1])
        poly(c, '#aca6db', [-20, 1], [61, -32], [-17, 31])
        poly(c, '#6664ba', [-9, 9], [-17, 31], [61, -32])
        poly(c, '#fff', [-9, 9], [61, -32], [4, 42])
      }
      c.restore()
    }
    const approved = smooth(0.53, 0.6, ph) * (1 - smooth(0.79, 0.93, ph))
    if (approved) {
      c.save()
      c.translate(190, 48 - 39 * approved)
      c.scale(approved, approved)
      disc(c, 0, 5, 53, '#147268')
      disc(c, 0, 0, 53, '#f1fff8')
      disc(c, 0, 0, 47, '#06bf94')
      c.lineCap = 'round'
      c.lineJoin = 'round'
      line(c, '#ffffff', 11, [-21, 0], [-5, 17], [24, -16])
      c.restore()
      for (let i = 0; i < 36; i++) {
        const a = 2.399 * i
        const dist = (ph - 0.53) * 1031 + 60 + noise(i + 21) * 128
        c.save()
        c.translate(Math.sin(a) * dist, Math.cos(a) * dist + 130 * (ph - 0.52))
        c.rotate(6 * t + i)
        c.globalAlpha = approved
        rect(
          c,
          -5,
          -10,
          10,
          19,
          1,
          ['#fff4bb', '#ff7350', '#13b8a0', '#3c64f2'][i % 4],
        )
        c.restore()
      }
    }
  }
}
