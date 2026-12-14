import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, MeshReflectorMaterial, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { SITE_CONFIG } from '../../config/site';

interface Hero3DProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

/**
 * Error boundary so non-WebGL environments fall back gracefully to a cinematic CSS stage.
 */
class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function WheelAssembly({
  position,
  scrollProgress,
}: {
  position: [number, number, number];
  scrollProgress: number;
}) {
  const spinRef = useRef<THREE.Group>(null);
  const spokeAngles = useMemo(
    () => Array.from({ length: 10 }, (_, i) => (i * Math.PI * 2) / 10),
    []
  );

  useFrame((_, delta) => {
    if (!spinRef.current) return;
    // Subtle wheel roll tied to scroll progression rather than idle spinning
    const targetRot = -scrollProgress * Math.PI * 1.4;
    spinRef.current.rotation.z = THREE.MathUtils.damp(
      spinRef.current.rotation.z,
      targetRot,
      5,
      delta
    );
  });

  return (
    <group position={position}>
      {/* Fixed brake caliper inside the rim */}
      <mesh position={[0.14, 0.05, position[2] > 0 ? 0.04 : -0.04]}>
        <boxGeometry args={[0.14, 0.2, 0.08]} />
        <meshStandardMaterial color="#D6B46C" metalness={0.8} roughness={0.25} />
      </mesh>

      <group ref={spinRef}>
        {/* Performance tire */}
        <mesh rotation={[0, 0, 0]} castShadow>
          <torusGeometry args={[0.36, 0.115, 20, 42]} />
          <meshStandardMaterial color="#0C0D10" roughness={0.78} metalness={0.12} />
        </mesh>
        {/* Outer brushed alloy barrel */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.275, 0.275, 0.2, 32]} />
          <meshStandardMaterial color="#252830" metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Brake rotor */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.21, 0.21, 0.05, 28]} />
          <meshStandardMaterial color="#585E6B" metalness={0.85} roughness={0.35} />
        </mesh>
        {/* Rim spokes */}
        {spokeAngles.map((angle, idx) => (
          <mesh
            key={idx}
            position={[
              Math.cos(angle) * 0.13,
              Math.sin(angle) * 0.13,
              position[2] > 0 ? 0.085 : -0.085,
            ]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[0.24, 0.022, 0.025]} />
            <meshStandardMaterial color="#C8CDD6" metalness={0.92} roughness={0.18} />
          </mesh>
        ))}
        {/* Center champagne cap */}
        <mesh
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, 0, position[2] > 0 ? 0.095 : -0.095]}
        >
          <cylinderGeometry args={[0.055, 0.055, 0.03, 20]} />
          <meshStandardMaterial color="#D6B46C" metalness={0.95} roughness={0.18} />
        </mesh>
      </group>
    </group>
  );
}

