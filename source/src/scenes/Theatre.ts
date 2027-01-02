import {
  type Context,
  type Painter,
  grad,
  line,
  glow,
  rect,
  disc,
  noise,
  label,
  frac,
  layer,
} from './brush'
import { smooth } from '../gate'
function seat(c: Context, hot: boolean, hero: boolean) {
  const top = hero ? '#fffaba' : hot ? '#fc7d74' : '#967ec9'
  const mid = hero ? '#ffb10a' : hot ? '#db2340' : '#493579'
  const bottom = hero ? '#ab4508' : hot ? '#600e32' : '#1f183d'
  const velvet = grad(c, 0, -63, 0, 16, top, mid, bottom)
  rect(c, -37, -53, 74, 102, 16, '#140921')
  rect(c, -37, -60, 74, 84, 16, velvet)
  rect(c, -32, -55, 64, 72, 14, grad(c, -32, -52, 34, -21, mid, bottom, mid))
  rect(c, -32, -54, 64, 70, 15, grad(c, 0, -61, 0, 15, top, mid, mid, bottom))
  for (let i = -2; i <= 2; i++)
    line(c, '#4c16392c', 2, [i * 11, -20], [i * 12, 9])
  rect(c, -33, 8, 66, 28, 8, grad(c, 0, 7, 0, 38, mid, top, mid, bottom))
  for (let s = -1; s < 2; s += 2) {
    rect(c, s * 38 - 6, -6, 13, 49, 5, '#100d21')
    rect(
      c,
      s * 38 - 6,
      -9,
      13,
      28,
      5,
      grad(c, 0, -9, 0, 18, '#cc879d', '#5a364e', '#3b233f'),
    )
    disc(c, s * 38, 10, 4.5, '#17152c', 4)
  }
}
function ticket(c: Context, t: number) {
  c.save()
  c.rotate(-0.16 + 0.05 * Math.cos(t * 3))
  glow(c, 0, 0, 208, '#ff9e4380')
  c.shadowColor = '#ff9f5a79'
  c.shadowBlur = 26
  rect(
    c,
    -135,
    -62,
    270,
    124,
    12,
    grad(
      c,
      -135,
      -70,
      116,
      70,
      '#fff9ab',
      '#f89828',
      '#ffde71',
      '#fff6ad',
      '#f3a12d',
    ),
  )
  c.shadowBlur = 0
  for (let s = -1; s <= 1; s += 2) {
    disc(c, 135 * s, 0, 10, '#451630')
    line(c, '#a14926', 2, [-112, 47 * s], [50, 47 * s])
  }
  c.setLineDash([7, 5])
  line(c, '#883b1d', 2, [66, -57], [66, 58])
  c.setLineDash([])
  for (let i = 0; i < 24; i++) {
    const w = noise(i) * 4
    rect(c, 80, i * 3.65 - 42, 32, w, 0, '#64231d')
  }
  c.translate(-29, 0)
  label(c, 'ADMIT ONE', -11, 16, '#773124')
  label(c, 'D 07', 31, 40, '#4e1d25')
  c.restore()
}
export function theatre(): Painter {
  const back = layer((c) => {
    c.fillStyle = grad(c, 0, -400, 0, 400, '#090a27', '#3a2049', '#100626')
    c.fillRect(-560, -400, 1120, 800)
    for (let i = -14; i <= 14; i++) {
      const x = i * 41
      rect(
        c,
        x,
        -410,
        42,
        420,
        0,
        grad(c, x, 0, x + 42, 0, '#170f2a', '#832451', '#180923'),
      )
    }
    glow(c, 0, -220, 450, '#e23f5550')
    for (let r = 0; r < 4; r++) {
      const y = -266 + r * 28
      c.beginPath()
      c.moveTo(-560, y - 72)
      c.quadraticCurveTo(0, y + 36, 560, y - 72)
      c.strokeStyle = r === 2 ? '#ffbf85' : '#391434'
      c.lineWidth = r === 2 ? 3 : 18
      c.stroke()
      if (r === 2)
        for (let i = -26; i <= 26; i++) {
          const x = i * 24,
            v = y - 18 - 54 * (x / 560) ** 2
          glow(c, x, v, 20, '#ff6f3d')
          disc(c, x, v, 3, '#fff1af')
        }
    }
  })
  // Reuse the velvet, upholstery seams and cup holders for every row.
  const sprites = Array.from({ length: 3 }, (_, i) => {
    const el = document.createElement('canvas')
    el.width = 192
    el.height = 240
    const b = el.getContext('2d')!
    b.scale(2, 2)
    b.translate(48, 66)
    seat(b, i !== 0, i === 2)
    return el
  })
  const spots = Array.from({ length: 2 }, (_, i) => (i === 0 ? -1 : 1))
  return (c, t) => {
    back(c)
    const beat = t % 8
    const win = smooth(3.3, 3.95, beat) * (1 - smooth(6.6, 7.45, beat))
    for (let i = 0; i < 9; i++) {
      const s = 0.56 + i * 0.107
      for (let j = -13; j <= 13; j++) {
        const x = j * 91 * s
        if (Math.abs(x) > 640) continue
        const y = -137 + i * 33 + 4.4 * i * i - x * x * 0.00023
        const key = noise(i * 172 + j + 26)
        const focus = i === 4 && j === 0
        const lit =
          focus || (beat > key * 3.75 - 0.5 && beat < 6.9 + 0.99 * key)
        const jump =
          smooth(0, 0.45, beat - key * 3.75 + 0.5) *
          (1 - smooth(0.45, 1, beat - key * 3.75 + 0.5))
        const sy = y - s * (focus ? 9 + Math.sin(3 * t) * 4 : 12 * jump)
        if (focus) glow(c, x, sy, 116, '#ffc7358c')
        c.drawImage(
          sprites[focus ? 2 : lit ? 1 : 0],
          x - 48 * s,
          sy - 66 * s,
          s * 96,
          s * 120,
        )
        if (lit && !focus) {
          c.save()
          c.translate(x, sy - 30 * s)
          c.lineCap = 'round'
          c.lineJoin = 'round'
          line(
            c,
            '#ffcab9',
            2 * s,
            [-6 * s, 0],
            [-2 * s, 4 * s],
            [6 * s, -4 * s],
          )
          c.restore()
        }
      }
    }
    c.save()
    c.globalCompositeOperation = 'lighter'
    for (const dir of spots) {
      const x = dir * 340,
        y = -345,
        u = dir * 143 * Math.sin(t * 1.47) * (1 - win),
        v = 81
      c.save()
      c.translate(x, y)
      c.rotate(-Math.atan2(u - x, v - y))
      c.scale(1, Math.hypot(u - x, v - y) / 450)
      c.fillStyle = grad(c, 0, 0, 0, 490, '#ffcd8766', '#ffb48226', '#ff996300')
      c.beginPath()
      c.moveTo(-10, 0)
      c.lineTo(10, 0)
      c.lineTo(98, 480)
      c.lineTo(-98, 480)
      c.fill()
      c.restore()
      glow(c, u, v - 35, 130, '#ffab493d')
    }
    for (let i = 0; i < 95; i++) {
      const x = (noise(i) - 0.5) * 1010 + Math.sin(t + i) * 17
      const y = (frac(noise(i + 31) + t * 0.076) - 0.57) * 680
      disc(c, x, y, noise(i + 4) * 2.4, '#ffc58488')
    }
    c.restore()
    if (win > 0) {
      c.save()
      c.translate(0, 32 - win * 142 + 8 * Math.sin(t * 3))
      c.scale(win, win)
      ticket(c, t)
      c.restore()
    }
  }
}
