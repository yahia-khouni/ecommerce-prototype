import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../utils/gsapSetup'
import '../styles/stage3.css'

const categories = [
  {
    label: 'Running',
    count: '48 Products',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
  },
  {
    label: 'Casual',
    count: '36 Products',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&q=80',
  },
  {
    label: 'Sport',
    count: '29 Products',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80',
  },
  {
    label: 'Limited Edition',
    count: '12 Products',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&q=80',
  },
]

export default function Stage3Categories() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const subtitleRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean)

    // Set initial hidden state
    gsap.set(headerRef.current, { opacity: 0, y: 30 })
    gsap.set(subtitleRef.current, { opacity: 0, y: 20 })
    gsap.set(cards, { opacity: 0, y: 40 })

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(headerRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
        })
        gsap.to(subtitleRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: 0.15,
          ease: 'power2.out',
        })
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          delay: 0.3,
          ease: 'power3.out',
        })
      },
      once: true,
    })
  }, [])

  return (
    <section ref={sectionRef} className="stage-section stage3">
      <div className="stage3__content">
        <h2 ref={headerRef} className="stage3__header">Shop by Category</h2>
        <p ref={subtitleRef} className="stage3__subtitle">Find the perfect pair for every occasion</p>
        <div className="stage3__grid">
          {categories.map((cat, i) => (
            <div
              key={cat.label}
              ref={(el) => (cardsRef.current[i] = el)}
              className="stage3__card"
            >
              <img
                src={cat.image}
                alt={cat.label}
                className="stage3__card-img"
                loading="lazy"
              />
              <div className="stage3__card-overlay" />
              <div className="stage3__card-label">
                {cat.label}
                <span className="stage3__card-count">{cat.count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