function SculptedGTCoupe({ scrollProgress }: { scrollProgress: number }) {
  const { bodyGeometry, canopyGeometry } = useMemo(() => {
    // Sleek fastback GT silhouette profile (left = rear, right = front)
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.15, 0.28);
    bodyShape.lineTo(-2.22, 0.56);
    bodyShape.quadraticCurveTo(-2.2, 0.86, -1.85, 0.94); // Rear deck & spoiler lip
    bodyShape.bezierCurveTo(-1.35, 1.02, -0.82, 1.32, -0.15, 1.34); // Fastback roof
    bodyShape.bezierCurveTo(0.32, 1.34, 0.68, 1.02, 1.02, 0.88); // Windshield rake
    bodyShape.bezierCurveTo(1.48, 0.84, 1.98, 0.72, 2.24, 0.54); // Sculpted hood
    bodyShape.quadraticCurveTo(2.34, 0.44, 2.28, 0.28); // Front splitter nose
    bodyShape.lineTo(1.75, 0.25);
    // Front wheel well cutout
    bodyShape.absarc(1.36, 0.36, 0.46, Math.PI * 1.05, -0.05, true);
    bodyShape.lineTo(0.9, 0.23);
    // Lower sill
    bodyShape.lineTo(-0.92, 0.23);
    // Rear wheel well cutout
    bodyShape.absarc(-1.38, 0.36, 0.46, Math.PI * 1.05, -0.05, true);
    bodyShape.lineTo(-2.15, 0.28);

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 1.66,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 1,
      bevelSize: 0.11,
      bevelThickness: 0.14,
      curveSegments: 32,
    };

    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, extrudeSettings);
    bodyGeo.translate(0, 0, -0.83);
    bodyGeo.computeVertexNormals();

    // Tinted glass canopy upper shell
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.45, 0.94);
    glassShape.bezierCurveTo(-0.95, 1.24, -0.5, 1.32, -0.12, 1.32);
    glassShape.bezierCurveTo(0.32, 1.32, 0.62, 1.02, 0.96, 0.9);
    glassShape.lineTo(-1.45, 0.94);

    const glassGeo = new THREE.ExtrudeGeometry(glassShape, {
      depth: 1.36,
      bevelEnabled: true,
      bevelSegments: 5,
      bevelSize: 0.05,
      bevelThickness: 0.08,
      curveSegments: 24,
    });
    glassGeo.translate(0, 0, -0.68);
    glassGeo.computeVertexNormals();

    return { bodyGeometry: bodyGeo, canopyGeometry: glassGeo };
  }, []);

  return (
    <group position={[0, 0.02, 0]}>
      {/* Main metallic obsidian body shell */}
      <mesh geometry={bodyGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#15181F"
          metalness={0.86}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={1.65}
        />
      </mesh>

      {/* Tinted glass greenhouse */}
      <mesh geometry={canopyGeometry} position={[0, 0.015, 0]}>
        <meshPhysicalMaterial
          color="#07090D"
          metalness={0.35}
          roughness={0.06}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={2.1}
        />
      </mesh>

      {/* Lower carbon splitter & side rocker trim */}
      <mesh position={[0.04, 0.21, 0]} castShadow>
        <boxGeometry args={[4.45, 0.07, 1.88]} />
        <meshStandardMaterial color="#0A0B0E" roughness={0.55} metalness={0.4} />
      </mesh>

      {/* Champagne-gold architectural pinstripe along lower flanks */}
      <mesh position={[0.02, 0.255, 0.95]}>
        <boxGeometry args={[1.76, 0.016, 0.015]} />
        <meshStandardMaterial
          color="#D6B46C"
          emissive="#D6B46C"
          emissiveIntensity={0.45}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0.02, 0.255, -0.95]}>
        <boxGeometry args={[1.76, 0.016, 0.015]} />
        <meshStandardMaterial
          color="#D6B46C"
          emissive="#D6B46C"
          emissiveIntensity={0.45}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Front signature champagne-gold DRL light blades */}
      <mesh position={[2.28, 0.52, 0.64]} rotation={[0, 0.15, -0.18]}>
        <boxGeometry args={[0.14, 0.028, 0.36]} />
        <meshStandardMaterial
          color="#FFF2D6"
          emissive="#E5C478"
          emissiveIntensity={2.4}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[2.28, 0.52, -0.64]} rotation={[0, -0.15, -0.18]}>
        <boxGeometry args={[0.14, 0.028, 0.36]} />
        <meshStandardMaterial
          color="#FFF2D6"
          emissive="#E5C478"
          emissiveIntensity={2.4}
          toneMapped={false}
        />
      </mesh>

      {/* Rear full-width sculpted crimson LED taillight blade */}
      <mesh position={[-2.23, 0.72, 0]}>
        <boxGeometry args={[0.05, 0.035, 1.56]} />
        <meshStandardMaterial
          color="#FF4A3D"
          emissive="#D6362C"
          emissiveIntensity={2.0}
          toneMapped={false}
        />
      </mesh>

      {/* Four multi-spoke alloy wheels */}
      <WheelAssembly position={[1.36, 0.36, 0.87]} scrollProgress={scrollProgress} />
      <WheelAssembly position={[1.36, 0.36, -0.87]} scrollProgress={scrollProgress} />
      <WheelAssembly position={[-1.38, 0.36, 0.87]} scrollProgress={scrollProgress} />
      <WheelAssembly position={[-1.38, 0.36, -0.87]} scrollProgress={scrollProgress} />
    </group>
  );
}

function StudioCameraRig({
  scrollProgress,
  reducedMotion,
}: {
  scrollProgress: number;
  reducedMotion: boolean;
}) {
  const { camera, pointer } = useThree();
  const lookAtTarget = useRef(new THREE.Vector3(0.45, 0.68, 0));

  useFrame((_, delta) => {
    const p = reducedMotion ? 0 : scrollProgress;

    // Choreographed camera arc across hero scroll:
    // 0.0 -> dramatic low front-right 3/4 view (leaves left side open for headline)
    // 0.5 -> sleek side flank glide
    // 1.0 -> elevated executive rear-quarter studio view
    const camX = THREE.MathUtils.lerp(4.2, -3.1, p) + (reducedMotion ? 0 : pointer.x * 0.25);
    const camY =
      THREE.MathUtils.lerp(1.22, 2.05, Math.pow(p, 1.2)) +
      (reducedMotion ? 0 : pointer.y * 0.12);
    const camZ =
      THREE.MathUtils.lerp(4.05, 4.45, Math.sin(p * Math.PI)) -
      p * 0.15;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, camX, 4.5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, camY, 4.5, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, camZ, 4.5, delta);

    // Offset look-at slightly left on desktop so the vehicle sits cleanly on the right-center stage
    const targetX = THREE.MathUtils.lerp(-0.55, 0.15, p);
    const targetY = THREE.MathUtils.lerp(0.62, 0.55, p);
    lookAtTarget.current.x = THREE.MathUtils.damp(lookAtTarget.current.x, targetX, 4.5, delta);
    lookAtTarget.current.y = THREE.MathUtils.damp(lookAtTarget.current.y, targetY, 4.5, delta);
    camera.lookAt(lookAtTarget.current);
  });

  return null;
}

