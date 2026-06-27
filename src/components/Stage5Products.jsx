import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../utils/gsapSetup'
import ProductCard from './ProductCard'
import products from '../data/products'
import '../styles/stage5.css'

export default function Stage5Products() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    // Header typewriter effect
    const headerEl = headerRef.current
    if (headerEl) {
      const text = 'Most Wanted'
      headerEl.textContent = ''
      const chars = text.split('')
      chars.forEach((char) => {
        const span = document.createElement('span')
        span.textContent = char === ' ' ? '\u00A0' : char
        span.style.opacity = '0'
        span.style.display = 'inline-block'
        headerEl.appendChild(span)
      })

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(headerEl.querySelectorAll('span'), {
            opacity: 1,
            duration: 0.05,
            stagger: 0.05,
            ease: 'none',
          })
        },
        once: true,
      })
    }

    // Cards stagger in
    const cards = cardsRef.current.filter(Boolean)
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 70%',
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          onComplete: () => gsap.set(cards, { clearProps: 'all' }),
        })
      },
      once: true,
    })
  }, [])

  return (
    <section ref={sectionRef} className="stage-section stage5">
      <h2 ref={headerRef} className="stage5__header">
        Most Wanted
      </h2>
      <div className="stage5__grid">
        {products.map((product, i) => (
          <div
            key={product.id}
            ref={(el) => (cardsRef.current[i] = el)}
            style={{ opacity: 0, transform: 'translateY(40px)' }}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  )
}
