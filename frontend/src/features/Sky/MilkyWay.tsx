import { useLoader, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import useLoadingStore from "../../store/useLoadingStore";
import useSkySelectionStore from "../../store/useSkySelectionStore";

const texturePath = "/textures/milkyway_2020_4k.webp";

useLoader.preload(THREE.TextureLoader, texturePath);

// Sphere with milky way texture in celestial coordinates
// https://svs.gsfc.nasa.gov/4851
// Converted from the linear EXR to sRGB WebP (values were already in [0, 1])
export default function MilkyWay({ radius }: { radius: number }) {
  const texture = useLoader(THREE.TextureLoader, texturePath);
  const configuredTexture = useMemo(() => {
    const nextTexture = texture.clone();
    nextTexture.colorSpace = THREE.SRGBColorSpace;
    nextTexture.repeat.x = -1;
    nextTexture.center.set(0.5, 0.5);
    return nextTexture;
  }, [texture]);

  const meshRef = useRef<THREE.Mesh>(null);
  const isLoaded = useLoadingStore((state) => state.isLoaded);

  const clearSkySelection = useSkySelectionStore(
    (state) => state.clearSkySelection,
  );

  useEffect(() => {
    if (isLoaded && meshRef.current) {
      gsap.to(meshRef.current.material, {
        opacity: 1,
        duration: 5,
        ease: "power2.out",
      });
    }
  }, [isLoaded]);

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    if (e.button === 0) {
      e.stopPropagation();
      clearSkySelection();
    }
  };

  if (!texture)
    return (
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshStandardMaterial color="#ff0000" side={THREE.BackSide} />
      </mesh>
    );

  return (
    <mesh
      position={[0, 0, 0]}
      ref={meshRef}
      renderOrder={0}
      onPointerDown={handlePointerDown}
    >
      <sphereGeometry args={[radius, 32, 32]} />
      <meshBasicMaterial
        map={configuredTexture}
        side={THREE.BackSide}
        opacity={0}
        transparent
        depthWrite={false}
        color={[1.5, 1.5, 1.5]}
      />
    </mesh>
  );
}
