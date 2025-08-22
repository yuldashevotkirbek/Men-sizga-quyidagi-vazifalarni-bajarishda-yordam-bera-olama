import { useRef, useEffect, useState } from "react";
import { usePlatformer } from "../../lib/stores/usePlatformer";

interface MobileControlsProps {
  onMove: (direction: { x: number; z: number }) => void;
  onJump: () => void;
}

export default function MobileControls({ onMove, onJump }: MobileControlsProps) {
  const [joystickPressed, setJoystickPressed] = useState(false);
  const [joystickPosition, setJoystickPosition] = useState({ x: 0, y: 0 });
  const joystickRef = useRef<HTMLDivElement>(null);
  const { gamePhase, resetPlayer } = usePlatformer();

  const handleJoystickStart = (event: React.TouchEvent | React.MouseEvent) => {
    event.preventDefault();
    setJoystickPressed(true);
    handleJoystickMove(event);
  };

  const handleJoystickMove = (event: React.TouchEvent | React.MouseEvent) => {
    if (!joystickPressed && event.type !== 'touchstart' && event.type !== 'mousedown') return;
    
    const joystick = joystickRef.current;
    if (!joystick) return;

    const rect = joystick.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let clientX: number;
    let clientY: number;

    if ('touches' in event) {
      if (event.touches.length === 0) return;
      clientX = event.touches[0].clientX;
      clientY = event.touches[0].clientY;
    } else {
      clientX = event.clientX;
      clientY = event.clientY;
    }

    const deltaX = clientX - centerX;
    const deltaY = clientY - centerY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    const maxDistance = 50;

    let normalizedX = deltaX / maxDistance;
    let normalizedY = deltaY / maxDistance;

    if (distance > maxDistance) {
      normalizedX = (deltaX / distance) * 1;
      normalizedY = (deltaY / distance) * 1;
    }

    setJoystickPosition({
      x: Math.max(-50, Math.min(50, deltaX)),
      y: Math.max(-50, Math.min(50, deltaY))
    });

    // Send movement data to parent
    onMove({
      x: normalizedX,
      z: normalizedY // Forward/backward in 3D space
    });
  };

  const handleJoystickEnd = () => {
    setJoystickPressed(false);
    setJoystickPosition({ x: 0, y: 0 });
    onMove({ x: 0, z: 0 });
  };

  useEffect(() => {
    const handleGlobalTouchEnd = () => {
      if (joystickPressed) {
        handleJoystickEnd();
      }
    };

    const handleGlobalMouseUp = () => {
      if (joystickPressed) {
        handleJoystickEnd();
      }
    };

    document.addEventListener('touchend', handleGlobalTouchEnd);
    document.addEventListener('mouseup', handleGlobalMouseUp);
    document.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });

    return () => {
      document.removeEventListener('touchend', handleGlobalTouchEnd);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
      document.removeEventListener('touchmove', (e) => e.preventDefault());
    };
  }, [joystickPressed]);

  return (
    <div className="absolute bottom-4 left-0 right-0 flex justify-between items-end px-4 pointer-events-none">
      {/* Virtual Joystick */}
      <div className="relative pointer-events-auto">
        <div
          ref={joystickRef}
          className="w-24 h-24 bg-black bg-opacity-30 rounded-full border-2 border-white border-opacity-50 flex items-center justify-center"
          onTouchStart={handleJoystickStart}
          onTouchMove={handleJoystickMove}
          onMouseDown={handleJoystickStart}
          onMouseMove={handleJoystickMove}
        >
          {/* Joystick knob */}
          <div
            className="w-8 h-8 bg-white bg-opacity-80 rounded-full transition-transform"
            style={{
              transform: `translate(${joystickPosition.x}px, ${joystickPosition.y}px)`
            }}
          />
        </div>
        <div className="text-white text-xs text-center mt-1 opacity-70">
          Harakat
        </div>
      </div>

      {/* Control buttons */}
      <div className="flex flex-col space-y-2 pointer-events-auto">
        {/* Jump button */}
        <button
          onTouchStart={(e) => {
            e.preventDefault();
            onJump();
          }}
          onMouseDown={(e) => {
            e.preventDefault();
            onJump();
          }}
          className="w-16 h-16 bg-blue-600 bg-opacity-80 rounded-full flex items-center justify-center text-white font-bold border-2 border-white border-opacity-50 active:bg-blue-700"
        >
          ↑
        </button>
        <div className="text-white text-xs text-center opacity-70">
          Sakrash
        </div>

        {/* Restart button (only show when game is not playing) */}
        {gamePhase !== "playing" && (
          <div className="mt-2">
            <button
              onTouchStart={(e) => {
                e.preventDefault();
                resetPlayer();
              }}
              onMouseDown={(e) => {
                e.preventDefault();
                resetPlayer();
              }}
              className="w-12 h-12 bg-red-600 bg-opacity-80 rounded-full flex items-center justify-center text-white text-xs border-2 border-white border-opacity-50 active:bg-red-700"
            >
              R
            </button>
            <div className="text-white text-xs text-center opacity-70 mt-1">
              Qayta
            </div>
          </div>
        )}
      </div>
    </div>
  );
}