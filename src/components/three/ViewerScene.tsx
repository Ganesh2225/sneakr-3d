import { useEffect, useRef } from 'react'
import { Html, OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { hotspots } from '../../data/content'
import type { SneakerAppearance } from './SneakerModel'
import { SneakerModel } from './SneakerModel'
import { StudioLights } from './StudioLights'

type ViewerSceneProps = SneakerAppearance & {
  zoom: number
  resetToken: number
  activeHotspot: string | null
  onHotspotChange: (id: string | null) => void
}

export default function ViewerScene({ zoom, resetToken, activeHotspot, onHotspotChange, ...appearance }: ViewerSceneProps) {
  const controls = useRef<OrbitControlsImpl>(null)

  useEffect(() => {
    controls.current?.reset()
  }, [resetToken])

  useEffect(() => {
    const ctrl = controls.current
    if (!ctrl) return
    const camera = ctrl.object
    const direction = camera.position.clone().normalize()
    camera.position.copy(direction.multiplyScalar(zoom))
    ctrl.update()
  }, [zoom])

  return (
    <>
      <StudioLights />
      <SneakerModel {...appearance}>
      {hotspots.map((spot) => (
        <Html key={spot.id} position={spot.position} center zIndexRange={[20, 0]}>
          <div className="relative">
            <button
              type="button"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 bg-ember text-[10px] font-bold text-ink shadow-lg"
              aria-expanded={activeHotspot === spot.id}
              aria-label={`${spot.label} details`}
              onClick={() => onHotspotChange(activeHotspot === spot.id ? null : spot.id)}
            >
              +
            </button>
          </div>
        </Html>
      ))}
      </SneakerModel>
      <OrbitControls
        ref={controls}
        enablePan={false}
        enableZoom
        minDistance={1.6}
        maxDistance={4.2}
        makeDefault
      />
    </>
  )
}
