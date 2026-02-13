import * as Motion from "motion/react";

export default function LovePopup({ noCount, step, onClose }) {
  return (
    <Motion.motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-20"
    >
      <Motion.motion.div
        initial={{ scale: 0.7 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="bg-white p-6 rounded-3xl text-center shadow-2xl max-w-xs border-4 border-pink-400"
      >
        <Motion.motion.h2
          animate={{ x: [0, -5, 5, -5, 5, 0] }}
          transition={{ duration: 0.4 }}
          className="text-lg font-bold text-pink-600 mb-3"
        >
          🚨 Bunny Love System Alert 🚨
        </Motion.motion.h2>

        <p className="text-sm mb-4 text-gray-700">
          {step === 0 &&
            "Already rejecting at intro stage? Chill madi da 🩵 Romance booting 😌"}

          {step === 1 &&
            "Panipuri priority detected 😭 Emotional balance unstable 🩵"}

          {step === 2 &&
            "Soya Chap betrayal mode activated 🚨 Loyalty under review 😤"}

          {noCount >= 8 &&
            "You are enjoying clicking No too much 😏 Admit it… you like me da 🩵"}
        </p>

        <button
          onClick={onClose}
          className={`${
            noCount >= 8
              ? "bg-red-500"
              : noCount >= 6
              ? "bg-orange-500"
              : "bg-pink-500"
          } text-white px-4 py-2 rounded-full transition`}
        >
          {noCount >= 8
            ? "Okay fine I like you 😭"
            : noCount >= 6
            ? "Chill madiiii 😅"
            : "Okay okay 😂"}
        </button>
      </Motion.motion.div>
    </Motion.motion.div>
  );
}
