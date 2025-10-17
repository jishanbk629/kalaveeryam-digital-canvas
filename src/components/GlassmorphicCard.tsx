import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassmorphicCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
}

const GlassmorphicCard = ({ 
  children, 
  className, 
  delay = 0,
  hover = true 
}: GlassmorphicCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={hover ? { y: -5, scale: 1.02 } : undefined}
      className={cn(
        "relative rounded-2xl overflow-hidden",
        "bg-white/10 backdrop-blur-xl",
        "border border-white/20",
        "shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]",
        "transition-all duration-300",
        hover && "hover:shadow-[0_8px_48px_0_rgba(31,38,135,0.5)]",
        className
      )}
    >
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassmorphicCard;
