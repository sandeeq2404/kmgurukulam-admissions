import { useEffect } from "react";
import { audioManager } from "../utils/audioManager";

type Props = {
  onComplete: () => void;
};

export default function LoadingScreen({ onComplete }: Props) {
  useEffect(() => {
    // 🎵 Start music (already unlocked from click)
    audioManager.playBackground();

    // 🖼️ Preload important images
    const images = ["/images/collage.webp", "/images/hero.webp"];
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white text-center px-6">

      <h1 className="heading-font text-xl text-gray-700 mb-3">
        Preparing a beautiful beginning...
      </h1>

      <p className="text-gray-500 text-sm">
        A joyful journey is about to begin 💛
      </p>

      {/* LOADING DOTS */}
      <div className="mt-6 flex gap-2">
        <span className="w-2.5 h-2.5 bg-yellow-400 rounded-full animate-bounce"></span>
        <span className="w-2.5 h-2.5 bg-yellow-400 rounded-full animate-bounce delay-150"></span>
        <span className="w-2.5 h-2.5 bg-yellow-400 rounded-full animate-bounce delay-300"></span>
      </div>

    </div>
  );
}