import {
  type Context,
  type Point,
  type Paint,
  type Painter,
  layer,
  disc,
  grad,
  line,
  glow,
  noise,
  poly,
  frac,
  tau,
} from './brush'

// Axonometric world. Two road levels let the traffic cross without collisions.
// The purple metro runs on its own viaduct behind the flyover.
const P = (x: number, y: number, z = 0): Point => [
  x - y,
  (x + y) * 0.545 - z + 46,
]
function tile(
  c: Context,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  color: Paint,
) {
  poly(c, color, P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z))
}
function brick(
  c: Context,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  top: Paint,
  left: Paint = '#525276',
  right: Paint = '#9a8ba4',
) {
  const e = z + h
  poly(
    c,
    left,
    P(x, y + d, z),
    P(x, y + d, e),
    P(x + w, y + d, e),
    P(x + w, y + d, z),
  )
  poly(
    c,
    right,
    P(x + w, y, z),
    P(x + w, y + d, z),
    P(x + w, y + d, e),
    P(x + w, y, e),
  )
  tile(c, x, y, e, w, d, top)
}
function tower(
  c: Context,
  x: number,
  y: number,
  w: number,
  d: number,
  h: number,
  id: number,
) {
  const concrete = id % 3 === 0
  const top = h + 4
  const v = P(x + w, y + d)[1]
  const side = grad(
    c,
    0,
    v - top,
    0,
    v,
    concrete ? '#9f8ca9' : '#46446e',
    '#302f59',
    '#29254b',
  )
  const lit = grad(
    c,
    0,
    v - top - d * 0.5,
    0,
    v,
    concrete ? '#ffcd9a' : '#e99991',
    concrete ? '#c28587' : '#9a7195',
    '#494263',
  )
  tile(c, x - 30, y, 3, w + 32, d + 40, '#181b443d')
  brick(c, x, y, 4, w, d, h, '#ebae94', side, lit)
  for (let j = 0; j < h - 12; j += 12) {
    for (let k = 2; k < w - 5; k += 9) {
      const a = top - j - 5
      const col =
        noise(id + j * 41 + k) > 0.69
          ? noise(k + j) > 0.53
            ? '#ffaf69'
            : '#ffde9d'
          : '#1e284d'
      line(c, col, 6, P(x + k, y + d, a), P(x + k + 6, y + d, a))
    }
    for (let k = 2; k < d - 5; k += 9) {
      const col = noise(id + k - j * 12) > 0.62 ? '#ffd491' : '#654e71'
      line(
        c,
        col,
        6,
        P(x + w, y + k, top - j - 5),
        P(x + w, y + k + 6, top - j - 5),
      )
    }
  }
  if (!concrete)
    for (let k = 0; k < w; k += 18)
      line(c, '#ad92b048', 2, P(x + k, y + d, top), P(x + k, y + d, 4))
  brick(c, x - 1, y - 1, top, w + 2, d + 2, 3, '#ffd1a2', '#675475', '#9e6c77')
  tile(c, x + 3, y + 3, top + 3, w - 6, d - 6, '#ae8995')
  brick(
    c,
    x + 6,
    y + 8,
    top + 3,
    w * 0.4,
    d * 0.4,
    10,
    '#ffcc96',
    '#675574',
    '#a2626d',
  )
  for (let k = 0; k < 3; k++)
    brick(
      c,
      x + w - 16,
      y + 5 + k * 12,
      top + 3,
      9,
      9,
      6,
      '#ffdfb2',
      '#836076',
      '#b66f79',
    )
  if (h > 102) {
    const A = P(x + 15, y + 15, top + 15)
    line(c, '#704667', 2, A, [A[0], A[1] - 29])
    disc(c, A[0], A[1] - 29, 2, '#fff4dd')
    glow(c, A[0], A[1] - 29, 8, '#ff6955')
  }
}
function tree(c: Context, x: number, y: number, s = 1) {
  const [u, v] = P(x, y, 4)
  disc(c, u - 4 * s, v, 15 * s, '#13204060', 6 * s)
  line(c, '#352a4a', 3 * s, [u, v], [u, v - 21 * s])
  const r = 12 * s
  const g = c.createRadialGradient(
    u + r * 0.68,
    v - r * 2.6,
    0,
    u,
    v - 1.85 * r,
    r * 1.2,
  )
  const orange = noise(x + y) > 0.79
  g.addColorStop(0, orange ? '#ffb854' : '#a7c878')
  g.addColorStop(0.44, orange ? '#e46e41' : '#478879')
  g.addColorStop(1, orange ? '#97414e' : '#18435a')
  disc(c, u, v - r * 2, r, g, 1.28 * r)
  disc(c, u - r * 0.54, v - r * 1.71, r * 0.7, g)
}
function block(c: Context, x: number, y: number, id: number) {
  const w = 163,
    d = 157
  brick(c, x, y, 0, w, d, 4, '#958397', '#474468', '#f3b286')
  tile(c, x + 5, y + 6, 4, w - 11, d - 12, '#487171')
  for (const [dx, dy, i] of [
    [8, 8, 0],
    [85, 8, 1],
    [8, 84, 2],
    [85, 84, 3],
  ]) {
    const key = id * 32 + i
    const behind = y < 0
    let height = behind ? 50 + noise(key) * 157 : 18 + noise(key) * 64
    if (y === -218 && x < 0 && dy < 20) height = Math.min(78, height)
    if (x < 0 && !behind && dx > 20) height *= 0.55
    if (x > 0 && y < 0 && dy > 16) height *= 0.4
    if (noise(key * 19) > 0.2)
      tower(
        c,
        x + dx,
        y + dy,
        55 + noise(key * 34) * 15,
        52 + noise(key + 35) * 10,
        height,
        key,
      )
    else
      for (let k = 0; k < 8; k++)
        tree(
          c,
          x + dx + 10 + (k % 3) * 19,
          y + dy + 10 + Math.floor(k / 3) * 19,
          1.22,
        )
  }
  for (let j = 0; j < 6; j++) {
    tree(c, x + 8 + j * 26, y + d - 6, 0.78 + noise(j + id) * 0.39)
    tree(c, x + w - 6, y + 7 + j * 26, 0.7 + noise(j - id) * 0.48)
  }
}
function road(c: Context) {
  c.fillStyle = grad(c, 0, -370, 0, 400, '#f69884', '#575381', '#353656')
  c.fillRect(-560, -400, 1120, 800)
  // Cross streets join each block, with a planted median on the wider avenues.
  for (let i = -3; i <= 3; i++) {
    const x = i * 280
    tile(c, x - 44, -620, 0, 88, 1240, '#373756')
    for (const dx of [-42, 40]) tile(c, x + dx, -620, 0, 1, 1240, '#be8d92')
    for (let j = -600; j < 640; j += 30) {
      tile(c, x - 23, j, 0, 1, 15, '#fff1df70')
      tile(c, x + 22, j, 0, 1, 15, '#fff1df70')
    }
    for (const y of [-58, 56])
      for (let j = -39; j <= 39; j += 8)
        tile(c, x + j, y, 0, 4, 12, '#cac6dca0')
    for (const j of [-221, 76, 320]) {
      brick(c, x - 9, j, 0, 18, 139, 2, '#4a7471')
      for (let k = 0; k < 6; k++) tree(c, x, j + k * 22, 0.6)
    }
  }
  for (const y of [-486, -264, 237, 473]) {
    tile(c, -850, y, 0, 1700, 53, '#3c405f')
    for (let i = -850; i < 870; i += 34)
      tile(c, i, y + 25, 0, 15, 1.4, '#ddc7c887')
    for (const dy of [0, 52]) tile(c, -850, y + dy, 0, 1700, 1, '#e9b1889e')
  }
  tile(c, -780, -55, 0, 1560, 110, '#343655')
  for (const y of [-52, -1, 2, 51])
    tile(c, -760, y, 0.1, 1500, 1, y < 0 ? '#f9c599' : '#ad8bac')
  for (let i = -760; i < 760; i += 28)
    for (const j of [-26, 26]) tile(c, i, j, 0.1, 14, 1.25, '#dbbfd6a6')
  for (const i of [-280, 255])
    for (let j = -49; j < 48; j += 7) tile(c, i, j, 0.2, 17, 3.6, '#ded1ec98')
  for (let i = -3; i <= 2; i++) block(c, i * 280 + 58, -458, 11 + 8 * i)
  for (let x = -780; x < 780; x += 76)
    brick(c, x, -242, 0, 8, 10, 52, '#b9999a')
  brick(c, -790, -256, 48, 1580, 34, 7, '#5f5873', '#302e50')
  for (const y of [-252, -228]) tile(c, -770, y, 55, 1540, 2, '#b799ab')
}
function middleGround(c: Context) {
  for (let i = -3; i <= 2; i++) block(c, i * 280 + 58, -218, 12 + 8 * i)
  for (let x = -560; x < 560; x += 76) {
    brick(c, x, -50, 0, 1.4, 1.4, 34, '#fedaa6')
    const [u, v] = P(x, -50, 35)
    glow(c, u, v, 12, '#ff9965')
    disc(c, u, v, 2, '#fff9c8')
    glow(c, u, v + 32, 27, '#ff95522b')
  }
  // Ground shadows and support piers of the crossing expressway.
  tile(c, -84, -680, 0.5, 91, 1360, '#19193880')
  for (const y of [-140, -58, 58, 141, 220, 300]) {
    brick(c, -10, y - 5, 0, 20, 10, 44, '#9990ab', '#3d3b59', '#776487')
    brick(c, -34, y - 6, 33, 68, 12, 7, '#b091a5')
  }
}
function metro(c: Context, t: number) {
  for (let i = 0; i < 5; i++) {
    const x = frac(t / 10 + 0.14) * 1670 - 1060 + 95 * i
    const y = -253,
      z = 57
    brick(c, x, y, z, 92, 25, 28, '#ffe6d3', '#efdcda', '#b9c0dc')
    brick(c, x + 14, y + 5, z + 28, 51, 14, 4, '#edcdc6', '#897693')
    line(c, '#973077', 5, P(x, y + 25, z + 6), P(x + 92, y + 25, z + 6))
    for (let k = 3; k < 88; k += 13)
      line(
        c,
        '#313152',
        11,
        P(x + k, y + 25, z + 18),
        P(x + k + 10, y + 25, z + 18),
      )
    line(c, '#233151', 13, P(x + 92, y + 2, z + 17), P(x + 92, y + 23, z + 17))
  }
}
function car(
  c: Context,
  at: number,
  lane: number,
  dir: number,
  high: boolean,
  idx: number,
) {
  const colors = [
    ['#ffbf35', '#e67a22', '#a74730'],
    ['#faf8ef', '#d6c7c7', '#9886a6'],
    ['#85c5ee', '#3979af', '#305488'],
    ['#ff6043', '#bf3240', '#812544'],
    ['#fadca8', '#eb8862', '#a75243'],
    ['#e2eaf9', '#a6b3cc', '#556293'],
  ]
  const [top, lit, side] = colors[idx % colors.length]
  const bus = idx % 9 === 7
  const len = bus ? 53 : 29
  // Local positive longitudinal coordinate points toward the headlights.
  const p = (a: number, b: number, z: number) =>
    high
      ? P(-lane - b * dir, at + a * dir, z + 47)
      : P(at + a * dir, lane + b * dir, z)
  const box = (
    a: number,
    b: number,
    z: number,
    w: number,
    d: number,
    h: number,
    roof: string,
    left: string,
    right: string,
  ) => {
    const A = at + (dir === 1 ? a : -a - w),
      B = lane + (dir === 1 ? b : -b - d)
    if (high) brick(c, -B - d, A, 47 + z, d, w, h, roof, left, right)
    else brick(c, A, B, z, w, d, h, roof, left, right)
  }
  const head = p(len / 2, 0, 3)
  poly(
    c,
    '#ffe59c24',
    p(len / 2, -6, 1),
    p(len / 2 + 26, -9, 1),
    p(len / 2 + 26, 9, 1),
    p(len / 2, 6, 1),
  )
  box(-len / 2 - 1, -9, 0, len + 3, 18, 1, '#15152b9c', '#252037', '#252037')
  for (const a of [-len * 0.31, len * 0.31]) {
    const [u, v] = p(a, high ? -dir * 8 : dir * 8, 3)
    disc(c, u, v, 3.7, '#15142b', 4.5)
    disc(c, u, v, 1.65, '#877898', 2.1)
  }
  box(-len / 2, -7.8, 3, len, 15.6, 6, top, side, lit)
  box(
    -len / 2 + 2,
    -7,
    9,
    len - (bus ? 4 : 10),
    14,
    bus ? 11 : 5,
    top,
    '#18223e',
    '#354469',
  )
  if (!bus)
    poly(c, '#243552', p(7, -6, 14), p(7, 6, 14), p(11, 6, 9), p(11, -6, 9))
  else
    for (let a = -20; a < 24; a += 8)
      line(
        c,
        lit,
        1.7,
        p(a, high ? -dir * 7 : dir * 7, 10),
        p(a, high ? -dir * 7 : dir * 7, 20),
      )
  for (const b of [-5, 5]) {
    const [x, y] = p((dir * len) / 2, b, 6)
    const light = dir === 1 ? '#fffac6' : '#ff4838'
    disc(c, x, y, 2, light, 1.5)
    glow(c, x, y, 6, light + 'a0')
  }
  glow(c, head[0], head[1], 11, '#ffd19459')
}
function fleet(c: Context, t: number, high: boolean) {
  const cars: { at: number; lane: number; dir: number; idx: number }[] = []
  const lanes = high ? [16] : [13, 38]
  for (const dir of [-1, 1])
    for (const k of lanes) {
      const N = k === 38 ? 9 : 11
      for (let i = 0; i < N; i++) {
        const at =
          dir *
          (frac(
            (i + noise(i + k) * 0.35) / N +
              t / (high ? 10 : k === 13 ? 12 : 16) +
              dir * k * 0.021,
          ) *
            1340 -
            670)
        cars.push({ at, lane: -dir * k, dir, idx: i + (dir + 1) + k })
      }
    }
  cars.sort((a, b) => a.at - b.at + (high ? -1 : 1) * (a.lane - b.lane))
  for (const v of cars)
    if (Math.abs(v.at) < 640) car(c, v.at, v.lane, v.dir, high, v.idx)
}
function bridge(c: Context) {
  brick(c, -38, -680, 38, 76, 1360, 9, '#3c4165', '#262642', '#272648')
  for (const x of [-36, 34]) tile(c, x, -680, 47, 2, 1360, '#dfad92')
  for (let j = -600; j < 600; j += 24) tile(c, -0.7, j, 47, 1.4, 13, '#e5dcde')
  for (let j = -550; j < 550; j += 25) {
    const [x, y] = P(38, j, 42)
    disc(c, x, y, 1.5, '#ffcb80')
    glow(c, x, y, 7, '#ff994469')
  }
  // The highlighted route follows the northbound side of the viaduct.
  line(c, '#52edff49', 14, P(2, 420, 48), P(2, -166, 48))
  line(c, '#5debf4', 3.8, P(2, 420, 48), P(2, -166, 48))
}
function beacon(c: Context, t: number) {
  for (let j = 0; j < 6; j++) {
    const n = 390 - frac(t * 0.22 + j / 6) * 555
    line(c, '#ecffff', 3.3, P(2, n, 48), P(2, n - 13, 48))
  }
  const [u, v] = P(2, -166, 49)
  c.save()
  c.translate(u, v)
  const pulse = frac(t * 0.7)
  c.globalAlpha = 1 - pulse
  disc(c, 0, 0, 18 + 44 * pulse, '#5bffff94', 9 + 24 * pulse)
  c.globalAlpha = 1
  disc(c, 0, 0, 16, '#12bbc7', 8)
  disc(c, 0, 0, 10, '#eaffff', 5)
  c.translate(0, -10 - 6 * Math.sin(t * 3))
  glow(c, 0, -47, 94, '#1ee6ff6b')
  c.beginPath()
  c.moveTo(0, 0)
  c.bezierCurveTo(-11, -13, -34, -34, -34, -54)
  c.arc(0, -54, 34, Math.PI, tau)
  c.bezierCurveTo(34, -34, 11, -13, 0, 0)
  c.fillStyle = grad(c, -15, -85, 14, 0, '#dfffff', '#68f2fc', '#07b7ec')
  c.fill()
  c.strokeStyle = '#ecffff'
  c.lineWidth = 2
  c.stroke()
  disc(c, 0, -54, 15, '#1d435e')
  disc(c, 0, -54, 9, '#35ecff')
  c.restore()
}
export function city(): Painter {
  const base = layer(road)
  const middle = layer(middleGround)
  const overpass = layer(bridge)
  const front = layer((c) => {
    for (const j of [0, 1])
      for (let i = -3; i < 3; i++)
        block(c, i * 280 + 58, j * 245 + 63, 40 + i + 7 * j)
    c.fillStyle = grad(
      c,
      0,
      -370,
      0,
      245,
      '#ff826f60',
      '#de7cc200',
      '#20266720',
    )
    c.fillRect(-560, -400, 1120, 800)
    glow(c, 284, -180, 396, '#ff99482c')
  })
  return (c, t) => {
    base(c)
    metro(c, t)
    middle(c)
    fleet(c, t, false)
    overpass(c)
    fleet(c, t, true)
    front(c)
    beacon(c, t)
  }
}
