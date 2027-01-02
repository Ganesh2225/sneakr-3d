import { ContactShadows, Environment } from '@react-three/drei'
import { useIsMobile } from '../../hooks/useIsMobile'

export function StudioLights({ shadows = true }: { shadows?: boolean }) {
  const mobile = useIsMobile()
  return (
    <>
      <ambientLight intensity={0.35} />
      <spotLight
        position={[4, 6, 3]}
        angle={0.45}
        penumbra={0.8}
        intensity={mobile ? 18 : 28}
        castShadow={!mobile}
        shadow-mapSize-width={mobile ? 512 : 1024}
        shadow-mapSize-height={mobile ? 512 : 1024}
      />
      <spotLight position={[-4, 2, -2]} angle={0.5} penumbra={1} intensity={10} color="#ff5a1f" />
      <directionalLight position={[-2, 3, 4]} intensity={0.6} color="#ffffff" />
      <Environment files="/hdri/studio_small_09_1k.hdr" />
      {shadows ? (
        <ContactShadows
          position={[0, -0.55, 0]}
          opacity={mobile ? 0.35 : 0.55}
          scale={8}
          blur={mobile ? 2.2 : 2.8}
          far={2.4}
          resolution={mobile ? 256 : 512}
        />
      ) : null}
    </>
  )
}
