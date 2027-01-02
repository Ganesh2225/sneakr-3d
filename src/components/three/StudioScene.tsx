import { OrbitControls } from '@react-three/drei'
import type { SneakerAppearance } from './SneakerModel'
import { SneakerModel } from './SneakerModel'
import { StudioLights } from './StudioLights'

export default function StudioScene(appearance: SneakerAppearance) {
  return (
    <>
      <StudioLights />
      <SneakerModel {...appearance} />
      <OrbitControls enablePan={false} minDistance={1.7} maxDistance={4} makeDefault />
    </>
  )
}
