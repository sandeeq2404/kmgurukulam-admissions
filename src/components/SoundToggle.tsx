import { useState } from "react";
import { audioManager } from "../utils/audioManager";

export default function SoundToggle() {
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleSound = () => {
    audioManager.toggle();
    setIsPlaying(!isPlaying);
  };

  return (
    <button
      onClick={toggleSound}
      className="
        fixed bottom-20 right-4 z-50
        bg-red-500 hover:bg-red-600
        text-white text-lg
        w-12 h-12 flex items-center justify-center
        rounded-full shadow-lg transition-all
      "
    >
      {isPlaying ? "🔊" : "🔇"}
    </button>
  );
}