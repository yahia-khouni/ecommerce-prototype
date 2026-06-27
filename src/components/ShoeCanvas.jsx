import { memo, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import ShoeModel from './ShoeModel'

export default memo(function ShoeCanvas() {
  return (
    <div className="canvas-wrapper">
      <Canvas
        camera={{ position: [0, 0.5, 5], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          {/* Key light — main spotlight from above */}
          <spotLight
            position={[0, 8, 3]}
            angle={0.3}
            penumbra={0.8}
            intensity={2.5}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />

          {/* Fill light — softer, from the side */}
          <directionalLight position={[5, 3, 5]} intensity={1} />

          {/* Rim/accent light — cool tint from behind */}
          <directionalLight position={[-4, 2, -3]} intensity={0.5} color="#6366f1" />

          {/* Subtle ambient so shadows aren't pitch black */}
          <ambientLight intensity={0.4} />

          {/* HDR environment for realistic reflections on shoe materials */}
          <Environment preset="city" />

          {/* The shoe */}
          <ShoeModel />

          {/* Ground shadow */}
          {/* <ContactShadows
            position={[0, -0.6, 0]}
            opacity={0.5}
            scale={10}
            blur={2.5}
            far={5}
          /> */}

          {/* Post-processing */}
          <EffectComposer multisampling={0}>
            <Bloom
              luminanceThreshold={0.85}
              luminanceSmoothing={0.5}
              intensity={0.5}
            />
            <Vignette eskil={false} offset={0.1} darkness={0.7} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
})
