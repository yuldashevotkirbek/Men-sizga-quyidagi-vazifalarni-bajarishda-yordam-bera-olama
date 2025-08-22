export const GAME_CONFIG = {
  player: {
    size: {
      width: 1,
      height: 1,
      depth: 1
    },
    maxSpeed: 8,
    acceleration: 25,
    jumpForce: 12,
    friction: 0.85
  },
  physics: {
    gravity: -25
  },
  camera: {
    offsetY: window.innerWidth < 768 ? 6 : 5,  // Higher camera on mobile
    offsetZ: window.innerWidth < 768 ? 12 : 10, // Further back on mobile
    followSpeed: 0.05
  }
} as const;
