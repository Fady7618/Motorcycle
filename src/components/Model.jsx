import { useEffect, useState, useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import gsap from 'gsap'

function Model({ rotation = [0, Math.PI / 4, 0] }) {
  const modelRef = useRef()
  const [modelPath] = useState('/models/ducati.glb')
  const { scene } = useGLTF(modelPath)

  useEffect(() => {
    scene.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = true
        node.receiveShadow = true
      }
    })
  }, [scene])

  // Effect to animate rotation changes
  useEffect(() => {
    if (modelRef.current) {
      // Animate to new rotation when the rotation prop changes
      gsap.to(modelRef.current.rotation, {
        x: rotation[0],
        y: rotation[1],
        z: rotation[2],
        duration: 1.5,
        ease: "power2.inOut"
      });
    }
  }, [rotation]);

  return (
    <primitive 
      ref={modelRef}
      object={scene}
      scale={1.5}
      position={[0, -1, 0]} 
      // We're not setting rotation directly here anymore, since it's controlled by the useEffect
    />
  )
}

export default Model