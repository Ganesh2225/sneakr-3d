import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '../ui/Button'
import { FallbackImage } from '../three/FallbackImage'
import { LazyCanvas } from '../three/LazyCanvas'
import { useIsMobile } from '../../hooks/useIsMobile'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const HeroScene = lazy(() => import('../three/HeroScene'))

export function Hero() {
  const mobile = useIsMobile()
  const reduced = usePrefersReducedMotion()

  return (
    <section className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-6 px-4 pb-16 pt-8 lg:grid-cols-2 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-ember">Immersive studio</p>
        <motion.h1
          className="font-display mt-4 text-[18vw] leading-[0.85] text-white sm:text-8xl lg:text-9xl"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          STEP INTO
          <br />
          THE FUTURE.
        </motion.h1>
        <p className="mt-5 max-w-md text-lg text-mist">Experience sneakers beyond imagination.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/shop">Explore collection</Button>
          <Button to="/shop/aether-pulse" variant="ghost">
            Shop now
          </Button>
        </div>
      </div>
      <div className="relative h-[320px] sm:h-[520px]">
        <div className="absolute inset-8 rounded-full bg-ember/20 blur-3xl" aria-hidden="true" />
        <LazyCanvas
          className="relative h-full w-full"
          dprMax={mobile ? 1.2 : 1.6}
          camera={{ position: [0, 0.12, mobile ? 3.7 : 2.8], fov: mobile ? 34 : 32 }}
          fallback={
            <FallbackImage
              src="/images/fallback-sneaker.webp"
              alt="Aether Pulse sneaker, studio view"
              className="h-full w-full object-contain"
            />
          }
        >
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </LazyCanvas>
      </div>
      <Link
        to="/#collection"
        className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-mist"
      >
        <span>Scroll</span>
        <span className={`h-10 w-px bg-gradient-to-b from-ember to-transparent ${reduced ? '' : 'animate-pulse'}`} />
      </Link>
    </section>
  )
}
