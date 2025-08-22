import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { GAME_CONFIG } from "../gameConfig";

export type GamePhase = "ready" | "playing" | "ended";

interface Vector3 {
  x: number;
  y: number;
  z: number;
}

interface Platform {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
  isGoal?: boolean;
}

interface PlatformerState {
  gamePhase: GamePhase;
  playerPosition: Vector3;
  playerVelocity: Vector3;
  platforms: Platform[];
  isGrounded: boolean;
  
  // Actions
  initializeGame: () => void;
  startGame: () => void;
  endGame: () => void;
  resetPlayer: () => void;
  updatePlayer: (position: Vector3, velocity: Vector3) => void;
  checkCollisions: () => void;
}

// Pre-calculated platform positions to avoid Math.random() in render
const PLATFORM_POSITIONS: Platform[] = [
  // Starting platform
  { position: [0, 0, 0], size: [4, 0.5, 4], color: "#4ecdc4" },
  
  // Jump sequence
  { position: [6, 1, 0], size: [3, 0.5, 3], color: "#95e1d3" },
  { position: [12, 2.5, 2], size: [3, 0.5, 3], color: "#a8e6cf" },
  { position: [18, 4, -1], size: [3, 0.5, 3], color: "#88d8c0" },
  { position: [24, 2, 3], size: [3, 0.5, 3], color: "#7fcdcd" },
  { position: [30, 3.5, 0], size: [3, 0.5, 3], color: "#6fb6d3" },
  
  // Longer jump
  { position: [38, 5, -2], size: [3, 0.5, 3], color: "#5a9ab2" },
  
  // Final platforms before goal
  { position: [44, 3, 1], size: [3, 0.5, 3], color: "#4a7c95" },
  { position: [50, 4.5, -1], size: [3, 0.5, 3], color: "#3a5f7d" },
  
  // Goal platform
  { position: [56, 6, 0], size: [4, 0.5, 4], color: "#ffd93d", isGoal: true },
];

export const usePlatformer = create<PlatformerState>()(
  subscribeWithSelector((set, get) => ({
    gamePhase: "ready",
    playerPosition: { x: 0, y: 2, z: 0 },
    playerVelocity: { x: 0, y: 0, z: 0 },
    platforms: PLATFORM_POSITIONS,
    isGrounded: false,

    initializeGame: () => {
      console.log("Initializing game...");
      set({ gamePhase: "ready" });
    },

    startGame: () => {
      console.log("Starting game...");
      set({ 
        gamePhase: "playing",
        playerPosition: { x: 0, y: 2, z: 0 },
        playerVelocity: { x: 0, y: 0, z: 0 },
        isGrounded: false
      });
    },

    endGame: () => {
      console.log("Game ended - Player reached goal!");
      set({ gamePhase: "ended" });
    },

    resetPlayer: () => {
      console.log("Resetting player...");
      set({
        gamePhase: "ready",
        playerPosition: { x: 0, y: 2, z: 0 },
        playerVelocity: { x: 0, y: 0, z: 0 },
        isGrounded: false
      });
    },

    updatePlayer: (position: Vector3, velocity: Vector3) => {
      set({ playerPosition: position, playerVelocity: velocity });
    },

    checkCollisions: () => {
      const { playerPosition, playerVelocity, platforms } = get();
      let newVelocity = { ...playerVelocity };
      let newPosition = { ...playerPosition };
      let grounded = false;

      // Check platform collisions
      for (const platform of platforms) {
        const [px, py, pz] = platform.position;
        const [pw, ph, pd] = platform.size;

        // AABB collision detection
        const playerHalfWidth = GAME_CONFIG.player.size.width / 2;
        const playerHalfHeight = GAME_CONFIG.player.size.height / 2;
        const playerHalfDepth = GAME_CONFIG.player.size.depth / 2;

        const platformHalfWidth = pw / 2;
        const platformHalfHeight = ph / 2;
        const platformHalfDepth = pd / 2;

        // Check if player is colliding with platform
        const colliding = 
          newPosition.x - playerHalfWidth < px + platformHalfWidth &&
          newPosition.x + playerHalfWidth > px - platformHalfWidth &&
          newPosition.y - playerHalfHeight < py + platformHalfHeight &&
          newPosition.y + playerHalfHeight > py - platformHalfHeight &&
          newPosition.z - playerHalfDepth < pz + platformHalfDepth &&
          newPosition.z + playerHalfDepth > pz - platformHalfDepth;

        if (colliding) {
          // Landing on top of platform
          if (newVelocity.y <= 0 && newPosition.y > py) {
            newPosition.y = py + platformHalfHeight + playerHalfHeight;
            newVelocity.y = 0;
            grounded = true;

            // Check if this is the goal platform
            if (platform.isGoal) {
              get().endGame();
            }
          }
        }
      }

      // Check for falling off the world
      if (newPosition.y < -5) {
        console.log("Player fell off the world!");
        get().resetPlayer();
        return;
      }

      // Update state
      set({ 
        playerPosition: newPosition, 
        playerVelocity: newVelocity,
        isGrounded: grounded
      });
    }
  }))
);
