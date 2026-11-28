"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

/**
 * 3D scene: a field of hexagonal tiles (the shape of the STB logo).
 *
 *  - On first sight a pulse travels out from the center and tiles rise in.
 *  - Tiles swell under the cursor (or a slow roaming focus on touch / idle).
 *  - Floating particles drift upward; the camera sways with the cursor.
 *  - "hero" variant: shifted right, flattens and tilts as you scroll.
 *    "footer" variant: centered, calmer, used behind the Contact section.
 *  - Recolors live when the page theme (html[data-theme]) changes.
 *
 * Performance: instanced meshes, capped pixel ratio, fewer tiles on small
 * screens, paused when off-screen or the tab is hidden, one static frame for
 * reduced motion, WebGL failure handled silently.
 */

type Variant = "hero" | "footer"

const PALETTE = {
  dark: {
    fog: 0x050b18,
    ambient: [0x6f8fd6, 0.55],
    key: [0xa9c2ff, 1.35],
    point: [0x4f86ff, 90],
    emissive: [0x0a1a3d, 0.7],
    metalness: 0.4,
    roughness: 0.42,
    deep: 0x0d1f45,
    blue: 0x2f66ff,
    peak: 0x8fe9ff,
    ringDeep: 0x16346f,
    ringPeak: 0x7be8ff,
    additive: true,
    particle: 0x8fe9ff,
  },
  light: {
    fog: 0xf3f6fe,
    ambient: [0xffffff, 0.8],
    key: [0xffffff, 1.25],
    point: [0x2f66ff, 55],
    emissive: [0xffffff, 0.12],
    metalness: 0.08,
    roughness: 0.55,
    deep: 0xc2d3fa,
    blue: 0x3b73ff,
    peak: 0x0cb0e6,
    ringDeep: 0xa9bde8,
    ringPeak: 0x1f4fe0,
    additive: false,
    particle: 0x2556e8,
  },
} as const

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

