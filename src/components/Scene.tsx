'use client'

import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars, Sparkles, Environment, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei'
import { Suspense } from 'react'
import * as THREE from 'three'
import Diamond3D from './Diamond3D'

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])
  return isMobile
}

function GlitterParticles({ count = 2000, color = "#c9a962", radius = 15 }: { count?: number, color?: string, radius?: number }) {
  const ref = useRef<THREE.Points>(null)
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = radius * Math.cbrt(Math.random())
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
    }
    return pos
  }, [count, radius])

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.05
    }
  })

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [positions])

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.03}
        color={color}
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

export default function Scene() {
  const isMobile = useIsMobile()
  
  return (
    <div className="absolute inset-0 w-full h-full touch-none">
      <Canvas 
        camera={{ position: [0, 0, isMobile ? 10 : 8], fov: 45 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, isMobile ? 1.5 : 2]}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <AdaptiveDpr pixelated />
          <AdaptiveEvents />
          
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#c9a962" />
          
          <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <Diamond3D position={[0, 0, 0]} scale={isMobile ? 1.0 : 1.2} />
          </Float>
          
          {!isMobile && (
            <>
              <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
                <Diamond3D position={[-3, 1.5, -2]} scale={0.4} rotationSpeed={0.8} />
              </Float>
              
              <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
                <Diamond3D position={[3.5, -1, -1]} scale={0.5} rotationSpeed={1.2} />
              </Float>
            </>
          )}
          
          <Float speed={2.2} rotationIntensity={0.6} floatIntensity={0.4}>
            <Diamond3D position={[isMobile ? -1.5 : -2.5, -1.5, 0]} scale={isMobile ? 0.5 : 0.35} rotationSpeed={0.6} />
          </Float>
          
          <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.7}>
            <Diamond3D position={[isMobile ? 1.5 : 2, 2, -3]} scale={0.45} rotationSpeed={1} />
          </Float>

          <GlitterParticles count={isMobile ? 1000 : 3000} color="#c9a962" radius={15} />
          <GlitterParticles count={isMobile ? 800 : 2000} color="#ffffff" radius={12} />
          
          <Sparkles count={isMobile ? 50 : 100} scale={15} size={2} speed={0.4} color="#c9a962" />
          <Sparkles count={isMobile ? 50 : 100} scale={15} size={2} speed={0.3} color="#ffffff" />
          
          <Stars radius={50} depth={50} count={isMobile ? 1000 : 2000} factor={4} fade speed={0.5} />
          
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  )
}
