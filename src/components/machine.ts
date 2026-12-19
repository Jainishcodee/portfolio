import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// One draw call per plastic colour, including all the individual key caps.
export function machine(host: HTMLElement, display: HTMLCanvasElement, invalidate: () => void) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true })
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 60)
  camera.position.z = 15
  const body = new T.Group()
  scene.add(body)
  const accessories = new T.Group()
  body.add(accessories)
  const pieces = new Map<number, T.BufferGeometry[]>()
  function part(color: number, g: T.BufferGeometry, x: number, y: number, z: number) {
    g.translate(x, y, z)
    if (!pieces.has(color)) pieces.set(color, [])
    pieces.get(color)!.push(g)
  }
  function box(
    color: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0.04,
  ) {
    part(color, new RoundedBoxGeometry(w, h, d, r > 0.1 ? 4 : 2, r), x, y, z)
  }
  const lilac = 0x9975ff,
    shade = 0x643ec5,
    rim = 0xc6afff,
    ink = 0x211930,
    lime = 0xd5ff35
  box(shade, 0, -1.65, 0, 3.1, 0.4, 2.18, 0.14)
  box(lilac, 0, 0.23, -0.32, 3.48, 3.67, 2.2, 0.31)
  box(shade, 0, 0.23, 0.64, 3.44, 3.62, 0.43, 0.16)
  box(lilac, 0, 0.23, 1.1, 3.61, 3.79, 0.95, 0.23)
  box(rim, 0, 0.56, 1.52, 3.16, 2.56, 0.29, 0.14)
  box(ink, 0, 0.56, 1.61, 3, 2.43, 0.28, 0.135)
  box(shade, 0.72, -1.12, 1.57, 1.47, 0.24, 0.08)
  box(ink, 0.72, -1.12, 1.61, 1.36, 0.135, 0.05)
  box(lime, -1.28, -1.12, 1.6, 0.32, 0.25, 0.17, 0.06)
  box(0xff628f, -0.88, -1.12, 1.6, 0.26, 0.25, 0.17, 0.06)
  for (const side of [-1, 1])
    for (let i = 0; i < 9; i++)
      box(shade, 1.74 * side, -0.72, 0.39 - i * 0.145, 0.035, 0.94, 0.077, 0.017)
  for (let i = 0; i < 15; i++) box(shade, (i - 7) * 0.14, 0.91, -1.42, 0.074, 1, 0.03, 0.015)
  box(ink, 0, -0.83, -1.42, 1.06, 0.52, 0.04)
  box(rim, 0, -0.83, -1.45, 0.79, 0.16, 0.03)
  finish(body)
  box(shade, 0, -1.76, 2.68, 3.85, 0.29, 1.37, 0.12)
  box(lilac, 0, -1.66, 2.68, 3.87, 0.23, 1.38, 0.11)
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 12; i++) {
      if (!j && i > 3 && i < 9) continue
      const span = !j && i === 3 ? 6 : 1
      box(
        span > 1 || (j === 1 && i === 11)
          ? lime
          : j === 3 && !i
            ? 0xff6993
            : i === 0 || i === 11
              ? rim
              : 0xfff9ef,
        (i - 5.5 + (span - 1) / 2) * 0.3,
        -1.49,
        3.13 - j * 0.3,
        0.3 * span - 0.035,
        0.2,
        0.266,
        0.05,
      )
    }
  // A miniature wired mouse and a looping cable.
  box(lilac, 2.51, -1.64, 2.27, 0.74, 0.45, 1.15, 0.22)
  box(ink, 2.51, -1.42, 2.05, 0.088, 0.06, 0.22, 0.029)
  const wire = new T.CatmullRomCurve3(
    [
      [2.51, -1.65, 1.94],
      [2.75, -1.69, 1.4],
      [3.26, -1.71, 0.97],
      [3.23, -1.71, 0.16],
      [2.59, -1.7, -0.32],
      [1.09, -1.58, -0.51],
    ].map(([x, y, z]) => new T.Vector3(x, y, z)),
  )
  part(ink, new T.TubeGeometry(wire, 40, 0.047, 8, false), 0, 0, 0)
  finish(accessories)
  function finish(group: T.Group) {
    for (const [color, geos] of pieces) {
      const merged = mergeGeometries(geos.map((g) => (g.index ? g.toNonIndexed() : g)))
      group.add(
        new T.Mesh(merged, new T.MeshPhongMaterial({ color, specular: 0x484058, shininess: 42 })),
      )
      geos.forEach((g) => g.dispose())
    }
    pieces.clear()
  }
  const texture = new T.CanvasTexture(display)
  texture.colorSpace = T.SRGBColorSpace
  texture.generateMipmaps = false
  texture.minFilter = T.LinearFilter
  const screen = new T.Mesh(
    new T.PlaneGeometry(2.73, 2.12),
    new T.MeshBasicMaterial({ map: texture }),
  )
  screen.position.set(0, 0.56, 1.755)
  body.add(screen)
  scene.add(new T.HemisphereLight(0xfffaff, 0x9764ef, 1.55))
  function softbox(x: number, y: number, z: number, i: number, c: number) {
    const l = new T.DirectionalLight(c, i)
    l.position.set(x, y, z)
    scene.add(l)
  }
  softbox(-5, 7, 4, 2.25, 0xfff5ef)
  softbox(3, 4, -6, 3.1, 0xffdbff)
  softbox(5, 1, 3, 0.5, 0xbccaff)
  const resize = new ResizeObserver(() => {
    const size = host.clientWidth
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65, 1150 / size))
    renderer.setSize(size, size)
    invalidate()
  })
  resize.observe(host)
  host.append(renderer.domElement)
  return {
    draw(yaw: number, pitch: number, roll: number, float: number, zoom: number, refresh: boolean) {
      accessories.visible = zoom < 1.5
      body.rotation.set(pitch, yaw, roll, 'ZXY')
      body.scale.setScalar(zoom)
      body.position.set(-Math.sin(yaw) * 0.8, float - (zoom - 1) * 0.82, 0)
      if (refresh) texture.needsUpdate = true
      renderer.render(scene, camera)
    },
    destroy() {
      resize.disconnect()
      body.traverse((m) => {
        if (m instanceof T.Mesh) {
          m.geometry.dispose()
          m.material.dispose()
        }
      })
      texture.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
