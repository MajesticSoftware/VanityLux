'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface Diamond3DProps {
  position?: [number, number, number]
  scale?: number
  rotationSpeed?: number
}

function createBrilliantCutDiamond() {
  const geometry = new THREE.BufferGeometry()
  
  const segments = 16
  const crownHeight = 0.35
  const pavilionDepth = 0.65
  const tableRadius = 0.45
  const girdleRadius = 1.0
  const crownAngle = 0.4
  
  const vertices: number[] = []
  const indices: number[] = []
  
  // Center top (table center)
  vertices.push(0, crownHeight, 0)
  
  // Table vertices (flat top)
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2
    vertices.push(
      Math.cos(angle) * tableRadius,
      crownHeight,
      Math.sin(angle) * tableRadius
    )
  }
  
  // Crown edge (where crown meets girdle)
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2
    vertices.push(
      Math.cos(angle) * girdleRadius,
      crownHeight * crownAngle,
      Math.sin(angle) * girdleRadius
    )
  }
  
  // Girdle vertices (widest part)
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2
    vertices.push(
      Math.cos(angle) * girdleRadius,
      0,
      Math.sin(angle) * girdleRadius
    )
  }
  
  // Pavilion point (bottom tip)
  vertices.push(0, -pavilionDepth, 0)
  
  const tableCenter = 0
  const tableStart = 1
  const crownStart = tableStart + segments
  const girdleStart = crownStart + segments
  const pavilionTip = girdleStart + segments
  
  // Table faces (top flat surface)
  for (let i = 0; i < segments; i++) {
    const next = (i + 1) % segments
    indices.push(tableCenter, tableStart + i, tableStart + next)
  }
  
  // Crown faces (angled top facets)
  for (let i = 0; i < segments; i++) {
    const next = (i + 1) % segments
    // Upper crown triangles
    indices.push(tableStart + i, crownStart + i, tableStart + next)
    indices.push(tableStart + next, crownStart + i, crownStart + next)
  }
  
  // Crown to girdle faces
  for (let i = 0; i < segments; i++) {
    const next = (i + 1) % segments
    indices.push(crownStart + i, girdleStart + i, crownStart + next)
    indices.push(crownStart + next, girdleStart + i, girdleStart + next)
  }
  
  // Pavilion faces (bottom cone)
  for (let i = 0; i < segments; i++) {
    const next = (i + 1) % segments
    indices.push(girdleStart + i, pavilionTip, girdleStart + next)
  }
  
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  
  return geometry
}

export default function Diamond3D({ 
  position = [0, 0, 0], 
  scale = 1,
  rotationSpeed = 0.5
}: Diamond3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  const geometry = useMemo(() => createBrilliantCutDiamond(), [])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.008 * rotationSpeed
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.1
    }
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale} rotation={[0.3, 0, 0]}>
      <primitive object={geometry} attach="geometry" />
      <meshPhysicalMaterial
        color="#ffffff"
        metalness={0.0}
        roughness={0.0}
        transmission={0.98}
        thickness={1.5}
        ior={2.417}
        clearcoat={1}
        clearcoatRoughness={0}
        envMapIntensity={2.5}
        reflectivity={1}
        transparent
        side={THREE.DoubleSide}
        attenuationColor="#f0f8ff"
        attenuationDistance={0.5}
      />
    </mesh>
  )
}
