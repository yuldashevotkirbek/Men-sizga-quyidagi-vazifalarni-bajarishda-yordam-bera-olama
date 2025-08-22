import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { KeyboardControls } from "@react-three/drei";
import { usePlatformer } from "./lib/stores/usePlatformer";
import { useAudio } from "./lib/stores/useAudio";
import GameScene from "./components/game/GameScene";
import GameUI from "./components/game/GameUI";
import MobileControls from "./components/game/MobileControls";
import "@fontsource/inter";

// Define control keys for the game
enum Controls {
  forward = 'forward',
  backward = 'backward',
  left = 'left',
  right = 'right',
  jump = 'jump',
  restart = 'restart'
}

const controls = [
  { name: Controls.forward, keys: ["KeyW", "ArrowUp"] },
  { name: Controls.backward, keys: ["KeyS", "ArrowDown"] },
  { name: Controls.left, keys: ["KeyA", "ArrowLeft"] },
  { name: Controls.right, keys: ["KeyD", "ArrowRight"] },
  { name: Controls.jump, keys: ["Space"] },
  { name: Controls.restart, keys: ["KeyR"] },
];

function App() {
  const { gamePhase, initializeGame } = usePlatformer();
  const { toggleMute } = useAudio();
  
  // Mobile controls state
  const [mobileControls, setMobileControls] = useState({ x: 0, z: 0 });
  const [mobileJump, setMobileJump] = useState(false);

  useEffect(() => {
    // Initialize the game when the app loads
    initializeGame();
    
    // Setup audio
    const backgroundMusic = new Audio("/sounds/background.mp3");
    const hitSound = new Audio("/sounds/hit.mp3");
    const successSound = new Audio("/sounds/success.mp3");
    
    backgroundMusic.loop = true;
    backgroundMusic.volume = 0.3;
    
    // Note: Audio will be handled by the useAudio store when unmuted
  }, [initializeGame]);

  // Add keyboard listener for mute toggle
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'm' || event.key === 'M') {
        toggleMute();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [toggleMute]);

  // Mobile control handlers
  const handleMobileMove = (direction: { x: number; z: number }) => {
    setMobileControls(direction);
  };

  const handleMobileJump = () => {
    setMobileJump(true);
    // Reset jump after a short delay to prevent continuous jumping
    setTimeout(() => setMobileJump(false), 100);
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <KeyboardControls map={controls}>
        <Canvas
          shadows
          camera={{
            position: [0, 5, 10],
            fov: window.innerWidth < 768 ? 85 : 75, // Wider FOV on mobile
            near: 0.1,
            far: 1000
          }}
          gl={{
            antialias: window.innerWidth > 768, // Disable antialiasing on mobile for performance
            powerPreference: "high-performance",
            alpha: false, // Better performance
            stencil: false, // Better performance
            depth: true
          }}
          performance={{
            min: 0.5 // Adaptive performance
          }}
        >
          <color attach="background" args={["#87CEEB"]} />
          
          <Suspense fallback={null}>
            <GameScene mobileControls={mobileControls} mobileJump={mobileJump} />
          </Suspense>
        </Canvas>
        
        <GameUI />
        <MobileControls onMove={handleMobileMove} onJump={handleMobileJump} />
      </KeyboardControls>
    </div>
  );
}

export default App;
export { Controls };