export default function HexField({ variant = "hero" }: { variant?: Variant }) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const isHero = variant === "hero"

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isSmall = window.innerWidth < 768

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !isSmall, alpha: true, powerPreference: "high-performance" })
    } catch {
      return // WebGL unavailable: CSS background stays, nothing breaks
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2))
    renderer.setClearColor(0x000000, 0)
    const canvas = renderer.domElement
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block"
    host.appendChild(canvas)

    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(PALETTE.dark.fog, 14, isSmall ? 30 : 36)
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
    const group = new THREE.Group()
    scene.add(group)

    /* lights */
    const ambient = new THREE.AmbientLight(0xffffff, 1)
    const key = new THREE.DirectionalLight(0xffffff, 1)
    key.position.set(-6, 12, 7)
    const focusLight = new THREE.PointLight(0xffffff, 1, 14, 2)
    scene.add(ambient, key)
    group.add(focusLight)

    /* tiles */
    const RINGS = isSmall ? 11 : isHero ? 19 : 15
    const SIZE = 0.62
    const GAP = 0.9
    const xs: number[] = []
    const zs: number[] = []
    const ds: number[] = []
    for (let q = -RINGS; q <= RINGS; q++) {
      for (let r = Math.max(-RINGS, -q - RINGS); r <= Math.min(RINGS, -q + RINGS); r++) {
        const x = SIZE * Math.sqrt(3) * (q + r / 2)
        const z = SIZE * 1.5 * r
        xs.push(x)
        zs.push(z)
        ds.push(Math.hypot(x, z))
      }
    }
    const COUNT = xs.length
    const MAX_D = Math.max(...ds)

    const prismGeo = new THREE.CylinderGeometry(SIZE * GAP, SIZE * GAP, 1, 6, 1)
    prismGeo.translate(0, 0.5, 0)
    const prismMat = new THREE.MeshStandardMaterial({ color: 0xffffff })
    const prisms = new THREE.InstancedMesh(prismGeo, prismMat, COUNT)
    prisms.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    const ringGeo = new THREE.RingGeometry(SIZE * GAP * 0.8, SIZE * GAP * 0.94, 6, 1, Math.PI / 2)
    ringGeo.rotateX(-Math.PI / 2)
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false })
    const rings = new THREE.InstancedMesh(ringGeo, ringMat, COUNT)
    rings.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    const tmpColor = new THREE.Color()
    for (let i = 0; i < COUNT; i++) {
      prisms.setColorAt(i, tmpColor.setHex(0x0d1f45))
      rings.setColorAt(i, tmpColor.setHex(0x1a3a7a))
    }
    prisms.instanceColor!.setUsage(THREE.DynamicDrawUsage)
    rings.instanceColor!.setUsage(THREE.DynamicDrawUsage)
    group.add(prisms, rings)

    /* particles */
    const P = isSmall ? 70 : 170
    const pPos = new Float32Array(P * 3)
    const pSpeed = new Float32Array(P)
    const spread = RINGS * SIZE * 1.4
    for (let i = 0; i < P; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * spread * 2
      pPos[i * 3 + 1] = Math.random() * 9
      pPos[i * 3 + 2] = (Math.random() - 0.5) * spread * 1.4
      pSpeed[i] = 0.15 + Math.random() * 0.45
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3))
    const pMat = new THREE.PointsMaterial({
      size: 0.09,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    })
    const points = new THREE.Points(pGeo, pMat)
    group.add(points)

    /* theme */
    const cDeep = new THREE.Color()
    const cBlue = new THREE.Color()
    const cPeak = new THREE.Color()
    const rDeep = new THREE.Color()
    const rPeak = new THREE.Color()
    const applyTheme = () => {
      const p = document.documentElement.dataset.theme === "light" ? PALETTE.light : PALETTE.dark
      ;(scene.fog as THREE.Fog).color.setHex(p.fog)
      ambient.color.setHex(p.ambient[0])
      ambient.intensity = p.ambient[1]
      key.color.setHex(p.key[0])
      key.intensity = p.key[1]
      focusLight.color.setHex(p.point[0])
      focusLight.intensity = p.point[1]
      prismMat.emissive.setHex(p.emissive[0])
      prismMat.emissiveIntensity = p.emissive[1]
      prismMat.metalness = p.metalness
      prismMat.roughness = p.roughness
      cDeep.setHex(p.deep)
      cBlue.setHex(p.blue)
      cPeak.setHex(p.peak)
      rDeep.setHex(p.ringDeep)
      rPeak.setHex(p.ringPeak)
      ringMat.blending = p.additive ? THREE.AdditiveBlending : THREE.NormalBlending
      ringMat.needsUpdate = true
      pMat.color.setHex(p.particle)
      pMat.blending = p.additive ? THREE.AdditiveBlending : THREE.NormalBlending
      pMat.needsUpdate = true
      if (reduceMotion) renderFrame(3.5)
    }

    /* state */
    const dummy = new THREE.Object3D()
    const raycaster = new THREE.Raycaster()
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.4)
    const hit = new THREE.Vector3()
    const ndc = new THREE.Vector2()
    const focus = { x: 0, z: 0 }
    const pointerLocal = new THREE.Vector3()
    const sway = { x: 0, y: 0, tx: 0, ty: 0 }
    const baseCam = new THREE.Vector3(0, 9.5, 13.5)
    let pointerActive = false
    let lastPointer = -1e9
    let scrollT = 0
    let visible = false
    let seen = false
    let running = false
    let rafId = 0
    let start = performance.now()
    let last = performance.now()

    const resize = () => {
      const w = host.clientWidth || 1
      const h = host.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      const portrait = camera.aspect < 1
      camera.fov = portrait ? 46 : 36
      camera.updateProjectionMatrix()
      group.position.x = isHero && camera.aspect > 1.25 ? 3.4 : 0
      if (isHero) baseCam.set(0, portrait ? 11.5 : 9.5, portrait ? 16.5 : 13.5)
      else baseCam.set(0, portrait ? 9 : 7, portrait ? 14 : 11.5)
      if (reduceMotion) renderFrame(3.5)
    }

    const renderFrame = (t: number) => {
      const dt = Math.min(0.05, (performance.now() - last) / 1000)
      last = performance.now()

      const idle = !pointerActive || performance.now() - lastPointer > 2600
      const tx = idle ? Math.sin(t * 0.45) * 7.5 : pointerLocal.x
      const tz = idle ? Math.cos(t * 0.33) * 4.5 : pointerLocal.z
      const ease = reduceMotion ? 1 : 0.07
      focus.x += (tx - focus.x) * ease
      focus.z += (tz - focus.z) * ease

      const amp = (1 - 0.55 * scrollT) * (isHero ? 1 : 0.8)
      const front = t * 10 - 2

      for (let i = 0; i < COUNT; i++) {
        const x = xs[i]
        const z = zs[i]
        const d = ds[i]
        const wave = 0.22 * Math.sin(t * 0.7 + x * 0.42 + z * 0.31) + 0.14 * Math.sin(t * 1.1 - z * 0.55 + x * 0.2)
        let h = 0.34 + wave * amp
        const dx = x - focus.x
        const dz = z - focus.z
        h += 2.3 * amp * Math.exp(-(dx * dx + dz * dz) / (2 * 1.9 * 1.9))
        h += t < 3.2 ? 1.5 * Math.exp(-Math.pow(d - front, 2) / (2 * 1.3 * 1.3)) : 0
        h *= easeOutCubic(Math.min(1, Math.max(0, (t - d * 0.05) / 1.1)))
        h *= 1 - 0.55 * smoothstep(MAX_D * 0.55, MAX_D, d)
        h = Math.max(h, 0.02)

        dummy.position.set(x, 0, z)
        dummy.scale.set(1, h, 1)
        dummy.updateMatrix()
        prisms.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, h + 0.012, z)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        rings.setMatrixAt(i, dummy.matrix)

        const n = Math.min(1, h / 2.1)
        if (n < 0.5) tmpColor.lerpColors(cDeep, cBlue, n * 2)
        else tmpColor.lerpColors(cBlue, cPeak, (n - 0.5) * 2)
        prisms.setColorAt(i, tmpColor)
        tmpColor.lerpColors(rDeep, rPeak, Math.pow(n, 0.8))
        rings.setColorAt(i, tmpColor)
      }
      prisms.instanceMatrix.needsUpdate = true
      rings.instanceMatrix.needsUpdate = true
      prisms.instanceColor!.needsUpdate = true
      rings.instanceColor!.needsUpdate = true

      // particles drift upward and wrap
      if (!reduceMotion) {
        for (let i = 0; i < P; i++) {
          let y = pPos[i * 3 + 1] + pSpeed[i] * dt
          if (y > 9) y = 0.2
          pPos[i * 3 + 1] = y
          pPos[i * 3] += Math.sin(t * 0.4 + i) * 0.1 * dt
        }
        pGeo.attributes.position.needsUpdate = true
      }

      focusLight.position.set(focus.x, 2.6, focus.z)

      sway.x += (sway.tx - sway.x) * 0.05
      sway.y += (sway.ty - sway.y) * 0.05
      camera.position.set(baseCam.x + sway.x, baseCam.y + scrollT * 5 + sway.y, baseCam.z + scrollT * 3)
      camera.lookAt(group.position.x * 0.4, 0, -1.5)
      group.rotation.y = scrollT * 0.4

      renderer.render(scene, camera)
    }

    const loop = (now: number) => {
      if (!running) return
      renderFrame((now - start) / 1000)
      rafId = requestAnimationFrame(loop)
    }
    const play = () => {
      if (running || reduceMotion || !visible || document.hidden) return
      running = true
      last = performance.now()
      rafId = requestAnimationFrame(loop)
    }
    const pause = () => {
      running = false
      cancelAnimationFrame(rafId)
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      if (e.clientY < rect.top || e.clientY > rect.bottom || e.clientX < rect.left || e.clientX > rect.right) return
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      ndc.set(nx, ny)
      sway.tx = nx * 1.1
      sway.ty = ny * 0.6
      raycaster.setFromCamera(ndc, camera)
      if (raycaster.ray.intersectPlane(plane, hit)) {
        pointerLocal.copy(hit)
        group.worldToLocal(pointerLocal)
        pointerActive = true
        lastPointer = performance.now()
      }
    }
    const onScroll = () => {
      scrollT = isHero ? Math.min(1, Math.max(0, window.scrollY / Math.max(1, host.clientHeight))) : 0
    }
    const onVisibility = () => (document.hidden ? pause() : play())

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !seen) {
          seen = true
          start = performance.now() // replay the intro the first time it is seen
        }
        visible ? play() : pause()
      },
      { threshold: 0.05 },
    )
    io.observe(host)

    const themeObserver = new MutationObserver(applyTheme)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })

    if (!reduceMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true })
      window.addEventListener("scroll", onScroll, { passive: true })
      document.addEventListener("visibilitychange", onVisibility)
    }

    applyTheme()
    resize()
    if (reduceMotion) renderFrame(3.5)

    return () => {
      pause()
      ro.disconnect()
      io.disconnect()
      themeObserver.disconnect()
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("scroll", onScroll)
      document.removeEventListener("visibilitychange", onVisibility)
      prismGeo.dispose()
      ringGeo.dispose()
      pGeo.dispose()
      prismMat.dispose()
      ringMat.dispose()
      pMat.dispose()
      prisms.dispose()
      rings.dispose()
      renderer.dispose()
      if (canvas.parentNode === host) host.removeChild(canvas)
    }
  }, [variant])

  return <div ref={hostRef} className="absolute inset-0" aria-hidden="true" />
}
