import { useEffect, useState } from "react";

export default function CountdownTimer() {
  const targetDate = new Date("2026-06-04T00:00:00");

  const calculateTimeLeft = () => {
    const difference = targetDate.getTime() - new Date().getTime();

    if (difference <= 0) return null;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return (
      <div className="text-center py-10 bg-[#fff5f5]">
        <p className="text-red-600 font-semibold text-lg">
          🎉 School Reopened!
        </p>
        <p className="text-gray-500 text-sm mt-1">
          Welcome back to a joyful learning journey 💛
        </p>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#fff5f5] py-14 px-4 flex flex-col items-center text-center">

      {/* 🎉 HAPPY TEXT */}
      <h3 className="heading-font text-2xl text-red-600 mb-2">
        🎉 The big day is revealed!
      </h3>

      <p className="text-sm text-gray-600 mb-6 max-w-sm">
        We can’t wait to welcome your little one back!  
        Get ready for a joyful learning journey 💛
      </p>

      {/* TITLE */}
      <h4 className="heading-font text-xl text-gray-800 mb-1">
        Reopening Countdown
      </h4>

      <p className="text-sm text-gray-500 mb-8">
        June 3, 2026
      </p>

      {/* TIMER */}
      <div className="flex justify-center gap-3 w-full max-w-md">

        {Object.entries(timeLeft).map(([key, value]) => (
          <div
            key={key}
            className="flex-1 max-w-[80px] bg-white px-4 py-4 rounded-xl shadow-sm text-center"
          >
            <p className="text-xl font-semibold text-red-600">
              {value}
            </p>
            <p className="text-[10px] text-gray-500 uppercase tracking-wide mt-1">
              {key}
            </p>
          </div>
        ))}

      </div>
    </div>
  );
}