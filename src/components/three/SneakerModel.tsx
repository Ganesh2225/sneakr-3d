import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { MaterialLook } from '../../data/products'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

useGLTF.setDecoderPath('/draco/')

export type SneakerAppearance = {
  upper: string
  sole: string
  laces: string
  accent: string
  material: MaterialLook
}

type SneakerModelProps = SneakerAppearance & {
  float?: boolean
  cursorTilt?: boolean
  spin?: boolean
  children?: ReactNode
}

const MATERIAL: Record<MaterialLook, { roughness: number; metalness: number; clearcoat: number; sheen: number }> = {
  leather: { roughness: 0.42, metalness: 0.04, clearcoat: 0.25, sheen: 0.15 },
  knit: { roughness: 0.78, metalness: 0.0, clearcoat: 0.0, sheen: 0.45 },
  suede: { roughness: 0.9, metalness: 0.0, clearcoat: 0.0, sheen: 0.7 },
  glossy: { roughness: 0.16, metalness: 0.12, clearcoat: 1, sheen: 0.05 },
}

function applyLook(material: THREE.MeshPhysicalMaterial, color: string, look: MaterialLook, part: 'upper' | 'sole' | 'lace' | 'accent') {
  const spec = MATERIAL[look]
  material.color = new THREE.Color(color)
  if (part === 'upper') {
    material.roughness = spec.roughness
    material.metalness = spec.metalness
    material.clearcoat = spec.clearcoat
    material.sheen = spec.sheen
    material.sheenColor = new THREE.Color(color)
  } else if (part === 'sole') {
    material.roughness = look === 'glossy' ? 0.28 : 0.55
    material.metalness = 0.02
    material.clearcoat = look === 'glossy' ? 0.6 : 0.08
  } else if (part === 'lace') {
    material.roughness = 0.62
    material.metalness = 0
    material.clearcoat = 0
  } else {
    material.roughness = look === 'glossy' ? 0.2 : 0.35
    material.metalness = look === 'glossy' ? 0.15 : 0.04
    material.clearcoat = look === 'glossy' ? 0.8 : 0.2
  }
  material.needsUpdate = true
}

export function SneakerModel({
  upper,
  sole,
  laces,
  accent,
  material,
  float = false,
  cursorTilt = false,
  spin = false,
  children,
}: SneakerModelProps) {
  const group = useRef<THREE.Group>(null)
  const reduced = usePrefersReducedMotion()
  const gltf = useGLTF('/models/sneakr-sneaker.glb')
  const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene])

  useEffect(() => {
    scene.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return
      child.castShadow = true
      child.receiveShadow = true
      const source = child.material
      const physical =
        source instanceof THREE.MeshPhysicalMaterial
          ? source.clone()
          : new THREE.MeshPhysicalMaterial({ color: '#888888' })
      child.material = physical

      const name = partName(child)
      if (name.includes('Upper') || name.includes('Tongue') || name.includes('Lining')) {
        applyLook(physical, upper, material, 'upper')
      } else if (name.includes('Midsole') || name.includes('Outsole')) {
        applyLook(physical, name.includes('Outsole') ? shade(sole, -0.35) : sole, material, 'sole')
      } else if (name.includes('Lace')) {
        applyLook(physical, laces, material, 'lace')
      } else if (name.includes('Accent') || name.includes('HeelTab')) {
        applyLook(physical, accent, material, 'accent')
      } else if (name.includes('Eyelet')) {
        physical.color = new THREE.Color('#b9bdc6')
        physical.metalness = 0.85
        physical.roughness = 0.25
      }
    })
  }, [scene, upper, sole, laces, accent, material])

  useFrame((state, delta) => {
    const node = group.current
    if (!node) return
    if (spin && !reduced) node.rotation.y += delta * 0.35
    if (cursorTilt && !reduced) {
      const targetY = state.pointer.x * 0.55
      const targetX = -state.pointer.y * 0.22
      node.rotation.y = THREE.MathUtils.lerp(node.rotation.y, targetY, 0.06)
      node.rotation.x = THREE.MathUtils.lerp(node.rotation.x, targetX, 0.06)
    }
    if (float && !reduced) {
      node.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.035
    }
  })

  return (
    <group ref={group} dispose={null} rotation={[0.08, -0.85, 0.02]} scale={5.2}>
      <primitive object={scene} />
      {children}
    </group>
  )
}

function partName(object: THREE.Object3D): string {
  let current: THREE.Object3D | null = object
  while (current) {
    const name = current.name
    if (/Upper|Tongue|Lining|Midsole|Outsole|Lace|Accent|HeelTab|Eyelet/i.test(name)) {
      return name
    }
    current = current.parent
  }
  return object.name || object.parent?.name || ''
}

function shade(hex: string, amount: number): string {
  const color = new THREE.Color(hex)
  color.offsetHSL(0, 0, amount)
  return `#${color.getHexString()}`
}

useGLTF.preload('/models/sneakr-sneaker.glb')
