import { useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { usePlatformer } from "../../lib/stores/usePlatformer";
import { useAudio } from "../../lib/stores/useAudio";
import Player from "./Player";
import Platform from "./Platform";
import Lighting from "./Lighting";
import { GAME_CONFIG } from "../../lib/gameConfig";

interface GameSceneProps {
  mobileControls?: {
    x: number;
    z: number;
  };
  mobileJump?: boolean;
}

export default function GameScene({ mobileControls, mobileJump }: GameSceneProps) {
  const { camera } = useThree();
  const { playerPosition, platforms, gamePhase, startGame } = usePlatformer();
  const { playSuccess } = useAudio();

  // Start the game when scene loads
  useEffect(() => {
    if (gamePhase === "ready") {
      startGame();
    }
  }, [gamePhase, startGame]);

  // Camera follows player
  useFrame(() => {
    if (gamePhase === "playing") {
      // Smooth camera follow
      const targetX = playerPosition.x;
      const targetY = playerPosition.y + GAME_CONFIG.camera.offsetY;
      const targetZ = playerPosition.z + GAME_CONFIG.camera.offsetZ;

      camera.position.lerp({ x: targetX, y: targetY, z: targetZ } as any, GAME_CONFIG.camera.followSpeed);
      camera.lookAt(playerPosition.x, playerPosition.y, playerPosition.z);
    }
  });

  // Play success sound when reaching goal
  useEffect(() => {
    if (gamePhase === "ended") {
      playSuccess();
    }
  }, [gamePhase, playSuccess]);

  return (
    <>
      <Lighting />
      
      {/* Ground plane */}
      <mesh position={[0, -2, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshLambertMaterial color="#8fbc8f" />
      </mesh>

      {/* Player */}
      <Player mobileControls={mobileControls} mobileJump={mobileJump} />

      {/* Platforms */}
      {platforms.map((platform: any, index: number) => (
        <Platform
          key={index}
          position={platform.position}
          size={platform.size}
          color={platform.color}
          isGoal={platform.isGoal}
        />
      ))}

      {/* Invisible death boundary */}
      <mesh position={[0, -10, 0]} visible={false}>
        <boxGeometry args={[1000, 1, 1000]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </>
  );
}
