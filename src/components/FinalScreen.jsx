import * as Motion from "motion/react";

export default function FinalScreen() {
  return (
    <Motion.motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 120 }}
      className="bg-white w-full max-w-sm p-6 rounded-3xl shadow-2xl text-center relative z-10"
    >
      <Motion.motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 1.2 }}
        className="text-6xl mb-4"
      >
        🩵
      </Motion.motion.div>

      <h1 className="text-2xl font-bold text-pink-600 mb-4">
        Happy Valentine’s Day Bunny 🩵
      </h1>

      <p className="text-lg text-gray-700">
        Chill madi 🩵  
        Panipuri date confirmed 😌  
        I love youuuuu 🐰
      </p>
    </Motion.motion.div>
  );
}
