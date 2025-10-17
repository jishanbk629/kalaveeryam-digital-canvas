import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.png";

interface IntroSplashProps {
  onComplete: () => void;
}

const IntroSplash = ({ onComplete }: IntroSplashProps) => {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const textTimer = setTimeout(() => setShowText(true), 500);
    const completeTimer = setTimeout(() => onComplete(), 4000);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const text = "Welcome to Kalaveeryam – MIAC Arts Fest";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      >
        {/* Animated Watercolor Background */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1.5, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 gradient-festival opacity-20"
        />

        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: "100vh", x: Math.random() * window.innerWidth, opacity: 0 }}
              animate={{ 
                y: "-100vh", 
                x: Math.random() * window.innerWidth,
                opacity: [0, 1, 0] 
              }}
              transition={{ 
                duration: 4 + Math.random() * 3, 
                delay: Math.random() * 2,
                ease: "linear"
              }}
              className="absolute w-2 h-2 bg-primary rounded-full"
              style={{
                boxShadow: "0 0 10px hsl(123, 54%, 45%)"
              }}
            />
          ))}
        </div>

        {/* Content Container */}
        <div className="relative z-10 text-center px-6">
          <motion.img
            src={logo}
            alt="Kalaveeryam Logo"
            className="h-24 mx-auto mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          />
          {showText && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                className="text-4xl md:text-6xl font-bold text-primary mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
                data-testid="welcome-heading"
              >
                {text.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.h1>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 2, duration: 0.8 }}
                className="h-1 w-64 mx-auto gradient-secondary rounded-full glow-gold"
              />
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default IntroSplash;
