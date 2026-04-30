import { motion } from "framer-motion";
import { useState } from "react";
import { audioManager } from "../utils/audioManager";

type EnvelopeLandingProps = {
  onOpen: () => void;
};

export default function EnvelopeLanding({ onOpen }: EnvelopeLandingProps) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);

    // 🔓 Unlock audio on user interaction
    audioManager.init("/audio/bg.mp3");

    setTimeout(() => {
      onOpen();
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: opened ? 0 : 1 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f4f6f8]"
    >
      {/* LOGO */}
      <img
        src="/logo/littleorchids.webp"
        alt="Little Orchids"
        className="w-36 mb-6"
      />

      {/* HEADLINE */}
      <h1 className="text-lg text-gray-600 mb-6 text-center px-4">
        A special beginning awaits your child 💛
      </h1>

      {/* ENVELOPE */}
      <div className="relative perspective-[1600px]">
        <motion.div
          onClick={handleOpen}
          animate={{
            rotateX: opened ? 10 : 0,
            scale: opened ? 1.03 : 1,
          }}
          transition={{ duration: 1 }}
          className="relative w-[300px] md:w-[380px] h-[200px] md:h-[240px] cursor-pointer"
        >
          {/* BASE */}
          <div className="absolute inset-0 rounded-xl bg-white shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-gray-200" />

          {/* FLAP */}
          <motion.div
            animate={{ rotateX: opened ? -140 : 0 }}
            transition={{ duration: 1.4 }}
            style={{ transformOrigin: "top" }}
            className="absolute top-0 left-0 w-full h-1/2"
          >
            <div
              className="w-full h-full bg-gray-100 border-t border-gray-200"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
            />
          </motion.div>

          {/* TAP TEXT */}
          {!opened && (
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-gray-500 text-sm tracking-widest uppercase">
                Tap to Open
              </p>
            </div>
          )}

          {/* OPEN TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: opened ? 1 : 0,
              y: opened ? 0 : 30,
            }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <p className="text-gray-700 text-lg font-medium">
              🎓 Admissions Open
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}