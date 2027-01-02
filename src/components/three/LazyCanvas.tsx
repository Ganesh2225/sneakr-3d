import { Suspense, lazy, useCallback, useEffect, useState, type ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { CanvasErrorBoundary } from './CanvasErrorBoundary'

const Canvas = lazy(() => import('@react-three/fiber').then((mod) => ({ default: mod.Canvas })))

type LazyCanvasProps = {
  fallback: ReactNode
  children: ReactNode
  className?: string
  camera?: { position: [number, number, number]; fov: number }
  dprMax?: number
}

function SceneReady({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady()
  }, [onReady])
  return null
}

export function LazyCanvas({
  fallback,
  children,
  className,
  camera = { position: [0, 0.2, 2.6], fov: 35 },
  dprMax = 1.6,
}: LazyCanvasProps) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [ready, setReady] = useState(false)
  const [seenInView, setSeenInView] = useState(inView)
  const markReady = useCallback(() => setReady(true), [])

  if (inView !== seenInView) {
    setSeenInView(inView)
    if (!inView) setReady(false)
  }

  return (
    <div ref={ref} className={`relative ${className ?? ''}`}>
      {!ready ? <div className="absolute inset-0 z-10">{fallback}</div> : null}
      {inView ? (
        <div className="relative h-full w-full">
          <CanvasErrorBoundary fallback={fallback}>
            <Suspense fallback={null}>
              <Canvas
                shadows="percentage"
                dpr={[1, dprMax]}
                camera={camera}
                gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
                onCreated={({ gl }) => {
                  gl.setClearColor(0x000000, 0)
                }}
              >
                <Suspense fallback={null}>
                  {children}
                  <SceneReady onReady={markReady} />
                </Suspense>
              </Canvas>
            </Suspense>
          </CanvasErrorBoundary>
        </div>
      ) : null}
    </div>
  )
}
