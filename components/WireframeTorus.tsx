import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useControls } from "leva";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface WireframeTorusProps {
  scrollVelocity: React.MutableRefObject<number>;
}

export default function WireframeTorus({ scrollVelocity }: WireframeTorusProps) {
  const groupRef = useRef<THREE.Group>(null);
  const rotationY = useRef(0);
  const rotationSpeed = useRef(0.001);
  const lastScrollDirection = useRef(1);
  const smoothScale = useRef(1);

  const gltf = useGLTF("/glb/reds-3d-logo.gltf");

  const {
    enabled,
    logoScale,
    autoRotateSpeed, scrollRotateForce, maxRotationSpeed, rotationSmoothing,
    scaleReact, scaleSmoothing,
  } = useControls("Logo", {
    enabled: { value: true, label: "Enable" },
    logoScale: { value: 0.035, min: 0.001, max: 0.2, step: 0.001, label: "Scale" },
    autoRotateSpeed: { value: 0.003, min: 0, max: 0.02, step: 0.0005, label: "Auto Rotate" },
    scrollRotateForce: { value: 1.75, min: 0, max: 5, step: 0.05, label: "Scroll Rotate" },
    maxRotationSpeed: { value: 0.15, min: 0.005, max: 0.3, step: 0.005, label: "Max Rot Speed" },
    rotationSmoothing: { value: 0.09, min: 0.005, max: 0.2, step: 0.005, label: "Rot Smoothing" },
    scaleReact: { value: 0.02, min: 0, max: 0.5, step: 0.01, label: "Scale React" },
    scaleSmoothing: { value: 0.04, min: 0.01, max: 0.2, step: 0.01, label: "Scale Smoothing" },
  });

  // Compute the bounding box center so the logo is centered at world origin
  const centerOffset = useMemo(() => {
    const box = new THREE.Box3();
    gltf.scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const geomBox = new THREE.Box3().setFromBufferAttribute(
          mesh.geometry.attributes.position as THREE.BufferAttribute
        );
        box.union(geomBox);
      }
    });
    const center = new THREE.Vector3();
    box.getCenter(center);
    return center;
  }, [gltf]);

  // Clone the scene so material/transform mutations don't affect the cached GLTF
  const clonedScene = useMemo(() => gltf.scene.clone(true), [gltf]);

  useFrame((_state, delta) => {
    if (!groupRef.current || !enabled) return;

    const vel = scrollVelocity.current;

    // Track scroll direction
    if (Math.abs(vel) > 0.001) {
      lastScrollDirection.current = vel > 0 ? 1 : -1;
    }

    // Rotate only around Y so "REDS" stays horizontal
    const scrollContribution = vel * scrollRotateForce;
    const idleSpeed = autoRotateSpeed * lastScrollDirection.current;
    const targetSpeed = idleSpeed + scrollContribution;
    const clampedSpeed = THREE.MathUtils.clamp(targetSpeed, -maxRotationSpeed, maxRotationSpeed);

    rotationSpeed.current += (clampedSpeed - rotationSpeed.current) * rotationSmoothing;
    rotationY.current += rotationSpeed.current * delta * 60;

    groupRef.current.rotation.set(0, rotationY.current, 0);

    // Scale reacts to scroll velocity
    const targetScale = logoScale - Math.abs(vel) * scaleReact * 10 * logoScale;
    smoothScale.current += (targetScale - smoothScale.current) * scaleSmoothing;
    const s = smoothScale.current;
    groupRef.current.scale.set(s, s, s);
  });

  if (!enabled) return null;

  return (
    <>
      {/* Lights needed for the original MeshStandardMaterial */}
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <directionalLight position={[-5, -3, 5]} intensity={0.6} />

      {/* Outer group: scale + Y rotation (driven by useFrame) */}
      <group ref={groupRef} position={[0, 0, 0]}>
        {/* Inner group: offset to center the logo geometry at origin */}
        <group position={[-centerOffset.x, -centerOffset.y, -centerOffset.z]}>
          <primitive object={clonedScene} />
        </group>
      </group>
    </>
  );
}

useGLTF.preload("/glb/reds-3d-logo.gltf");
