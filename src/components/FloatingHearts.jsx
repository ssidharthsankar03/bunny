import * as Motion from "motion/react";

export default function FloatingHearts() {
  const hearts = Array.from({ length: 25 });

  return (
    <>
      {hearts.map((_, i) => (
        <Motion.motion.span
          key={i}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: 1 }}
          transition={{
            duration: Math.random() * 6 + 4,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
          className="fixed text-2xl pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
          }}
        >
          🩵
        </Motion.motion.span>
      ))}
    </>
  );
}
