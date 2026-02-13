import { useState } from "react";
import FloatingHearts from "./components/FloatingHearts";
import LovePopup from "./components/LovePopup";
import QuestionCard from "./components/QuestionCard";
import FinalScreen from "./components/FinalScreen";

export default function App() {
  const [step, setStep] = useState(0);
  const [noCount, setNoCount] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  const questions = [
    "Hey Bunny 🐰🩵",
    "Do you love Panipuri more than me? 😏🩵",
    "If I buy you Soya Chap + Jhal Muri… will you chill madi with me? 😂🩵",
  ];

  const handleNoTrigger = () => {
    setNoCount((prev) => {
      const newCount = prev + 1;
      if (newCount >= 5) {
        setShowPopup(true);
      }
      return newCount;
    });
  };

  const handleYes = () => {
    setStep((prev) => prev + 1);
    setNoCount(0);
    setShowPopup(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 overflow-hidden relative bg-gradient-to-r from-pink-400 via-pink-300 to-pink-500">
      
      <FloatingHearts />

      {step < questions.length ? (
        <QuestionCard
          question={questions[step]}
          onYes={handleYes}
          onNoTrigger={handleNoTrigger}
        />
      ) : (
        <FinalScreen />
      )}

      {showPopup && (
        <LovePopup
          noCount={noCount}
          step={step}
          onClose={() => setShowPopup(false)}
        />
      )}
    </div>
  );
}
