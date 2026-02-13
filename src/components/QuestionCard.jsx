import { useState } from "react";
import * as Motion from "motion/react";

export default function QuestionCard({
  question,
  onYes,
  onNoTrigger,
}) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [yesSize, setYesSize] = useState(1);

  const moveButton = () => {
    const randomX = Math.floor(Math.random() * 200) - 100;
    const randomY = Math.floor(Math.random() * 200) - 100;

    setPosition({ x: randomX, y: randomY });
    setYesSize((prev) => prev + 0.2);

    onNoTrigger(); // notify parent
  };

  const handleYes = () => {
    setYesSize(1);
    setPosition({ x: 0, y: 0 });
    onYes();
  };

  return (
    <Motion.motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white w-full max-w-sm p-6 rounded-3xl shadow-2xl text-center relative z-10"
    >
      <h1 className="text-xl font-bold mb-8 text-pink-600">
        {question}
      </h1>

      <div className="flex justify-center gap-4 relative">
        {/* YES */}
        <Motion.motion.button
          onClick={handleYes}
          animate={{ scale: yesSize }}
          className="bg-pink-500 text-white px-6 py-2 rounded-full shadow-md"
        >
          Yes 🩵
        </Motion.motion.button>

        {/* NO */}
        <Motion.motion.button
          onHoverStart={moveButton}
          onTouchStart={moveButton}
          animate={{ x: position.x, y: position.y }}
          transition={{ type: "spring", stiffness: 300 }}
          className="bg-gray-300 px-6 py-2 rounded-full shadow-md relative"
        >
          No 🙄
        </Motion.motion.button>
      </div>
    </Motion.motion.div>
  );
}
