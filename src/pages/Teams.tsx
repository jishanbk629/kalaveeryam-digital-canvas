import { motion } from "framer-motion";
import { Users, Crown, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import WatercolorParticles from "@/components/WatercolorParticles";

const Teams = () => {
  // Placeholder data - will be replaced with real Supabase data
  const teams = [
    { id: 1, name: "SEJLUK", leaders: "Muhammed Sinan V & Mehbin", score: 450, rank: 1, color: "hsl(123, 54%, 33%)" },
    { id: 2, name: "MAMLUK", leaders: "HUWAIS & Suhan", score: 420, rank: 2, color: "hsl(51, 100%, 40%)" },
  ];

  return (
    <div className="min-h-screen watercolor-bg">
      <WatercolorParticles />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link to="/">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center glow-primary">
              <Users className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gradient" style={{ fontFamily: "'Playfair Display', serif" }}>
                Team Leaderboard
              </h1>
              <p className="text-muted-foreground mt-1">Real-time team standings</p>
            </div>
          </div>
        </motion.div>

        {/* Leaderboard */}
        <div className="max-w-4xl mx-auto space-y-6">
          {teams.map((team, index) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.2 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="relative group"
            >
              <div className={`bg-card rounded-2xl p-8 border-2 ${
                team.rank === 1 ? 'border-secondary glow-gold' : 'border-border'
              } shadow-xl hover:shadow-2xl transition-smooth`}>
                {/* Background Gradient */}
                <div 
                  className="absolute inset-0 opacity-5 rounded-2xl"
                  style={{ background: `linear-gradient(135deg, ${team.color}, transparent)` }}
                />

                {/* Top Badge */}
                {team.rank === 1 && (
                  <motion.div
                    className="absolute -top-4 -right-4 w-16 h-16 rounded-full gradient-secondary flex items-center justify-center glow-gold"
                    animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Crown className="w-8 h-8 text-secondary-foreground" />
                  </motion.div>
                )}

                <div className="relative flex items-center justify-between flex-wrap gap-4">
                  {/* Rank & Team Info */}
                  <div className="flex items-center gap-6">
                    <div className={`w-20 h-20 rounded-xl flex items-center justify-center text-3xl font-bold ${
                      team.rank === 1 ? 'gradient-secondary text-secondary-foreground' : 'gradient-primary text-primary-foreground'
                    }`}>
                      {team.rank}
                    </div>
                    
                    <div>
                      <h3 className="text-3xl font-bold text-foreground mb-1">
                        {team.name}
                      </h3>
                      <p className="text-muted-foreground">
                        Leaders: {team.leaders}
                      </p>
                    </div>
                  </div>

                  {/* Score */}
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground uppercase tracking-wide mb-1">
                      Total Score
                    </div>
                    <div className="text-4xl font-bold text-primary">
                      {team.score}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <motion.div
                  className="mt-6 h-3 bg-muted rounded-full overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.2 }}
                >
                  <motion.div
                    className={team.rank === 1 ? 'gradient-secondary' : 'gradient-primary'}
                    initial={{ width: "0%" }}
                    animate={{ width: `${(team.score / 500) * 100}%` }}
                    transition={{ delay: 0.7 + index * 0.2, duration: 1 }}
                    style={{ height: '100%' }}
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Celebration Button (placeholder for confetti animation) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-12"
        >
          <Button 
            size="lg" 
            className="gradient-festival text-primary-foreground hover:opacity-90 px-8 py-6 text-lg font-semibold glow-primary"
          >
            🎉 Celebrate Winners
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Teams;
