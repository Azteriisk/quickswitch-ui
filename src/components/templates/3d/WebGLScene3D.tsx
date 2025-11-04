"use client"

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'

export interface WebGLScene3DProps {
  primary: string
  accent?: string
  theme?: 'dark' | 'light'
}

export default function WebGLScene3D({ primary, accent, theme = 'dark' }: WebGLScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const animationRef = useRef<number | null>(null)
  const composerRef = useRef<EffectComposer | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

  // Scene + camera (orthographic so world units ~= pixels)
  const scene = new THREE.Scene()
  // Measure using bounding rect; fall back to viewport if not yet laid out
  const rect = container.getBoundingClientRect()
  const width = (rect.width && rect.width > 0) ? rect.width : window.innerWidth
  const height = (rect.height && rect.height > 0) ? rect.height : window.innerHeight
    const camera = new THREE.OrthographicCamera(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000)
    camera.position.set(0, 0, 10)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    // Theme-aware clear color so background flips instantly on theme change
    if (theme === 'light') {
      renderer.setClearColor(0xffffff, 1)
    } else {
      renderer.setClearColor(0x000000, 1)
    }
    container.appendChild(renderer.domElement)
    rendererRef.current = renderer
    
  // Postprocessing: Bloom
  const renderPass = new RenderPass(scene, camera)
  // Avoid filling with opaque color when using composer
  renderPass.clear = true
  const bloomStrength = theme === 'light' ? 0.25 : 0.45
  const bloomRadius = theme === 'light' ? 0.4 : 0.8
  const bloomThreshold = theme === 'light' ? 0.2 : 0.1
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), bloomStrength, bloomRadius, bloomThreshold)
  const composer = new EffectComposer(renderer)
  composer.addPass(renderPass)
  composer.addPass(bloomPass)
  composerRef.current = composer

    // Create a soft round texture for blurred particles
    const makeCircleTexture = () => {
      const c = document.createElement('canvas')
      const s = 128
      c.width = c.height = s
      const ctx = c.getContext('2d')!
      const g = ctx.createRadialGradient(s/2, s/2, s*0.1, s/2, s/2, s*0.5)
      g.addColorStop(0, 'rgba(255,255,255,1)')
      g.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, s, s)
      const tex = new THREE.CanvasTexture(c)
      tex.colorSpace = THREE.SRGBColorSpace
      return tex
    }
    const circleTexture = makeCircleTexture()

    // Particles
    // Unified size across themes so visual scale stays consistent.
    // Allow runtime tuning via localStorage key 'particles:size:<theme>' and a custom event.
    const readSizeSetting = () => {
      const min = 6, max = 20, fallback = theme === 'light' ? max : min
      try {
        if (typeof window === 'undefined') return fallback
        const themedKey = `particles:size:${theme}`
        const genericKey = 'particles:size' // backward compatibility
        const raw = localStorage.getItem(themedKey)
        const chosen = raw != null ? raw : localStorage.getItem(genericKey)
        const v = Number(chosen || '')
        return Number.isFinite(v) && v > 0 ? v : fallback
      } catch { return fallback }
    }
    let MATERIAL_SIZE = readSizeSetting()
    let SIZE_BASE = Math.max(1, MATERIAL_SIZE * 0.7)
    let SIZE_JITTER = Math.max(1, MATERIAL_SIZE * 0.5)
  let count = Math.min(800, Math.floor((width * height) / 4000)) // scale with area
    if (!Number.isFinite(count) || count < 1) {
      // Ensure we always spawn some particles even if initial measurement was 0
      count = 120
      if (process.env.NODE_ENV !== 'production') {
        // Log once in dev to aid diagnosis without spamming
        console.warn('[WebGLScene3D] Container measured as', { width, height }, '— using fallback particle count.')
      }
    }
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const colors = new Float32Array(count * 3)

    const colorPrimary = new THREE.Color(primary)
    const colorAccent = new THREE.Color(accent || primary)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * width
      positions[i3 + 1] = (Math.random() - 0.5) * height
      positions[i3 + 2] = (Math.random() * 2 - 1) * 50 // small z spread for parallax

      const speed = 0.2 + Math.random() * 0.6
      const angle = Math.random() * Math.PI * 2
      velocities[i3] = Math.cos(angle) * speed
      velocities[i3 + 1] = Math.sin(angle) * speed
      velocities[i3 + 2] = 0

  // Intrinsic particle radius (used for collision margins), unified for both themes
  sizes[i] = SIZE_BASE + Math.random() * SIZE_JITTER

      const mixed = colorPrimary.clone().lerp(colorAccent, Math.random() * 0.8)
      if (theme === 'light') {
        // Darken for contrast on white background
        mixed.multiplyScalar(0.55)
      }
      colors[i3] = mixed.r
      colors[i3 + 1] = mixed.g
      colors[i3 + 2] = mixed.b
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('aVelocity', new THREE.BufferAttribute(velocities, 3)) // for bookkeeping
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      // Unified visual particle size for both themes
      size: MATERIAL_SIZE,
      vertexColors: true,
      transparent: true,
      opacity: theme === 'light' ? 1.0 : 0.75,
      blending: theme === 'light' ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
      map: circleTexture,
      alphaMap: circleTexture
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    // Shadow layer (slight offset behind particles)
    const shadowMaterial = new THREE.PointsMaterial({
      size: (material.size as number) * 1.2,
      color: new THREE.Color(theme === 'light' ? 0x000000 : 0x000000),
      transparent: true,
      opacity: theme === 'light' ? 0.25 : 0.18,
      blending: THREE.NormalBlending,
      depthWrite: false,
      sizeAttenuation: true,
      map: circleTexture,
      alphaMap: circleTexture
    })
    const shadow = new THREE.Points(geometry, shadowMaterial)
    shadow.position.set(2, -2, -1)
    scene.add(shadow)

    // Mouse influence
    const mouse = new THREE.Vector2(0, 0)
    let mouseVX = 0
    let mouseVY = 0
    let lastMX = 0
    let lastMY = 0
    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = -(e.clientY - rect.top - rect.height / 2)
      mouseVX = x - lastMX
      mouseVY = y - lastMY
      lastMX = x
      lastMY = y
      mouse.set(x, y)
    }
    window.addEventListener('mousemove', onMouseMove)

    // Live particle size updates via custom event
    const onParticleSize = (e: Event) => {
      const detail = (e as CustomEvent<number>).detail
      if (!Number.isFinite(detail)) return
      const newSize = Math.max(1, Number(detail))
      const oldSize = material.size as number
      if (newSize === oldSize) return
      // Update material sizes
      material.size = newSize
      shadowMaterial.size = newSize * 1.2
      // Update per-particle radii proportionally
      const ratio = newSize / oldSize
      const sizeAttr = geometry.getAttribute('aSize') as THREE.BufferAttribute
      for (let i = 0; i < sizeAttr.count; i++) {
        // aSize may be fractional, cast from array for safety
        sizeAttr.array[i] = (sizeAttr.array[i] as number) * ratio
      }
      sizeAttr.needsUpdate = true
      MATERIAL_SIZE = newSize
      SIZE_BASE = Math.max(1, MATERIAL_SIZE * 0.7)
      SIZE_JITTER = Math.max(1, MATERIAL_SIZE * 0.5)
    }
  window.addEventListener('particles:size', onParticleSize as EventListener)

    // Resize
    const onResize = () => {
      const r = container.getBoundingClientRect()
      const w = (r.width && r.width > 0) ? r.width : window.innerWidth
      const h = (r.height && r.height > 0) ? r.height : window.innerHeight
      camera.left = -w / 2
      camera.right = w / 2
      camera.top = h / 2
      camera.bottom = -h / 2
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      composer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    const bounds = { left: -width / 2, right: width / 2, top: height / 2, bottom: -height / 2 }

    // Collider rectangles (DOM buttons)
    let colliders: { left: number; right: number; top: number; bottom: number }[] = []
    const computeColliders = () => {
      const rects: { left: number; right: number; top: number; bottom: number }[] = []
      const crect = container.getBoundingClientRect()
      document.querySelectorAll("[data-particle-collider='true']").forEach((el) => {
        const r = (el as HTMLElement).getBoundingClientRect()
        const left = (r.left - crect.left) - (crect.width / 2)
        const right = (r.right - crect.left) - (crect.width / 2)
        const top = (crect.height / 2) - (r.top - crect.top)
        const bottom = (crect.height / 2) - (r.bottom - crect.top)
        rects.push({ left, right, top, bottom })
      })
      colliders = rects
    }
    computeColliders()

    // Animate
    const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute
    const velAttr = geometry.getAttribute('aVelocity') as THREE.BufferAttribute
    const sizeAttr = geometry.getAttribute('aSize') as THREE.BufferAttribute
    let frame = 0
    const animate = () => {
      const damping = 0.999
      const influence = 0.0025 // mouse velocity influence
      const attractRadius = 120

      for (let i = 0; i < count; i++) {
        const i3 = i * 3
        let x = posAttr.array[i3] as number
        let y = posAttr.array[i3 + 1] as number
        const z = posAttr.array[i3 + 2] as number
        let vx = velAttr.array[i3] as number
        let vy = velAttr.array[i3 + 1] as number

        // Mouse attraction/repulsion
        const dx = mouse.x - x
        const dy = mouse.y - y
        const dist2 = dx * dx + dy * dy
        if (dist2 < attractRadius * attractRadius) {
          const f = (theme === 'light' ? 1 : -1) * 0.0008 // light mode attract, dark mode repel
          vx += dx * f
          vy += dy * f
        }

        // Mouse movement wind
        vx += mouseVX * influence
        vy += mouseVY * influence

        // Update
        x += vx
        y += vy

        // Bounce off edges with a bit of energy loss
        const margin = 10 + sizeAttr.array[i]
        if (x < bounds.left + margin) { x = bounds.left + margin; vx = Math.abs(vx) * 0.9 }
        if (x > bounds.right - margin) { x = bounds.right - margin; vx = -Math.abs(vx) * 0.9 }
        if (y < bounds.bottom + margin) { y = bounds.bottom + margin; vy = Math.abs(vy) * 0.9 }
        if (y > bounds.top - margin) { y = bounds.top - margin; vy = -Math.abs(vy) * 0.9 }

        // Bounce off DOM colliders (buttons)
        for (let c = 0; c < colliders.length; c++) {
          const r = colliders[c]
          if (x > r.left && x < r.right && y > r.bottom && y < r.top) {
            // Determine nearest edge
            const dl = Math.abs(x - r.left)
            const dr = Math.abs(r.right - x)
            const dt = Math.abs(r.top - y)
            const db = Math.abs(y - r.bottom)
            const m = Math.min(dl, dr, dt, db)
            if (m === dl) { x = r.left - margin; vx = -Math.abs(vx) }
            else if (m === dr) { x = r.right + margin; vx = Math.abs(vx) }
            else if (m === dt) { y = r.top + margin; vy = Math.abs(vy) }
            else { y = r.bottom - margin; vy = -Math.abs(vy) }
            vx *= 0.9; vy *= 0.9
            break
          }
        }

        // Damping
        vx *= damping
        vy *= damping

        posAttr.array[i3] = x
        posAttr.array[i3 + 1] = y
        velAttr.array[i3] = vx
        velAttr.array[i3 + 1] = vy
      }

      posAttr.needsUpdate = true
      velAttr.needsUpdate = true
  if (composerRef.current) composerRef.current.render()
  else renderer.render(scene, camera)
      mouseVX *= 0.9
      mouseVY *= 0.9
      // Periodically recompute colliders in case layout changes
      if ((frame++ % 30) === 0) computeColliders()
      animationRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('particles:size', onParticleSize as EventListener)
      window.removeEventListener('resize', onResize)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
  geometry.dispose()
      material.dispose()
  shadowMaterial.dispose()
  composerRef.current?.dispose()
      renderer.dispose()
      if (renderer.domElement.parentElement === container) container.removeChild(renderer.domElement)
    }
  }, [primary, accent, theme])

  return <div ref={containerRef} className="absolute inset-0" />
}
