import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../utils/gsapSetup'
import '../styles/stage2.css'

const features = [
  {
    icon: '💎',
    title: 'AirCore Sole',
    desc: 'Ultra-lightweight cushioning that absorbs impact and returns energy with every step.',
  },
  {
    icon: '🧬',
    title: 'Carbon Flex Upper',
    desc: 'Adaptive fit technology that molds to your foot shape for unmatched comfort.',
  },
  {
    icon: '🌍',
    title: 'All-Terrain Grip',
    desc: 'Engineered tread pattern designed for every surface — from city streets to mountain trails.',
  },
]

export default function Stage2Features() {
  const sectionRef = useRef(null)
  const featuresRef = useRef([])
  const progressRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const featureEls = featuresRef.current.filter(Boolean)

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        const p = self.progress
        setProgress(p)

        // Check if we're within the Stage 2 section (with buffer at end)
        const inSection = p > 0 && p < 0.95

        featureEls.forEach((el, i) => {
          const segmentSize = 1 / features.length
          const segStart = i * segmentSize
          const segEnd = segStart + segmentSize

          // Track active feature
          if (p >= segStart && p < segEnd) {
            setActiveIndex(i)
          }

          const isLast = i === features.length - 1
          let opacity, xOffset

          // Hide all features when outside of Stage 2
          if (!inSection) {
            opacity = 0
            xOffset = -60
          } else if (p < segStart) {
            opacity = 0
            xOffset = -60
          } else if (p < segStart + segmentSize * 0.3) {
            // Entering
            const enterP = (p - segStart) / (segmentSize * 0.3)
            opacity = enterP
            xOffset = -60 + enterP * 60
          } else if (isLast) {
            // Last feature: fade out as we approach end of section
            if (p > 0.85) {
              const fadeOutP = (p - 0.85) / 0.1
              opacity = 1 - fadeOutP
              xOffset = 0
            } else {
              opacity = 1
              xOffset = 0
            }
          } else if (p < segEnd - segmentSize * 0.2) {
            // Fully visible
            opacity = 1
            xOffset = 0
          } else {
            // Exiting
            const exitP = (p - (segEnd - segmentSize * 0.2)) / (segmentSize * 0.2)
            opacity = 1 - exitP
            xOffset = 0
          }

          // Apply transform with vertical centering preserved
          gsap.set(el, {
            opacity,
            transform: `translateY(-50%) translateX(${xOffset}px)`
          })
        })
      },
      onLeave: () => {
        // Hide all features when leaving section
        setProgress(1)
        featureEls.forEach(el => {
          gsap.set(el, { opacity: 0, transform: 'translateY(-50%) translateX(-60px)' })
        })
      },
      onLeaveBack: () => {
        // Hide all features when scrolling back past section
        setProgress(0)
        featureEls.forEach(el => {
          gsap.set(el, { opacity: 0, transform: 'translateY(-50%) translateX(-60px)' })
        })
      }
    })

    return () => trigger.kill()
  }, [])

  return (
    <section ref={sectionRef} className="stage-section stage2">
      {/* Ambient background elements - only visible during Stage 2 */}
      <div className="stage2__grid" style={{ opacity: progress > 0.01 && progress < 0.98 ? 1 : 0, transition: 'opacity 0.5s ease' }} />
      <div className="stage2__glow stage2__glow--1" style={{ opacity: progress > 0.01 && progress < 0.98 ? 0.5 : 0, transition: 'opacity 0.5s ease' }} />
      <div className="stage2__glow stage2__glow--2" style={{ opacity: progress > 0.01 && progress < 0.98 ? 0.5 : 0, transition: 'opacity 0.5s ease' }} />
      <div className="stage2__glow stage2__glow--3" style={{ opacity: progress > 0.01 && progress < 0.98 ? 0.5 : 0, transition: 'opacity 0.5s ease' }} />

      {/* Horizontal accent lines */}
      <div className="stage2__lines" style={{ opacity: progress > 0.01 && progress < 0.98 ? 1 : 0, transition: 'opacity 0.5s ease' }}>
        <div className="stage2__line" />
        <div className="stage2__line" />
        <div className="stage2__line" />
      </div>

      {/* Scroll progress indicator */}
      <div ref={progressRef} className="stage2__progress" style={{ opacity: progress > 0.02 && progress < 0.95 ? 1 : 0, transition: 'opacity 0.3s ease' }}>
        <div className="stage2__progress-track">
          <div className="stage2__progress-fill" style={{ height: `${progress * 100}%` }} />
        </div>
        {features.map((_, i) => (
          <div
            key={i}
            className={`stage2__progress-dot ${activeIndex === i ? 'stage2__progress-dot--active' : ''}`}
          />
        ))}
      </div>

      {/* Feature content */}
      <div className="stage2__content">
        {features.map((f, i) => (
          <div
            key={f.title}
            ref={(el) => (featuresRef.current[i] = el)}
            className="stage2__feature"
          >
            <div className="stage2__feature-icon">{f.icon}</div>
            <h3 className="stage2__feature-title">{f.title}</h3>
            <p className="stage2__feature-desc">{f.desc}</p>
            <div className="stage2__feature-line" />
          </div>
        ))}
      </div>
    </section>
  )
}
