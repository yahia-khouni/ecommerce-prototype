import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './utils/gsapSetup'
import useScrollProgress from './hooks/useScrollProgress'

import ShoeCanvas from './components/ShoeCanvas'
import Stage1Arrival from './components/Stage1Arrival'
import Stage2Features from './components/Stage2Features'
import Stage3Categories from './components/Stage3Categories'
import Stage4Exit from './components/Stage4Exit'
import Stage5Products from './components/Stage5Products'
import Navbar from './components/Navbar'

export default function App() {
  const scrollProgress = useScrollProgress()

  // Initialize Lenis smooth scroll synced with GSAP ticker
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    // Sync GSAP ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update)

    // Drive Lenis from GSAP ticker for perfect sync
    const tickerCallback = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tickerCallback)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      {/* Fixed 3D canvas */}
      <ShoeCanvas />

      {/* Navbar — visible from product section */}
      <Navbar visible={scrollProgress > 0.72} />

      {/* Scrollable content */}
      <div className="scroll-container">
        {/* Hero — 100vh */}
        <Stage1Arrival scrollProgress={scrollProgress} />

        {/* Features — 200vh */}
        <Stage2Features />

        {/* Categories — 100vh */}
        <Stage3Categories />

        {/* Exit — 100vh */}
        <Stage4Exit />

        {/* Product Grid — auto */}
        <Stage5Products />
      </div>
    </>
  )
}
