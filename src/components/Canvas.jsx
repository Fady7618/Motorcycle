import { Canvas as ThreeCanvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { useRef } from 'react'
import Model from './Model'

function Canvas({ modelRotation = [0, Math.PI / 4, 0] }) {
  return (
    <ThreeCanvas
      camera={{ 
        position: [0, 1, 10], // Fixed camera position
        fov: 15               
      }}
      className="w-full h-[80vh]"
      shadows
    >
      <ambientLight intensity={0.5} />
      <spotLight 
        position={[10, 10, 10]}
        angle={0.15}
        penumbra={1}
        intensity={1}
        castShadow
      />
      <pointLight 
        position={[-10, -10, -10]}
        intensity={0.5}
      />
      
      <Model rotation={modelRotation} />
      
      <Environment preset="city" />
    </ThreeCanvas>
  )
}

export default Canvas