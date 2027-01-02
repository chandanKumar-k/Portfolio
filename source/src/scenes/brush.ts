// Scene coordinates are independent of viewport size and display density.
export type Context = CanvasRenderingContext2D
export type Paint = string | CanvasGradient
export type Point = [number, number]
export type Painter = (ctx: Context, seconds: number) => void
export const tau = Math.PI * 2
export const frac = (n: number) => n - Math.floor(n)
export const noise = (seed: number) =>
  frac(Math.sin(seed * 29.5347 + 7.24) * 45628.655)
export function grad(
  c: Context,
  x: number,
  y: number,
  u: number,
  v: number,
  ...colors: string[]
) {
  const g = c.createLinearGradient(x, y, u, v)
  colors.forEach((s, i) => g.addColorStop(i / (colors.length - 1), s))
  return g
}
export function glow(
  c: Context,
  x: number,
  y: number,
  r: number,
  color: string,
) {
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, color)
  g.addColorStop(1, color.slice(0, 7) + '00')
  c.fillStyle = g
  c.fillRect(x - r, y - r, 2 * r, 2 * r)
}
export function disc(
  c: Context,
  x: number,
  y: number,
  r: number,
  color: Paint,
  ry = r,
) {
  c.fillStyle = color
  c.beginPath()
  c.ellipse(x, y, r, ry, 0, 0, tau)
  c.fill()
}
export function rect(
  c: Context,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  paint: Paint,
) {
  c.fillStyle = paint
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fill()
}
export function line(
  c: Context,
  col: Paint,
  width: number,
  ...points: Point[]
) {
  c.beginPath()
  for (const [x, y] of points) c.lineTo(x, y)
  c.lineWidth = width
  c.strokeStyle = col
  c.stroke()
}
export function poly(c: Context, col: Paint, ...pts: Point[]) {
  c.beginPath()
  for (const [x, y] of pts) c.lineTo(x, y)
  c.closePath()
  c.fillStyle = col
  c.fill()
}
export function label(
  c: Context,
  str: string,
  y: number,
  size: number,
  color: string,
) {
  c.fillStyle = color
  c.textAlign = 'center'
  c.font = '600 ' + size + 'px "Inter Variable",sans-serif'
  c.fillText(str, 0, y)
}
// Cache only static layers. Each gallery slide disposes its own layers on unmount.
export function layer(draw: (c: Context) => void, density = 1.35) {
  const el = document.createElement('canvas')
  el.width = Math.round(1120 * density)
  el.height = Math.round(800 * density)
  const c = el.getContext('2d')!
  c.setTransform(density, 0, 0, density, el.width / 2, el.height / 2)
  draw(c)
  return (ctx: Context) => ctx.drawImage(el, -560, -400, 1120, 800)
}
