import { useState } from "react";
import EnvelopeLanding from "./components/LandingGate";
import LoadingScreen from "./components/LoadingScreen";
import HeroSection from "./components/HeroSection";
import ScratchReveal from "./components/ScratchReveal";
import CountdownTimer from "./components/CountdownTimer";
import MapSection from "./components/MapSection";
import StickyFooter from "./components/StickyFooter";
import SoundToggle from "./components/SoundToggle";

function App() {
  const [stage, setStage] = useState<"landing" | "loading" | "main">("landing");
  const [scratchDone, setScratchDone] = useState(false); // ✅ controls countdown

  return (
    <div className="w-full min-h-screen pb-20 bg-[#f9fafb]">

      {/* 📨 LANDING */}
      {stage === "landing" && (
        <EnvelopeLanding onOpen={() => setStage("loading")} />
      )}

      {/* ⏳ LOADING */}
      {stage === "loading" && (
        <LoadingScreen onComplete={() => setStage("main")} />
      )}

      {/* 🏠 MAIN FLOW */}
      {stage === "main" && (
        <>
          {/* HERO */}
          <HeroSection />

          {/* 🎯 SCRATCH REVEAL */}
          <ScratchReveal onComplete={() => setScratchDone(true)} />

          {/* ⏳ COUNTDOWN (ONLY AFTER SCRATCH) */}
          {scratchDone && <CountdownTimer />}

          {/* 📍 LOCATION */}
          <MapSection />

          {/* 🔻 FOOTER */}
          <StickyFooter />

          {/* 🔊 SOUND TOGGLE */}
          <SoundToggle />
        </>
      )}
    </div>
  );
}

export default App;