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

    // A rotating soft-shaded mesh
    const geo = new THREE.IcosahedronGeometry(2.2, 2)
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0x7c3aed,
      roughness: 0.35,
      metalness: 0.3,
      transmission: 0.0,
      clearcoat: 0.2,
      emissive: 0x1e0830,
      emissiveIntensity: 0.2,
    })
    const mesh = new THREE.Mesh(geo, mat)
    scene.add(mesh)

    // subtle particle field
    const particlesGeo = new THREE.BufferGeometry()
    const particleCount = 300
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 40
    }
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    const particlesMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.08,
      opacity: 0.6,
      transparent: true,
    })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    scene.add(particles)

    const light = new THREE.DirectionalLight(0xffffff, 1)
    light.position.set(5, 5, 5)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))

    let rafId: number

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener("resize", onResize)

    const clock = new THREE.Clock()
    function animate() {
      const t = clock.getElapsedTime()
      mesh.rotation.x = t * 0.12
      mesh.rotation.y = t * 0.18
      particles.rotation.y = t * 0.02
      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", onResize)
      // clean up three objects
      renderer.dispose()
      geo.dispose()
      mat.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement)
      scene.clear()
    }
  }, [])

  return <div ref={containerRef} aria-hidden className="pointer-events-none" />
}
