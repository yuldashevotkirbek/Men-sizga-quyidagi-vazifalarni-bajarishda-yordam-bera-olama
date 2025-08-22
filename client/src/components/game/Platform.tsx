import { useTexture } from "@react-three/drei";
import * as THREE from "three";

interface PlatformProps {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
  isGoal?: boolean;
}

export default function Platform({ position, size, color = "#4ecdc4", isGoal = false }: PlatformProps) {
  const grassTexture = useTexture("/textures/grass.png");
  const woodTexture = useTexture("/textures/wood.jpg");
  
  // Configure texture repeat
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(size[0] / 2, size[2] / 2);
  
  woodTexture.wrapS = woodTexture.wrapT = THREE.RepeatWrapping;
  woodTexture.repeat.set(size[0] / 2, size[2] / 2);

  return (
    <mesh position={position} receiveShadow>
      <boxGeometry args={size} />
      <meshLambertMaterial 
        color={isGoal ? "#ffd93d" : color}
        map={isGoal ? woodTexture : grassTexture}
      />
    </mesh>
  );
}
