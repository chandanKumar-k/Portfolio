import {
  type Painter,
  type Context,
  type Point,
  noise,
  glow,
  disc,
  grad,
  line,
  layer,
  tau,
  frac,
} from './brush'
import { smooth } from '../gate'

function spirit(c: Context, t: number, alarm: number) {
  c.save()
  c.translate(0, -27 + Math.sin(t * 2.7) * 13)
  c.rotate(Math.cos(t * 2) * 0.065)
  const outline = new Path2D()
  outline.moveTo(-88, 84)
  outline.lineTo(-88, -13)
  outline.arc(0, -13, 88, Math.PI, tau)
  outline.lineTo(88, 84)
  for (let i = 0; i < 4; i++) {
    const x = 88 - 44 * i
    const d = 19 * Math.sin(t * 4.4 + i * 2)
    outline.bezierCurveTo(x - 19, 84 + d, x - 18, 47 + d, x - 44, 84)
  }
  c.fillStyle = grad(
    c,
    -60,
    -105,
    80,
    90,
    '#fff',
    '#ccecff',
    '#b8a6ff',
    '#7b39df',
  )
  c.shadowColor = '#a861ff'
  c.shadowBlur = 30
  c.fill(outline)
  c.shadowBlur = 0
  c.strokeStyle = '#f7e5ff'
  c.lineWidth = 3
  c.stroke(outline)
  c.clip(outline)
  glow(c, -42, -61, 106, '#ffffff')
  glow(c, 74, 16, 117, '#ff97efb0')
  c.translate(Math.cos(t * 1.4) * 12, 6)
  for (const s of [-1, 1]) {
    disc(
      c,
      s * 30,
      -12,
      10,
      '#211546',
      16 * Math.min(1, 0.13 + Math.abs(Math.sin(t * 0.93)) * 10),
    )
    disc(c, s * 53, 9, 11, '#ec6ab9a3', 5)
  }
  if (alarm > 0.06) disc(c, 0, 9, 7, '#412560', alarm * 9)
  c.restore()
}
function node(
  c: Context,
  x: number,
  y: number,
  color: string,
  a: number,
  bug = false,
) {
  c.save()
  c.translate(x, y)
  glow(c, 0, 0, 56 + 25 * a, color + '9a')
  disc(c, 0, 0, 23, color)
  disc(c, 0, 0, 20, '#150e32')
  c.lineCap = 'round'
  c.lineJoin = 'round'
  if (bug) {
    line(c, color, 5, [0, -10], [0, 3])
    disc(c, 0, 10, 2.7, color)
  } else line(c, color, 4, [-9, 0], [-2, 7], [10, -6])
  c.restore()
}
export function merge(): Painter {
  const bg = layer((c) => {
    c.fillStyle = grad(
      c,
      0,
      -400,
      0,
      400,
      '#080922',
      '#1d0e45',
      '#2f115d',
      '#090628',
      '#070518',
    )
    c.fillRect(-560, -400, 1120, 800)
    glow(c, -358, 12, 396, '#1970b978')
    glow(c, 258, -10, 430, '#b519ac73')
    for (let i = 0; i < 650; i++)
      disc(
        c,
        noise(i) * 1110 - 555,
        noise(i * 17) * 650 - 400,
        noise(i * 5) ** 4 * 1.6 + 0.24,
        '#e7ccff99',
      )
    // Two vanishing planes meet behind the merge point.
    for (let i = -22; i <= 22; i++)
      line(c, '#c1a7ff35', 1, [i * 15, 92], [i * 115, 425])
    glow(c, 0, 90, 300, '#a662fe77')
  })
  return (c, t) => {
    bg(c)
    for (let j = 0; j < 20; j++) {
      const y = 92 + 300 * frac(j / 20 + t * 0.086) ** 3
      line(c, '#9061ff47', 1, [-560, y], [560, y])
    }
    const m = frac(t / 4.7)
    const alarm = smooth(0.62, 0.73, m) * (1 - smooth(0.88, 1, m))
    // Passing commits travel on independent splines. At the common ancestor
    // the paths split, then roll together on the right for a trial merge.
    c.save()
    c.globalCompositeOperation = 'lighter'
    for (const s of [-1, 1]) {
      const hue = s === 1 ? '#ec56c6' : '#39aff5'
      function sample(u: number, i: number): Point {
        const x = (u - 0.5) * 1140
        const v = 1 - smooth(136, 255, Math.abs(x))
        const a = u * 10 - i * 0.28 - t * 1.86
        const amp =
          (8 + v * 24) *
          (0.12 +
            0.88 *
              smooth(
                0,
                62,
                Math.min(Math.abs(Math.abs(x) - 255), Math.abs(x + 136)),
              ))
        return [
          x,
          3 +
            v * (s * 142 + 9 * Math.cos(u * 9 + t)) +
            amp * Math.sin(a) +
            5 * Math.sin(u * 9 + t * 2 + i),
        ]
      }
      for (let j = 0; j < 26; j++) {
        const points = Array.from({ length: 99 }, (_, k) => sample(k / 98, j))
        line(
          c,
          hue + (j % 5 === 1 ? '88' : '3a'),
          j % 5 === 1 ? 1.9 : 1,
          ...points,
        )
        const p = frac(t * 0.22 + noise(j) * 1.25)
        const [x, y] = sample(p, j)
        line(c, '#ffddff9d', 2, [x, y], sample(p - 0.017, j))
        disc(c, x, y, 1.5 + noise(j + 9) * 2, '#ffffff')
        if (j % 4 === 0) glow(c, x, y, 18, hue + 'c9')
      }
    }
    c.restore()
    for (const s of [-1, 1]) {
      const y = 3 + s * 142 + 9 * Math.cos((0.5 - 136 / 1140) * 9 + t)
      node(
        c,
        -136,
        y,
        s === 1 ? '#ff96dd' : '#72ebff',
        Math.cos(t * 4) * 0.45 + 0.54,
      )
    }
    spirit(c, t, alarm)
    if (alarm > 0.1) {
      c.save()
      c.globalAlpha = alarm
      for (let i = 0; i < 36; i++) {
        const a = i * 2.399,
          n = 36 + frac(m * 3 + noise(i)) * 98
        disc(c, 255 + n * Math.cos(a), n * Math.sin(a), 2.4, '#ffad7a')
      }
      c.restore()
    }
    node(c, 255, 0, alarm > 0.2 ? '#ff836f' : '#e3cdff', alarm, alarm > 0.2)
    node(c, -255, 0, '#d7edff', 0.3)
  }
}
