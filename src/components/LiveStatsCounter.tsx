import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import { LucideIcon } from "lucide-react";

interface LiveStatsCounterProps {
  value: number;
  label: string;
  icon: LucideIcon;
  delay?: number;
}

const LiveStatsCounter = ({ value, label, icon: Icon, delay = 0 }: LiveStatsCounterProps) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, value, { 
      duration: 2,
      delay,
      ease: "easeOut"
    });
    return controls.stop;
  }, [value, delay, count]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      className="relative group"
    >
      <div className="bg-card border-2 border-border rounded-xl p-6 hover:border-primary transition-smooth shadow-lg hover:shadow-xl">
        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-xl bg-gradient-primary opacity-0 group-hover:opacity-10 blur-xl transition-smooth" />
        
        <div className="relative flex items-center gap-4">
          {/* Icon */}
          <motion.div
            className="w-14 h-14 rounded-lg gradient-festival flex items-center justify-center group-hover:scale-110 transition-smooth"
            animate={{ rotate: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Icon className="w-7 h-7 text-primary-foreground" />
          </motion.div>

          {/* Stats */}
          <div>
            <motion.div className="text-4xl font-bold text-primary">
              {rounded}
            </motion.div>
            <div className="text-sm text-muted-foreground uppercase tracking-wide">
              {label}
            </div>
          </div>
        </div>

        {/* Animated Underline */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-gradient-secondary rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ delay: delay + 0.5, duration: 0.8 }}
        />
      </div>
    </motion.div>
  );
};

export default LiveStatsCounter;
