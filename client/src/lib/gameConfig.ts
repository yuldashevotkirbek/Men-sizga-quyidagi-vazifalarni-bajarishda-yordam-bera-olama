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
    offsetY: 5,
    offsetZ: 10,
    followSpeed: 0.05
  }
} as const;
