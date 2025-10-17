import { motion } from "framer-motion";

const WatercolorParticles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Large Floating Orbs */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full"
          style={{
            width: `${100 + i * 50}px`,
            height: `${100 + i * 50}px`,
            background: i % 2 === 0 
              ? "radial-gradient(circle, hsl(123, 54%, 33%, 0.1) 0%, transparent 70%)"
              : "radial-gradient(circle, hsl(51, 100%, 50%, 0.1) 0%, transparent 70%)",
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Small Sparkle Particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: i % 3 === 0 ? "hsl(123, 54%, 45%)" : "hsl(51, 100%, 50%)",
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            boxShadow: "0 0 10px currentColor",
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 3,
            delay: i * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Flowing Lines */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`line-${i}`}
          className="absolute h-px"
          style={{
            width: "200px",
            background: `linear-gradient(90deg, transparent, ${i % 2 === 0 ? "hsl(123, 54%, 33%, 0.2)" : "hsl(51, 100%, 50%, 0.2)"}, transparent)`,
            top: `${20 + i * 30}%`,
            left: "-200px",
          }}
          animate={{
            x: ["0vw", "100vw"],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default WatercolorParticles;
