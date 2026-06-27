import { useEffect, useRef } from 'react'
import { gsap } from '../utils/gsapSetup'
import '../styles/stage1.css'

export default function Stage1Arrival({ scrollProgress }) {
  const subtitleRef = useRef(null)
  const titleRef = useRef(null)
  const descRef = useRef(null)
  const ctaRef = useRef(null)
  const indicatorRef = useRef(null)
  const bgRef = useRef(null)

  useEffect(() => {
    // Set initial transforms via GSAP (not inline styles) so clearProps works cleanly
    gsap.set(subtitleRef.current, { opacity: 0, y: 15 })
    gsap.set(titleRef.current, { opacity: 0, y: 30 })
    gsap.set(descRef.current, { opacity: 0, y: 20 })
    gsap.set(ctaRef.current, { opacity: 0, y: 20 })
    gsap.set(indicatorRef.current, { opacity: 0 })

    const tl = gsap.timeline({
      delay: 0.4,
      onComplete: () => {
        gsap.set(
          [subtitleRef.current, titleRef.current, descRef.current, ctaRef.current],
          { clearProps: 'transform,opacity' }
        )
      },
    })

    // Subtitle
    tl.to(subtitleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out',
    }, 0.5)

    // Title
    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
    }, 0.8)

    // Description
    tl.to(descRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out',
    }, 1.2)

    // CTA
    tl.to(ctaRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power2.out',
    }, 1.6)

    // Scroll indicator
    tl.to(indicatorRef.current, {
      opacity: 1,
      duration: 0.5,
    }, 2.0)

    return () => tl.kill()
  }, [])

  // Parallax effect: background moves slower than scroll (0.4x speed)
  const parallaxOffset = scrollProgress * 100 * 0.4

  // Apply parallax transform to background
  useEffect(() => {
    if (bgRef.current) {
      bgRef.current.style.transform = `translateY(${parallaxOffset}px) scale(1.1)`
    }
  }, [parallaxOffset])

  // Dead zone: no fade for the first 4% of scroll, fully faded by 16%
  const fadeStart = 0.04
  const fadeEnd = 0.16
  const fadeOut = scrollProgress <= fadeStart
    ? 1
    : Math.max(0, 1 - (scrollProgress - fadeStart) / (fadeEnd - fadeStart))

  return (
    <div className="stage-section stage1" style={{ opacity: fadeOut }}>
      {/* Background image with parallax */}
      <div ref={bgRef} className="stage1__bg" />

      {/* Subtle glow behind shoe area */}
      <div className="stage1__glow" />

      {/* Right-side light ray */}
      <div className="stage1__light-ray" />

      {/* Header / Nav */}
      <header className="stage1__header">
        <div className="stage1__logo">SOLE</div>
        <nav>
          <ul className="stage1__nav">
            <li className="stage1__nav-link">Men</li>
            <li className="stage1__nav-link">Women</li>
            <li className="stage1__nav-link">New Arrivals</li>
            <li className="stage1__nav-link">Sale</li>
            <li className="stage1__nav-icons">
              <span className="stage1__nav-icon">&#x1F50D;</span>
              <span className="stage1__nav-icon">&#x1F6D2;</span>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero text */}
      <div className="stage1__content">
        <p ref={subtitleRef} className="stage1__subtitle">
          New Collection 2026
        </p>
        <h1 ref={titleRef} className="stage1__title">
          <span>Step Into</span>
          <span>The Future.</span>
        </h1>
        <p ref={descRef} className="stage1__desc">
          Engineered for the streets. Built for the bold. Experience next-gen comfort with our revolutionary AirCore technology.
        </p>
        <button ref={ctaRef} className="stage1__cta">
          Explore Collection
          <span className="stage1__cta-arrow">→</span>
        </button>
      </div>

      {/* Scroll indicator */}
      <div ref={indicatorRef} className="scroll-indicator">
        <span className="scroll-indicator__text">Scroll</span>
        <div className="scroll-indicator__line" />
      </div>
    </div>
  )
}
