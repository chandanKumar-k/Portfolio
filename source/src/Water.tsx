import { useEffect, useRef } from 'react'

// A narrow water plane, composited above the photographic plate. Texture coordinates
// recede toward the horizon. Fragments over the foreground rock are left untouched.
const vertex = `
attribute vec2 a;
varying vec2 uv;
void main() {
  uv = a * .5 + .5;
  gl_Position = vec4(a,0.,1.);
}`
const fragment = `
precision highp float;
uniform sampler2D lake;
uniform float seconds;
uniform float texel;
uniform float part;
uniform float rockSize;
varying vec2 uv;
void main() {
  float y = 1.0 - uv.y;
  vec2 base = vec2(uv.x, 1.-part*(1.-y));
  float shore = smoothstep(.025,.055,y) * (1.-smoothstep(.62,.86,y));
  float rock = smoothstep(.012 + max(y-.24,0.)*.40,
                         .027 + max(y-.24,0.)*.40, abs(base.x-.504)/rockSize);
  float mask = rock*shore;
  if(mask < .001) discard;
  float t = seconds;
  float z = 1./(.47+y);
  float x = (uv.x-.5)*z;
  float a = sin(z*69. + sin(x*24.0-t*.68)*1.7 +t*1.4);
  float b = sin(z*173.+cos(x*74.+t)*.9 - t*1.91);
  float c = sin(z*240.+sin(x*109.-t*.42)*1.1 + t*2.1);
  float ripple = .55*a + .33*b + .12*c;
  vec2 samp = base + vec2(texel*.35*b, (.00042+.00178*y)*ripple);
  vec3 color = texture2D(lake,samp).rgb;
  float spec = pow(max(0.,ripple),8.) * exp(-abs(uv.x-.504)*18.);
  gl_FragColor = vec4(color + vec3(.32,.30,.24)*spec, mask*.88);
}`
export default function Water({
  night,
  live,
  portrait,
}: {
  night: boolean
  live: boolean
  portrait: boolean
}) {
  const el = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = el.current
    if (
      !canvas ||
      !live ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      powerPreference: 'low-power',
    })
    if (!gl) return // The landscape remains visible on devices with WebGL turned off.
    function shader(kind: number, source: string) {
      const s = gl!.createShader(kind)!
      gl!.shaderSource(s, source)
      gl!.compileShader(s)
      return s
    }
    const vs = shader(gl.VERTEX_SHADER, vertex),
      fs = shader(gl.FRAGMENT_SHADER, fragment)
    const prog = gl.createProgram()!
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.deleteShader(vs)
    gl.deleteShader(fs)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog)
      return
    }
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    )
    const a = gl.getAttribLocation(prog, 'a')
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
    gl.enableVertexAttribArray(a)
    const t = gl.getUniformLocation(prog, 'seconds'),
      tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
      gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR)
    let frame = 0,
      last = -60,
      closed = false
    const draw = (now: number) => {
      if (closed) return
      if (now - last >= 38) {
        last = now
        gl.uniform1f(t, now / 1000)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      }
      frame = requestAnimationFrame(draw)
    }
    const photo = new Image()
    photo.onload = () => {
      if (closed) return
      const part = portrait ? 0.212 : 0.248
      gl.uniform1f(gl.getUniformLocation(prog, 'part'), part)
      gl.uniform1f(gl.getUniformLocation(prog, 'rockSize'), portrait ? 2.25 : 1)
      canvas.width = photo.width
      canvas.height = Math.round(photo.height * part)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo)
      gl.uniform1f(gl.getUniformLocation(prog, 'texel'), 1 / photo.width)
      draw(performance.now())
    }
    photo.src =
      (night ? './night' : './day') + (portrait ? '-mobile.webp' : '.webp')
    return () => {
      closed = true
      cancelAnimationFrame(frame)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.deleteBuffer(buf)
      gl.deleteTexture(tex)
      gl.deleteProgram(prog)
    }
  }, [night, live, portrait])
  return <canvas className="lake" ref={el} aria-hidden="true" />
}
