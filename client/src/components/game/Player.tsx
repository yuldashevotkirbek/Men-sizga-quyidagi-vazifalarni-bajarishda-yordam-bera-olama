import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import { usePlatformer } from "../../lib/stores/usePlatformer";
import { useAudio } from "../../lib/stores/useAudio";
import { Controls } from "../../App";
import { GAME_CONFIG } from "../../lib/gameConfig";
import * as THREE from "three";

export default function Player() {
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
    
    // Handle horizontal movement
    if (keys.left) {
      newVelocity.x = Math.max(newVelocity.x - GAME_CONFIG.player.acceleration * delta, -GAME_CONFIG.player.maxSpeed);
      console.log("Moving left, velocity:", newVelocity.x);
    } else if (keys.right) {
      newVelocity.x = Math.min(newVelocity.x + GAME_CONFIG.player.acceleration * delta, GAME_CONFIG.player.maxSpeed);
      console.log("Moving right, velocity:", newVelocity.x);
    } else {
      // Apply friction
      newVelocity.x *= GAME_CONFIG.player.friction;
    }

    // Handle forward/backward movement
    if (keys.forward) {
      newVelocity.z = Math.max(newVelocity.z - GAME_CONFIG.player.acceleration * delta, -GAME_CONFIG.player.maxSpeed);
      console.log("Moving forward, velocity:", newVelocity.z);
    } else if (keys.backward) {
      newVelocity.z = Math.min(newVelocity.z + GAME_CONFIG.player.acceleration * delta, GAME_CONFIG.player.maxSpeed);
      console.log("Moving backward, velocity:", newVelocity.z);
    } else {
      // Apply friction
      newVelocity.z *= GAME_CONFIG.player.friction;
    }

    // Handle jumping
    if (keys.jump && Math.abs(newVelocity.y) < 0.1) {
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
