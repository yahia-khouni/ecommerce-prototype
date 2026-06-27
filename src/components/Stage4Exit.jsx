import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../utils/gsapSetup'
import '../styles/stage4.css'

export default function Stage4Exit() {
  const sectionRef = useRef(null)
  const shockwaveRef = useRef(null)

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom center',
      scrub: 1,
      onUpdate: (self) => {
        const p = self.progress

        // Shockwave triggers in the last 30% of stage 4
        if (p > 0.7 && shockwaveRef.current) {
          const shockP = (p - 0.7) / 0.3
          gsap.set(shockwaveRef.current, {
            width: shockP * 600,
            height: shockP * 600,
            opacity: Math.max(0, 1 - shockP),
          })
        } else if (shockwaveRef.current) {
          gsap.set(shockwaveRef.current, { width: 0, height: 0, opacity: 0 })
        }
      },
    })

    return () => trigger.kill()
  }, [])

  return (
    <section ref={sectionRef} className="stage-section stage4">
      <div ref={shockwaveRef} className="stage4__shockwave" />
    </section>
  )
}
