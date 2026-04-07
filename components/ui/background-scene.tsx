"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function BackgroundScene() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.domElement.style.position = "fixed"
    renderer.domElement.style.top = "0"
    renderer.domElement.style.left = "0"
    renderer.domElement.style.zIndex = "0"
    renderer.domElement.style.pointerEvents = "none"

    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 6

    // create a shader material that produces flowing, metallic, organic shapes
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uColorA: { value: new THREE.Color("#6b21a8") },
      uColorB: { value: new THREE.Color("#06b6d4") },
      uAccent: { value: new THREE.Color("#f97316") },
    }

    const vertexShader = `
      varying vec3 vPosition;
      varying vec2 vUv;
      uniform float uTime;
      // simple 3D noise from IQ (icnoise) style - small and good enough for organic displacement
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
      }

      void main() {
        vUv = uv;
        vPosition = position;
        // create layered sinusoidal + noise displacement
        float t = uTime * 0.6;
        float n = noise(uv * 6.0 + vec2(t * 0.2, t * 0.15));
        float disp = sin((position.y + t) * 1.5) * 0.25 + n * 0.6;
        vec3 newPosition = position + normal * disp;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
      }
    `

    const fragmentShader = `
      precision highp float;
      varying vec2 vUv;
      varying vec3 vPosition;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform vec2 uResolution;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform vec3 uAccent;

      float hash(float n) { return fract(sin(n) * 43758.5453123); }
      float noise(vec2 x){
        vec2 p = floor(x);
        vec2 f = fract(x);
        f = f*f*(3.0-2.0*f);
        float n = p.x + p.y*57.0;
        float res = mix(mix(hash(n+0.0), hash(n+1.0),f.x), mix(hash(n+57.0), hash(n+58.0),f.x),f.y);
        return res;
      }

      void main(){
        vec2 uv = vUv;
        vec2 m = uMouse / uResolution;
        float t = uTime * 0.5;

        // base organic field
        float field = 0.0;
        field += sin((uv.x + t) * 3.0) * 0.2;
        field += sin((uv.y - t) * 4.0) * 0.15;
        field += noise(uv * 3.0 + t * 0.3) * 0.6;

        // mouse ripple influence
        vec2 center = m;
        float d = length(uv - center);
        field += smoothstep(0.6, 0.0, d) * 1.4;

        // create a metal-like rim using view-dependent fresnel (approx)
        float fresnel = pow(1.0 - dot(normalize(vec3(uv - 0.5, 0.7)), vec3(0.0, 0.0, 1.0)), 1.5);

        // color gradient that shifts over time
        vec3 col = mix(uColorA, uColorB, 0.5 + 0.5 * sin(uTime * 0.25));
        // add accent highlights based on field and fresnel
        col += uAccent * smoothstep(0.2, 0.8, field) * 0.6;
        col *= 0.6 + 0.7 * smoothstep(-0.2, 0.8, field);

        // metallic sheen
        col += vec3(0.08) * fresnel;

        gl_FragColor = vec4(col, 1.0);
      }
    `

    const shaderMat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
    })

    const geo = new THREE.IcosahedronGeometry(2.2, 4)
    const mesh = new THREE.Mesh(geo, shaderMat)
    scene.add(mesh)

    // responsive particles that react to mouse and time
    const particleCount = 800
    const particlesGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const basePositions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const r = 3.5 + Math.random() * 14.0
      const theta = Math.random() * Math.PI * 2
      const phi = (Math.random() - 0.5) * Math.PI
      const x = Math.cos(theta) * Math.cos(phi) * r
      const y = Math.sin(phi) * r * 0.6
      const z = Math.sin(theta) * Math.cos(phi) * r
      positions[i * 3 + 0] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z
      basePositions[i * 3 + 0] = x
      basePositions[i * 3 + 1] = y
      basePositions[i * 3 + 2] = z
    }
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    const particlesMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.035,
      opacity: 0.9,
      transparent: true,
      depthWrite: false,
    })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    scene.add(particles)

    const light = new THREE.DirectionalLight(0xffffff, 0.8)
    light.position.set(5, 5, 5)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0xffffff, 0.2))

    let rafId: number

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      shaderMat.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight)
    }

    const mouse = new THREE.Vector2(0, 0)
    function onMove(e: MouseEvent) {
      mouse.x = e.clientX
      mouse.y = window.innerHeight - e.clientY
      shaderMat.uniforms.uMouse.value.set(mouse.x, mouse.y)
    }

    function onTouch(e: TouchEvent) {
      if (e.touches && e.touches.length > 0) {
        mouse.x = e.touches[0].clientX
        mouse.y = window.innerHeight - e.touches[0].clientY
        shaderMat.uniforms.uMouse.value.set(mouse.x, mouse.y)
      }
    }

    window.addEventListener("resize", onResize)
    window.addEventListener("mousemove", onMove)
    window.addEventListener("touchmove", onTouch)

    const clock = new THREE.Clock()
    function animate() {
      const t = clock.getElapsedTime()
      shaderMat.uniforms.uTime.value = t

      // subtle rotation and wobble
      mesh.rotation.x = Math.sin(t * 0.12) * 0.08
      mesh.rotation.y = t * 0.12

      // update particles with wave + mouse influence
      const pAttr = particles.geometry.getAttribute("position") as THREE.BufferAttribute
      for (let i = 0; i < particleCount; i++) {
        const ix = i * 3
        const bx = basePositions[ix + 0]
        const by = basePositions[ix + 1]
        const bz = basePositions[ix + 2]
        const n = Math.sin((bx + t * 0.8) * 0.4) + Math.cos((bz - t * 0.6) * 0.35)
        // mouse repulsion
        const mx = (mouse.x / window.innerWidth - 0.5) * 2
        const my = (mouse.y / window.innerHeight - 0.5) * 2
        const dist = Math.hypot(bx * 0.12 - mx * 6.0, by * 0.12 - my * 6.0)
        const repel = Math.max(0, 1.5 - dist) * 0.6
        pAttr.array[ix + 0] = bx + Math.sin(t * 0.6 + i) * 0.12 * n + (bx * 0.02) * repel
        pAttr.array[ix + 1] = by + Math.cos(t * 0.5 + i) * 0.08 * n + (by * 0.02) * repel
        pAttr.array[ix + 2] = bz + Math.sin(t * 0.4 + i) * 0.10 * n + (bz * 0.02) * repel
      }
      pAttr.needsUpdate = true

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("touchmove", onTouch)
      // clean up three objects
      renderer.dispose()
      geo.dispose()
      shaderMat.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement)
      scene.clear()
    }
  }, [])

  return <div ref={containerRef} aria-hidden className="pointer-events-none" />
}