/**
 * Optional external .glb showroom vehicle loader for production launch.
 * Automatically centers, scales to ~4.4m wheelbase footprint, and rests on y = 0.
 */
function GLBVehicleModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);

  const normalizedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxAxis = Math.max(size.x, size.y, size.z) || 1;
    const scale = 4.5 / maxAxis;
    clone.scale.setScalar(scale);

    // Recompute bounds after scaling so tires rest cleanly at y = -0.09
    const scaledBox = new THREE.Box3().setFromObject(clone);
    const scaledCenter = new THREE.Vector3();
    scaledBox.getCenter(scaledCenter);

    clone.position.x -= scaledCenter.x;
    clone.position.z -= scaledCenter.z;
    clone.position.y -= scaledBox.min.y + 0.09;

    return clone;
  }, [scene]);

  return <primitive object={normalizedScene} />;
}

function ShowroomScene({ scrollProgress, reducedMotion }: Hero3DProps) {
  const lightStripRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!lightStripRef.current || reducedMotion) return;
    // Subtle overhead studio light-bridge progression tied to scroll
    const targetX = THREE.MathUtils.lerp(0.8, -1.2, scrollProgress);
    lightStripRef.current.position.x = THREE.MathUtils.damp(
      lightStripRef.current.position.x,
      targetX,
      4,
      delta
    );
  });

  return (
    <>
      <color attach="background" args={['#07080A']} />
      <fog attach="fog" args={['#07080A', 7.5, 22]} />

      <StudioCameraRig scrollProgress={scrollProgress} reducedMotion={reducedMotion} />

      {/* Studio lighting */}
      <ambientLight intensity={0.28} />
      <spotLight
        position={[4.5, 6.5, 4.5]}
        angle={0.42}
        penumbra={0.85}
        intensity={90}
        color="#FFF4DA"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <spotLight
        position={[-5, 3.5, -4]}
        angle={0.5}
        penumbra={1}
        intensity={45}
        color="#9FB4D6"
      />
      <pointLight position={[0, 2.2, 3]} intensity={8} color="#D6B46C" />

      {/* Procedural studio HDR reflections */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={3.4}
            color="#F5E4BC"
            scale={[10, 1.8, 1]}
            position={[0, 4, -2]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#A9BBD9"
            scale={[8, 1.2, 1]}
            position={[-4, 2, 3]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="ring"
            intensity={2}
            color="#D6B46C"
            scale={3.5}
            position={[4, 1.5, 2]}
          />
        </group>
      </Environment>

      {/* Overhead subtle architectural light bar */}
      <mesh ref={lightStripRef} position={[0.8, 3.35, 0]}>
        <boxGeometry args={[4.6, 0.03, 0.14]} />
        <meshStandardMaterial
          color="#FFF3D6"
          emissive="#D6B46C"
          emissiveIntensity={1.8}
          toneMapped={false}
        />
      </mesh>

      {/* Subtle gold turntable boundary ring etched into studio floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.09, 0]}>
        <ringGeometry args={[2.95, 2.98, 96]} />
        <meshStandardMaterial
          color="#D6B46C"
          emissive="#D6B46C"
          emissiveIntensity={0.45}
          metalness={0.9}
          roughness={0.25}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Reflective obsidian showroom floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[42, 42]} />
        <MeshReflectorMaterial
          mirror={0.35}
          blur={[260, 80]}
          resolution={512}
          mixBlur={0.92}
          mixStrength={32}
          roughness={0.42}
          depthScale={1.05}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.35}
          color="#08090C"
          metalness={0.75}
        />
      </mesh>

      {SITE_CONFIG.heroModelUrl ? (
        <WebGLErrorBoundary fallback={<SculptedGTCoupe scrollProgress={scrollProgress} />}>
          <Suspense fallback={<SculptedGTCoupe scrollProgress={scrollProgress} />}>
            <GLBVehicleModel url={SITE_CONFIG.heroModelUrl} />
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        <SculptedGTCoupe scrollProgress={scrollProgress} />
      )}
    </>
  );
}

function HeroFallbackStage() {
  return (
    <div className="absolute inset-0 bg-[#07080A] overflow-hidden">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 68% 48%, rgba(214,180,108,0.16) 0%, rgba(17,19,23,0.4) 55%, #07080A 100%)',
        }}
      />
      <img
        src="/images/fleet/bmw-520d.jpg"
        alt="Executive Vehicle Studio Showcase"
        className="absolute right-0 bottom-12 w-full lg:w-[62%] h-[58%] object-contain opacity-45 mix-blend-lighten pointer-events-none"
      />
    </div>
  );
}

export function AutomotiveHero3D({ scrollProgress, reducedMotion }: Hero3DProps) {
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  if (!webglReady) {
    return <HeroFallbackStage />;
  }

  return (
    <WebGLErrorBoundary fallback={<HeroFallbackStage />}>
      <div className="absolute inset-0 pointer-events-none select-none">
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [4.2, 1.22, 4.05], fov: 36, near: 0.1, far: 60 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <ShowroomScene scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
