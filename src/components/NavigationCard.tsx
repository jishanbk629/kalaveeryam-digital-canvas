import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface NavigationCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  gradient: string;
  delay?: number;
}

const NavigationCard = ({ 
  title, 
  description, 
  icon: Icon, 
  href, 
  gradient,
  delay = 0 
}: NavigationCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group"
    >
      <Link to={href}>
        <div className="relative overflow-hidden rounded-2xl bg-card border-2 border-border hover:border-primary transition-smooth shadow-lg hover:shadow-2xl">
          {/* Gradient Overlay */}
          <div className={`absolute inset-0 ${gradient} opacity-10 group-hover:opacity-20 transition-smooth`} />
          
          {/* Shimmer Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
          />

          <div className="relative p-8">
            {/* Icon */}
            <motion.div
              className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth glow-primary"
              whileHover={{ rotate: 5 }}
            >
              <Icon className="w-8 h-8 text-primary-foreground" />
            </motion.div>

            {/* Content */}
            <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-smooth">
              {title}
            </h3>
            <p className="text-muted-foreground group-hover:text-foreground transition-smooth">
              {description}
            </p>

            {/* Decorative Corner */}
            <motion.div
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-secondary/20 blur-xl group-hover:scale-150 transition-smooth"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default NavigationCard;
