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
      {/* Controls info - Hidden on small screens when playing */}
      <div className={`absolute top-2 left-2 bg-black bg-opacity-70 text-white p-2 sm:p-4 rounded-lg pointer-events-auto transition-opacity ${gamePhase === "playing" ? "hidden sm:block" : "block"}`}>
        <h3 className="text-sm sm:text-lg font-bold mb-1 sm:mb-2">Boshqaruv:</h3>
        <div className="text-xs sm:text-sm space-y-1">
          <div className="hidden sm:block">WASD / O'qlar: Harakat</div>
          <div className="hidden sm:block">Space: Sakrash</div>
          <div className="hidden sm:block">R: Qayta boshlash</div>
          <div>M: Tovushni yoqish/o'chirish</div>
        </div>
        <button
          onClick={toggleMute}
          className="mt-1 sm:mt-2 px-2 sm:px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-xs sm:text-sm"
        >
          Tovush: {isMuted ? "O'CHIQ" : "YONIQ"}
        </button>
      </div>

      {/* Game status - Compact on mobile */}
      <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white p-2 sm:p-4 rounded-lg">
        <div className="text-sm sm:text-lg font-bold">
          {gamePhase === "playing" ? "O'ynash" : gamePhase === "ended" ? "Yutdingiz!" : "Tayyor"}
        </div>
        {gamePhase === "playing" && (
          <div className="text-xs sm:text-sm mt-1 text-yellow-300">
            Oltin platformaga yeting!
          </div>
        )}
      </div>

      {/* Start/Restart screen - Mobile optimized */}
      {gamePhase !== "playing" && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center pointer-events-auto p-4">
          <div className="bg-white p-4 sm:p-8 rounded-lg text-center max-w-sm sm:max-w-md w-full">
            <h1 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-gray-800">
              3D Platformer
            </h1>
            {gamePhase === "ready" && (
              <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
                Platformalar orasida sakrab, oltin maqsadga yeting!
              </p>
            )}
            {gamePhase === "ended" && (
              <p className="text-green-600 mb-4 sm:mb-6 text-lg sm:text-xl font-semibold">
                🎉 Tabriklaymiz! Yutdingiz! 🎉
              </p>
            )}
            <button
              onClick={handleStart}
              className="px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm sm:text-base w-full sm:w-auto"
            >
              {gamePhase === "ready" ? "O'yinni Boshlash" : "Qayta O'ynash"}
            </button>
            <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-gray-500">
              <div className="hidden sm:block">WASD tugmalari bilan harakatlaning, Space bilan sakrang</div>
              <div className="block sm:hidden">Ekrandagi tugmalardan foydalaning</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
