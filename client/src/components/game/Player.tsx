import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import { usePlatformer } from "../../lib/stores/usePlatformer";
import { useAudio } from "../../lib/stores/useAudio";
import { Controls } from "../../App";
import { GAME_CONFIG } from "../../lib/gameConfig";
import * as THREE from "three";

interface PlayerProps {
  mobileControls?: {
    x: number;
    z: number;
  };
  mobileJump?: boolean;
}

export default function Player({ mobileControls, mobileJump }: PlayerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { 
    playerPosition, 
    playerVelocity, 
    gamePhase,
    updatePlayer, 
    checkCollisions,
    resetPlayer 
  } = usePlatformer();
  const { playHit } = useAudio();
  
  const [subscribeKeys, getKeys] = useKeyboardControls<Controls>();

  // Handle restart key
  useEffect(() => {
    return subscribeKeys(
      (state: any) => state.restart,
      (pressed: boolean) => {
        if (pressed && gamePhase !== "playing") {
          console.log("Restart key pressed");
          resetPlayer();
        }
      }
    );
  }, [subscribeKeys, resetPlayer, gamePhase]);

  useFrame((state, delta) => {
    if (!meshRef.current || gamePhase !== "playing") return;

    const keys = getKeys();
    let newVelocity = { ...playerVelocity };
    
    // Combine keyboard and mobile controls
    let moveX = 0;
    let moveZ = 0;
    let shouldJump = false;

    // Keyboard controls
    if (keys.left) moveX -= 1;
    if (keys.right) moveX += 1;
    if (keys.forward) moveZ -= 1;
    if (keys.backward) moveZ += 1;
    if (keys.jump) shouldJump = true;

    // Mobile controls (override keyboard if active)
    if (mobileControls && (Math.abs(mobileControls.x) > 0.1 || Math.abs(mobileControls.z) > 0.1)) {
      moveX = mobileControls.x;
      moveZ = mobileControls.z;
    }
    if (mobileJump) shouldJump = true;

    // Handle horizontal movement
    if (Math.abs(moveX) > 0.1) {
      const acceleration = GAME_CONFIG.player.acceleration * moveX;
      newVelocity.x = Math.max(
        Math.min(newVelocity.x + acceleration * delta, GAME_CONFIG.player.maxSpeed),
        -GAME_CONFIG.player.maxSpeed
      );
    } else {
      // Apply friction
      newVelocity.x *= GAME_CONFIG.player.friction;
    }

    // Handle forward/backward movement
    if (Math.abs(moveZ) > 0.1) {
      const acceleration = GAME_CONFIG.player.acceleration * moveZ;
      newVelocity.z = Math.max(
        Math.min(newVelocity.z + acceleration * delta, GAME_CONFIG.player.maxSpeed),
        -GAME_CONFIG.player.maxSpeed
      );
    } else {
      // Apply friction
      newVelocity.z *= GAME_CONFIG.player.friction;
    }

    // Handle jumping
    if (shouldJump && Math.abs(newVelocity.y) < 0.1) {
      newVelocity.y = GAME_CONFIG.player.jumpForce;
      playHit(); // Play sound when jumping
      console.log("Jumping! Velocity Y:", newVelocity.y);
    }

    // Apply gravity
    newVelocity.y += GAME_CONFIG.physics.gravity * delta;

    // Update position based on velocity
    const newPosition = {
      x: playerPosition.x + newVelocity.x * delta,
      y: playerPosition.y + newVelocity.y * delta,
      z: playerPosition.z + newVelocity.z * delta
    };

    // Check collisions and update player
    updatePlayer(newPosition, newVelocity);
    checkCollisions();

    // Update mesh position
    meshRef.current.position.set(playerPosition.x, playerPosition.y, playerPosition.z);
  });

  return (
    <mesh ref={meshRef} position={[playerPosition.x, playerPosition.y, playerPosition.z]} castShadow>
      <boxGeometry args={[GAME_CONFIG.player.size.width, GAME_CONFIG.player.size.height, GAME_CONFIG.player.size.depth]} />
      <meshLambertMaterial color="#ff6b6b" />
    </mesh>
  );
}
