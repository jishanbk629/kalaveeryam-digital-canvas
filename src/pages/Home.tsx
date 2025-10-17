import { motion } from "framer-motion";
import { Trophy, Users, Calendar, Award, Pencil, LayoutDashboard } from "lucide-react";
import NavigationCard from "@/components/NavigationCard";
import LiveStatsCounter from "@/components/LiveStatsCounter";
import WatercolorParticles from "@/components/WatercolorParticles";

const Home = () => {
  // Placeholder data - will be replaced with real Supabase data
  const stats = {
    teams: 12,
    candidates: 250,
    events: 35,
    categories: 8,
  };

  const navigationCards = [
    {
      title: "Results",
      description: "View live tournament results and performance updates",
      icon: Trophy,
      href: "/results",
      gradient: "gradient-primary",
    },
    {
      title: "Teams",
      description: "Explore team standings and leaderboard rankings",
      icon: Users,
      href: "/teams",
      gradient: "gradient-secondary",
    },
    {
      title: "Dashboard",
      description: "View and manage your projects",
      icon: LayoutDashboard,
      href: "/dashboard",
      gradient: "gradient-secondary",
    },
    {
      title: "Digital Canvas",
      description: "Unleash your creativity on our digital canvas",
      icon: Pencil,
      href: "/canvas",
      gradient: "gradient-primary",
    },
  ];

  return (
    <div className="min-h-screen watercolor-bg overflow-hidden">
      <WatercolorParticles />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Logo Space */}
          <motion.div
            className="mb-8"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <h1 
              className="text-6xl md:text-8xl font-bold text-gradient mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Kalaveeryam
            </h1>
            <motion.div
              className="h-1 w-96 max-w-full mx-auto gradient-secondary rounded-full glow-gold"
              animate={{ scaleX: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto"
          >
            A vibrant digital celebration of art, music, and creativity at MIAC
          </motion.p>
        </motion.div>

        {/* Live Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            Live Festival Statistics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <LiveStatsCounter value={stats.teams} label="Teams" icon={Users} delay={0.2} />
            <LiveStatsCounter value={stats.candidates} label="Candidates" icon={Users} delay={0.4} />
            <LiveStatsCounter value={stats.events} label="Events" icon={Calendar} delay={0.6} />
            <LiveStatsCounter value={stats.categories} label="Categories" icon={Award} delay={0.8} />
          </div>
        </motion.div>

        {/* Navigation Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            Explore Kalaveeryam
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {navigationCards.map((card, index) => (
              <NavigationCard key={card.title} {...card} delay={1 + index * 0.2} />
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-20 text-center pb-8"
        >
          <div className="inline-block px-8 py-4 bg-card/50 backdrop-blur-sm rounded-full border border-border">
            <p className="text-muted-foreground">
              © 2025 MIAC Arts Fest. All rights reserved.
            </p>
          </div>
        </motion.footer>
      </div>
    </div>
  );
};

export default Home;
