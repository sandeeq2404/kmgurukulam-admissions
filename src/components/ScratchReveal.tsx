import { useState, useRef, useEffect } from "react";
import confetti from "canvas-confetti";

const values = ["03", "June", "2026"];

export default function ScratchReveal() {
  const [revealed, setRevealed] = useState([false, false, false]);
  const canvases = useRef<(HTMLCanvasElement | null)[]>([]);

  // 🎉 Confetti when fully revealed
  useEffect(() => {
    if (revealed.every((r) => r)) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  }, [revealed]);

  // 🎨 Fill scratch layer
  useEffect(() => {
    canvases.current.forEach((canvas) => {
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#cbd5f5";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    });
  }, []);

  const handleScratch = (index: number) => {
    setRevealed((prev) => {
      const updated = [...prev];
      updated[index] = true;
      return updated;
    });
  };

  function scratch(e: any, index: number) {
    const canvas = canvases.current[index];
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 14, 0, Math.PI * 2);
    ctx.fill();

    // 🔍 Check cleared %
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;

    for (let i = 0; i < imageData.data.length; i += 4) {
      if (imageData.data[i + 3] === 0) cleared++;
    }

    const percent = cleared / (canvas.width * canvas.height);

    if (percent > 0.5) {
      handleScratch(index);
    }
  }

  return (
    <div className="py-14 bg-[#f9fafb] text-center">

      <h3 className="heading-font text-xl text-gray-700 mb-6">
        ✨ Scratch to reveal reopening date
      </h3>

      <div className="flex justify-center gap-5">

        {values.map((val, i) => (
          <div key={i} className="relative">

            {/* VALUE */}
            <div className="
              w-24 h-24 rounded-full 
              flex items-center justify-center 
              text-lg font-semibold 
              bg-white shadow-md
            ">
              {revealed[i] ? val : "?"}
            </div>

            {/* SCRATCH */}
            {!revealed[i] && (
              <canvas
                ref={(el) => (canvases.current[i] = el)}
                width={100}
                height={100}
                className="absolute top-0 left-0 rounded-full cursor-pointer"
                style={{ touchAction: "none" }}
                onMouseMove={(e) => scratch(e, i)}
                onTouchMove={(e) => scratch(e, i)}
              />
            )}

          </div>
        ))}

      </div>
    </div>
  );
}