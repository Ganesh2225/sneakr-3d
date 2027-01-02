import { SneakerModel } from './SneakerModel'
import { StudioLights } from './StudioLights'

export default function HeroScene() {
  return (
    <>
      <StudioLights />
      <SneakerModel
        upper="#141416"
        sole="#eceae6"
        laces="#f4f1ec"
        accent="#ff5a1f"
        material="leather"
        float
        cursorTilt
      />
    </>
  )
}
