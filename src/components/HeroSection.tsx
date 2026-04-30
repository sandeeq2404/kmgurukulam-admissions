import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroSection() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setShowScroll(true), 3000);
    const hideTimer = setTimeout(() => setShowScroll(false), 8000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowScroll(false);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.3 } },
  };

  const item = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="bg-[#f9fafb] flex flex-col items-center text-center px-4 pt-6 pb-6">

      <div className="relative w-full max-w-md">

        {/* IMAGE */}
        <img src="/images/hero.webp" className="w-full block" alt="School" />

        {/* LOGO */}
        <img
          src="/logo/littleorchids.webp"
          alt="Little Orchids"
          className="absolute top-4 left-1/2 -translate-x-1/2 w-28 drop-shadow-md"
        />

        {/* CONTENT */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="absolute inset-0 flex flex-col items-center pt-24 px-6"
        >

          {/* 🔥 TITLE (BOLD + RED) */}
          <motion.h2
            variants={item}
            className="heading-font text-3xl md:text-5xl font-bold text-red-600 tracking-wide mt-10 mb-3"
          >
            We are Reopening!
          </motion.h2>

          {/* SUB TITLE */}
          <motion.p
            variants={item}
            className="text-sm md:text-base text-gray-800 font-medium leading-relaxed max-w-[280px]"
          >
            Academic Year 2026 – 2027
          </motion.p>

          {/* MAIN TEXT */}
          <motion.p
            variants={item}
            className="text-sm text-gray-600 mt-4 mb-6 max-w-xs leading-relaxed"
          >
            We’re excited to welcome your child back to a joyful and nurturing learning environment 💛  
            Admissions are now open — secure your child’s seat today!
          </motion.p>

          {/* CTA */}
          <motion.a
  variants={item}
  href="https://kmgurukulam.in/admission"
target="_blank"
rel="noopener noreferrer"
  className="
    bg-white text-red-600 
    border border-red-500 
    font-semibold tracking-wide 
    px-6 py-3 rounded-full 
    shadow-md transition-all 
    hover:bg-red-50 active:scale-95
    flex items-center gap-2
  "
>
  Apply for Admission
</motion.a>

          {/* SCROLL */}
          {/* 🔽 SCROLL INDICATOR (STATIC AFTER ANIMATION) */}
<motion.div
  variants={item}
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 1.5 }}
  onClick={() =>
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    })
  }
  className="mt-10 cursor-pointer flex flex-col items-center"
>
  <p className="text-[10px] tracking-[0.3em] text-gray-400 uppercase">
    Scroll down to reveal the reopening date
  </p>

  {/* subtle line indicator */}
  <div className="w-[1px] h-6 bg-gray-300 mt-2" />
</motion.div>

        </motion.div>
      </div>
    </div>
  );
}