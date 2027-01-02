// A perspective projection of concentric rings and particles. Distances are in
// portal radii. Project into CSS pixels to keep the edges sharp at any resolution.
const tau = Math.PI * 2
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export function smooth(a: number, b: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const stars = Array.from({ length: 420 }, (_, i) => ({
  theta: i * 2.399963,
  z: Math.random(),
  r: Math.random(),
  size: 0.35 + Math.random() * 1.5,
}))
export function camera(w: number, h: number, p: number) {
  const flight = smooth(0.02, 0.74, p)
  const rad = Math.min(h * 0.14, w * 0.286)
  // Move the lens forward and lift it from eye level into the gate.
  const dist = 1 - 0.922 * flight
  const scale = 1 / dist
  const cx = w * 0.5,
    cy = h * mix(0.755 - rad / h, 0.5, smooth(0.025, 0.6, p))
  return { cx, cy, scale, r: rad * scale, rad, flight }
}
type Cam = ReturnType<typeof camera>
export function gate(
  c: CanvasRenderingContext2D,
  w: number,
  h: number,
  cam: Cam,
  time: number,
  p: number,
  night: boolean,
  hover: number,
  px: number,
  py: number,
) {
  c.clearRect(0, 0, w, h)
  if (p > 0.735 || cam.r <= 3) return
  const { cx, cy, rad, r, flight } = cam
  const start = smooth(0, 0.28, p),
    pinch = Math.sin(start * Math.PI)
  const color = night ? '153,202,255' : '255,170,67',
    core = night ? '212,245,255' : '255,249,202'
  const gleam = night ? '#d2f1ff' : '#fffee5',
    xT = px * 0.08,
    yT = py * 0.07
  c.save()
  c.translate(cx, cy)
  c.globalAlpha = 1 - smooth(0.62, 0.734, p)
  const width = Math.min(4, 1.7 + 0.003 * rad + hover * 0.85 + start)
  // The moving focal point stays on the lake during the push-in.
  c.lineCap = 'round'
  const band = (
    radius: number,
    thick: number,
    stroke: string,
    alpha: number,
    begin = 0,
    end = tau,
  ) => {
    c.beginPath()
    c.arc(0, 0, radius, begin, end)
    c.strokeStyle = stroke
    c.lineWidth = thick
    const old = c.globalAlpha
    c.globalAlpha *= alpha
    c.stroke()
    c.globalAlpha = old
  }
  const ring = (
    sz: number,
    alpha: number,
    line: number,
    ax: number,
    ay: number,
    spin: number,
    lo: number,
    hi: number,
  ) => {
    const sinX = Math.sin(ax),
      cosX = Math.cos(ax),
      sinY = Math.sin(ay),
      cosY = Math.cos(ay)
    const s = Math.sin(spin),
      co = Math.cos(spin)
    c.beginPath()
    for (let i = 0; i <= 110; i++) {
      const a = mix(lo, hi, i / 110)
      const x = Math.cos(a),
        y = Math.sin(a),
        z = -x * sinY + y * sinX * cosY
      const x1 = x * cosY + y * sinX * sinY,
        y1 = y * cosX
      const perspective = sz / (1 + 0.28 * z)
      c.lineTo(
        (co * x1 - s * y1) * perspective,
        (s * x1 + co * y1) * perspective,
      )
    }
    c.lineWidth = line
    c.strokeStyle = 'rgba(' + core + ',' + alpha + ')'
    c.stroke()
  }
  const pulse = 0.5 + 0.5 * Math.cos(time * 1.4)
  // Caustic light around the aperture
  const ray = c.createRadialGradient(0, 0, r * 0.67, 0, 0, r * 1.3)
  ray.addColorStop(0, 'rgba(' + color + ',0)')
  ray.addColorStop(
    0.49,
    'rgba(' + color + ',' + (0.26 + hover * 0.14 + pinch * 0.18) + ')',
  )
  ray.addColorStop(0.54, 'rgba(' + core + ',.34)')
  ray.addColorStop(1, 'rgba(' + color + ',0)')
  c.fillStyle = ray
  c.fillRect(-r * 1.31, -r * 1.31, r * 2.62, r * 2.62)
  if (p < 0.2) {
    c.save()
    c.translate(0, r * 1.41)
    c.scale(1, 0.4)
    c.globalAlpha *= (1 - start) * 0.4
    band(r, 14, 'rgb(' + color + ')', 0.21, 3.55, 5.88)
    for (let i = 0; i < 24; i++) {
      const t = (i / 24 + time * 0.1) % 1
      const center = 0.5 * Math.PI * 3
      const theta = t * 0.82
      band(
        r * (1 - t * 0.07),
        Math.max(0.7, (1 - t) * 4),
        gleam,
        1 - t,
        center - theta - 0.025,
        center - theta + 0.02,
      )
      band(
        r * (1 - t * 0.07),
        1.8,
        gleam,
        1 - t,
        center + theta - 0.03,
        center + theta + 0.03,
      )
    }
    c.restore()
  }
  band(r, 21 + 6 * pulse, 'rgb(' + color + ')', 0.075)
  band(r, 10, 'rgb(' + color + ')', 0.32)
  band(r, 5, 'rgb(' + core + ')', 0.6)
  band(r, width, '#fff', 0.99)
  for (let j = 0; j < 3; j++) {
    const a = time * (j === 1 ? -0.46 : 0.32) + j * 2.09
    band(r - 3, 0.9, gleam, 0.75, a, a + 1.65)
    band(r + 5, 1, gleam, 0.87, a + 0.63, a + 1.8)
    const ax = 0.14 * Math.cos(a) + xT + pinch * (j - 1.2) * 1.75 + hover * 0.31
    const ay = 0.16 * Math.sin(a) * 0.7 + yT + pinch * 1.36 + hover * 0.16
    ring(
      r * (1.047 + j * 0.029 + pinch * 0.12),
      0.68,
      0.9,
      ax,
      ay,
      a,
      0.36,
      4.86 - j * 0.33,
    )
    if (p > 0)
      ring(r * (1.15 + j * 0.06), pinch, 1.35, ay * 1.2, -ax * 1.2, -a, 0, tau)
  }
  // Particle seeds are constant, so moving forward or back follows the same path.
  for (const st of stars) {
    const vel = 0.15 + st.r * 0.3
    const a = st.theta + time * vel + flight * 1.05
    const depth = 1 + st.z * 1.85 - 2.85 * flight
    if (depth < 0.04) continue
    const dist =
      (rad * (1 + (st.r - 0.28) * (0.2 + start * 0.65)) * (1 + st.z * 1.85)) /
      depth
    const size = st.size * Math.min(2, dist / rad)
    const trail =
      (start + 0.01) * (0.5 + st.z) * Math.min(80, dist * flight * 0.23)
    const x = Math.cos(a),
      y = Math.sin(a)
    const light = 0.22 + 0.7 * (0.5 + 0.5 * Math.cos(time * 1.9 + st.theta))
    c.strokeStyle = 'rgba(' + core + ',' + light + ')'
    c.lineWidth = size
    c.beginPath()
    c.moveTo(x * dist, y * dist)
    c.lineTo(
      Math.cos(a - flight * 0.024) * (dist + trail),
      Math.sin(a - flight * 0.024) * (dist + trail),
    )
    c.stroke()
  }
  // Glints follow the rim. Different speeds keep them out of phase.
  for (let i = 0; i < 3; i++) {
    const a = time * (0.36 + 0.12 * i) + i * 2.093
    const xx = Math.cos(a) * r,
      yy = Math.sin(a) * r,
      s = (i ? 14 : 22) * (1 + 0.14 * pulse + pinch)
    const light = c.createRadialGradient(xx, yy, 0, xx, yy, s)
    light.addColorStop(0, 'white')
    light.addColorStop(0.15, gleam)
    light.addColorStop(1, 'rgba(' + color + ',0)')
    c.fillStyle = light
    c.fillRect(xx - s, yy - s, 2 * s, 2 * s)
  }
  c.restore()
}
