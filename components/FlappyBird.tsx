import { motion } from "framer-motion";
import useGame from "../hooks/useGame";
import useInterval from "../hooks/useInterval";
export function Bird() {
  const {
    bird: {
      size: { height, width },
      frame,
      isFlying,
      flap: { delay },
    },
    getNextFrame,
  } = useGame();
  useInterval(() => getNextFrame(), isFlying ? delay : null);
  return (
    <div
      style={{
        backgroundImage: "url(bird.png)",
        height,
        width,
        backgroundPosition: frame,
        backgroundSize: "auto 100%",
        zIndex: 100,
      }}
    />
  );
}
export default function FlappyBird() {
  const {
    isStarted,
    bird: {
      fall: { delay },
      position,
      animate,
    },
    fall,
  } = useGame();
  useInterval(() => fall(), isStarted ? delay : null);
  return (
    <div className="relative w-full h-full">
      <img
        src="/optimai.png"
        alt="Logo"
        className="absolute top-4 left-3 w-10 h-auto z-50 pointer-events-none"
      />

      {/* 🔥 Bird */}
      <motion.div
        className={`m-auto absolute z-40 ${
          !isStarted && "animate-pulse"
        } w-20 h-10`}
        style={position}
        animate={{ ...position, ...animate }}
        transition={{ ease: "linear", duration: 0.25 }}
      >
        <Bird />
      </motion.div>
    </div>
  );
}
