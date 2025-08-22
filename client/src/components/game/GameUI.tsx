import { usePlatformer } from "../../lib/stores/usePlatformer";
import { useAudio } from "../../lib/stores/useAudio";

export default function GameUI() {
  const { gamePhase, resetPlayer, startGame } = usePlatformer();
  const { isMuted, toggleMute } = useAudio();

  const handleStart = () => {
    if (gamePhase === "ready") {
      startGame();
    } else {
      resetPlayer();
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Controls info */}
      <div className="absolute top-4 left-4 bg-black bg-opacity-70 text-white p-4 rounded-lg pointer-events-auto">
        <h3 className="text-lg font-bold mb-2">Controls:</h3>
        <div className="text-sm space-y-1">
          <div>WASD / Arrow Keys: Move</div>
          <div>Space: Jump</div>
          <div>R: Restart</div>
          <div>M: Toggle Sound</div>
        </div>
        <button
          onClick={toggleMute}
          className="mt-2 px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm"
        >
          Sound: {isMuted ? "OFF" : "ON"}
        </button>
      </div>

      {/* Game status */}
      <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white p-4 rounded-lg">
        <div className="text-lg font-bold">
          Status: {gamePhase === "playing" ? "Playing" : gamePhase === "ended" ? "Won!" : "Ready"}
        </div>
        {gamePhase === "playing" && (
          <div className="text-sm mt-1 text-yellow-300">
            Reach the golden platform to win!
          </div>
        )}
      </div>

      {/* Start/Restart screen */}
      {gamePhase !== "playing" && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center pointer-events-auto">
          <div className="bg-white p-8 rounded-lg text-center max-w-md">
            <h1 className="text-3xl font-bold mb-4 text-gray-800">
              3D Platformer
            </h1>
            {gamePhase === "ready" && (
              <p className="text-gray-600 mb-6">
                Jump between platforms to reach the golden goal!
              </p>
            )}
            {gamePhase === "ended" && (
              <p className="text-green-600 mb-6 text-xl font-semibold">
                🎉 Congratulations! You won! 🎉
              </p>
            )}
            <button
              onClick={handleStart}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold"
            >
              {gamePhase === "ready" ? "Start Game" : "Play Again"}
            </button>
            <div className="mt-4 text-sm text-gray-500">
              Use WASD to move, Space to jump
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
