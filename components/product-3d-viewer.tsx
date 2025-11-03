"use client"

import { Suspense, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { RotateCw, Maximize2 } from "lucide-react"
import type * as THREE from "three"

interface Product3DViewerProps {
  productName: string
  color: string
}

// Simple 3D T-Shirt Model
function TShirtModel({ color }: { color: string }) {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current && !hovered) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <group ref={meshRef} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      {/* T-Shirt Body */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[2, 2.5, 0.3]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Left Sleeve */}
      <mesh position={[-1.3, 0.5, 0]} rotation={[0, 0, -0.3]} castShadow>
        <boxGeometry args={[0.8, 0.8, 0.3]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Right Sleeve */}
      <mesh position={[1.3, 0.5, 0]} rotation={[0, 0, 0.3]} castShadow>
        <boxGeometry args={[0.8, 0.8, 0.3]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Collar */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.1} />
      </mesh>
    </group>
  )
}

// Simple 3D Jacket Model
function JacketModel({ color }: { color: string }) {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current && !hovered) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <group ref={meshRef} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      {/* Jacket Body */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[2.2, 2.8, 0.4]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Left Sleeve */}
      <mesh position={[-1.4, 0.3, 0]} rotation={[0, 0, -0.2]} castShadow>
        <boxGeometry args={[0.9, 1.5, 0.4]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Right Sleeve */}
      <mesh position={[1.4, 0.3, 0]} rotation={[0, 0, 0.2]} castShadow>
        <boxGeometry args={[0.9, 1.5, 0.4]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Collar */}
      <mesh position={[0, 1.5, 0.1]} castShadow>
        <boxGeometry args={[0.8, 0.3, 0.2]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Zipper */}
      <mesh position={[0, 0, 0.21]} castShadow>
        <boxGeometry args={[0.1, 2.5, 0.05]} />
        <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.8} />
      </mesh>
    </group>
  )
}

// Simple 3D Pants Model
function PantsModel({ color }: { color: string }) {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current && !hovered) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <group ref={meshRef} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      {/* Waist */}
      <mesh position={[0, 1, 0]} castShadow>
        <boxGeometry args={[2, 0.5, 0.3]} />
        <meshStandardMaterial color={color} roughness={0.8} metalness={0.05} />
      </mesh>

      {/* Left Leg */}
      <mesh position={[-0.5, -0.3, 0]} castShadow>
        <boxGeometry args={[0.8, 2.5, 0.3]} />
        <meshStandardMaterial color={color} roughness={0.8} metalness={0.05} />
      </mesh>

      {/* Right Leg */}
      <mesh position={[0.5, -0.3, 0]} castShadow>
        <boxGeometry args={[0.8, 2.5, 0.3]} />
        <meshStandardMaterial color={color} roughness={0.8} metalness={0.05} />
      </mesh>
    </group>
  )
}

// Simple 3D Hoodie Model
function HoodieModel({ color }: { color: string }) {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current && !hovered) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <group ref={meshRef} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      {/* Hoodie Body */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[2.3, 2.6, 0.5]} />
        <meshStandardMaterial color={color} roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Left Sleeve */}
      <mesh position={[-1.4, 0.4, 0]} rotation={[0, 0, -0.25]} castShadow>
        <boxGeometry args={[0.9, 1.2, 0.5]} />
        <meshStandardMaterial color={color} roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Right Sleeve */}
      <mesh position={[1.4, 0.4, 0]} rotation={[0, 0, 0.25]} castShadow>
        <boxGeometry args={[0.9, 1.2, 0.5]} />
        <meshStandardMaterial color={color} roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Hood */}
      <mesh position={[0, 1.5, -0.2]} castShadow>
        <sphereGeometry args={[0.7, 16, 16, 0, Math.PI]} />
        <meshStandardMaterial color={color} roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Kangaroo Pocket */}
      <mesh position={[0, -0.5, 0.26]} castShadow>
        <boxGeometry args={[1.2, 0.6, 0.15]} />
        <meshStandardMaterial color={color} roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Drawstrings */}
      <mesh position={[-0.2, 1.3, 0.3]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.8, 8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} metalness={0.1} />
      </mesh>
      <mesh position={[0.2, 1.3, 0.3]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.8, 8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} metalness={0.1} />
      </mesh>
    </group>
  )
}

function Scene({ productName, color }: { productName: string; color: string }) {
  // Determine which model to show based on product name
  const getModel = () => {
    const name = productName.toLowerCase()
    if (name.includes("jacket") || name.includes("coat")) {
      return <JacketModel color={color} />
    } else if (name.includes("jean") || name.includes("pant") || name.includes("chino")) {
      return <PantsModel color={color} />
    } else if (name.includes("hoodie")) {
      return <HoodieModel color={color} />
    } else {
      return <TShirtModel color={color} />
    }
  }

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={5}
        maxDistance={12}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.5}
      />

      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
      <directionalLight position={[-5, 5, -5]} intensity={0.5} />

      {getModel()}

      <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} />
      <Environment preset="city" />
    </>
  )
}

function LoadingFallback() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        <p className="mt-4 text-sm text-muted-foreground">Loading 3D model...</p>
      </div>
    </div>
  )
}

export function Product3DViewer({ productName, color }: Product3DViewerProps) {
  const [resetTrigger, setResetTrigger] = useState(0)

  const handleReset = () => {
    setResetTrigger((prev) => prev + 1)
  }

  return (
    <Card className="relative overflow-hidden border-border bg-gradient-to-b from-muted/30 to-muted/10">
      <div className="aspect-square">
        <Canvas key={resetTrigger} shadows>
          <Suspense fallback={<LoadingFallback />}>
            <Scene productName={productName} color={color} />
          </Suspense>
        </Canvas>
      </div>

      {/* Controls Overlay */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
        <div className="rounded-lg border border-border bg-background/80 px-3 py-2 backdrop-blur-sm">
          <p className="text-xs text-muted-foreground">Drag to rotate • Scroll to zoom</p>
        </div>

        <Button variant="secondary" size="icon" onClick={handleReset} className="bg-background/80 backdrop-blur-sm">
          <RotateCw className="h-4 w-4" />
        </Button>
      </div>

      {/* Feature Badges */}
      <div className="absolute left-4 top-4 flex flex-col gap-2">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-background/80 px-3 py-1.5 backdrop-blur-sm">
          <Maximize2 className="h-3 w-3 text-primary" />
          <span className="text-xs font-medium text-foreground">360° View</span>
        </div>
      </div>
    </Card>
  )
}
