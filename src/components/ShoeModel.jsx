import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { getScrollProgress } from '../hooks/useScrollProgress'

// Preload the model so it starts downloading immediately
useGLTF.preload('/models/nike_air_zoom_pegasus_36.glb')

/*
  Smooth exponential damping — feels more cinematic than linear lerp.
  factor: higher = snappier, lower = more cinematic lag
*/
function damp(current, target, factor, delta) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-factor * delta))
}

export default function ShoeModel() {
  const group = useRef()

  // Smooth state (mutable refs — no React re-renders, stays at 60fps)
  const smoothPos = useRef(new THREE.Vector3(0, -0.2, 0))
  const smoothRot = useRef(new THREE.Vector3(0.1, 0, 0.05))
  const smoothScale = useRef(1.4)

  // Load the real .glb model
  const { scene } = useGLTF('/models/nike_air_zoom_pegasus_36.glb')

  // Auto-center and normalize the model on first load
  useEffect(() => {
    if (!scene) return

    // Compute bounding box to normalize size and center
    const box = new THREE.Box3().setFromObject(scene)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())

    // Normalize: make the longest axis = 2 units
    const maxDim = Math.max(size.x, size.y, size.z)
    const scale = 2 / maxDim
    scene.scale.setScalar(scale)

    // Center the model at origin
    scene.position.set(
      -center.x * scale,
      -center.y * scale,
      -center.z * scale
    )

    // Enable shadows and upgrade materials for environment lighting
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
        if (child.material) {
          child.material.envMapIntensity = 1.2
          child.material.needsUpdate = true
        }
      }
    })
  }, [scene])

  useFrame((state, delta) => {
    if (!group.current) return

    const p = getScrollProgress()
    const t = state.clock.elapsedTime

    let tx, ty, tz, rx, ry, rz, sc

    // Base Y rotation: side profile faces camera
    const BASE_Y = Math.PI * 0.5

    // Stage 1: Hero (p < 0.15) — center-right, side view, gentle sway
    // if (p < 0.15) {
    //   tx = 0.8;   ty = -0.3;  tz = 0
    //   rx = 0.05
    //   ry = BASE_Y + Math.sin(t * 0.8) * 0.15
    //   rz = 0
    //   sc = 1.3
    // }
    tx = 0.8;   ty = -0.3;  tz = 0
    rx = 0.05
    ry = BASE_Y + Math.sin(t * 0.8) * 0.15
    rz = 0
    sc = 1.3
    // Stage 2: Features (0.15 → 0.45) — drift right, keep spinning slowly
    if (p < 0.45) {
      const sp = (p - 0.15) / 0.30
      tx = 0.8 + sp * 0.8
      ty = -0.3 + sp * 0.1
      tz = 0
      rx = 0.05 + sp * 0.15
      ry = BASE_Y + sp * 1.0 + Math.sin(t * 0.4) * 0.06
      rz = sp * 0.06
      sc = 1.3 + sp * 0.3
    }
    // Stage 3: Categories (0.45 → 0.60) — other side faces camera
    else if (p < 0.60) {
      const sp = (p - 0.45) / 0.15
      tx = 2.0;   ty = -0.2;  tz = 0
      rx = 0.2
      ry = BASE_Y + 1.0 + sp * Math.PI * 0.4 + Math.sin(t * 0.3) * 0.04
      rz = 0.06
      sc = 1.6
    }
    // Stage 4: Exit (0.60 → 0.75) — full 360 spin + launch
    else if (p < 0.75) {
      const sp = (p - 0.60) / 0.15
      if (sp < 0.5) {
        const spinP = sp / 0.5
        tx = 2.0;  ty = -0.2;  tz = 0
        rx = 0.2
        ry = BASE_Y + spinP * Math.PI * 2
        rz = 0.06
        sc = 1.6
      } else {
        const launchP = (sp - 0.5) / 0.5
        const eased = launchP * launchP * launchP
        tx = 2.0 + eased * 5
        ty = -0.2 - eased * 4
        tz = 0
        rx = 0.2
        ry = BASE_Y + Math.PI * 2 + launchP * 1.5
        rz = 0.06 + launchP * 0.5
        sc = 1.6 * (1 - eased)
      }
    }
    // Stage 5: Hidden (products)
    else {
      tx = 4;  ty = -3;  tz = 0
      rx = 0;  ry = BASE_Y;  rz = 0
      sc = 0
    }

    // Exponential damping for buttery smooth interpolation
    const df = 5

    smoothPos.current.x = damp(smoothPos.current.x, tx, df, delta)
    smoothPos.current.y = damp(smoothPos.current.y, ty, df, delta)
    smoothPos.current.z = damp(smoothPos.current.z, tz, df, delta)

    smoothRot.current.x = damp(smoothRot.current.x, rx, df, delta)
    smoothRot.current.y = damp(smoothRot.current.y, ry, df * 0.8, delta)
    smoothRot.current.z = damp(smoothRot.current.z, rz, df, delta)

    smoothScale.current = damp(smoothScale.current, sc, df * 1.5, delta)

    // Apply
    group.current.position.copy(smoothPos.current)
    group.current.rotation.set(smoothRot.current.x, smoothRot.current.y, smoothRot.current.z)
    const s = Math.max(smoothScale.current, 0)
    group.current.scale.setScalar(s)
    group.current.visible = s > 0.01
  })

  return (
    <group ref={group}>
      <primitive object={scene} />
    </group>
  )
}
