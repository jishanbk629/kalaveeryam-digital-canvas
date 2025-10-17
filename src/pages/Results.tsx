import { motion } from "framer-motion";
import { Trophy, Filter, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import WatercolorParticles from "@/components/WatercolorParticles";

const Results = () => {
  // Placeholder data - will be replaced with real Supabase data
  const results = [
    { id: 1, event: "Classical Dance", team: "SEJLUK", candidate: "Aisha Rahman", score: 95, rank: 1 },
    { id: 2, event: "Classical Dance", team: "MAMLUK", candidate: "Zara Ali", score: 92, rank: 2 },
    { id: 3, event: "Painting", team: "SEJLUK", candidate: "Muhammed Sinan V", score: 88, rank: 1 },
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

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center glow-primary">
                <Trophy className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gradient" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Live Results
                </h1>
                <p className="text-muted-foreground mt-1">Real-time tournament updates</p>
              </div>
            </div>

            <Button className="gradient-primary text-primary-foreground hover:opacity-90">
              <Filter className="mr-2 h-4 w-4" />
              Filter Results
            </Button>
          </div>
        </motion.div>

        {/* Results Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl shadow-2xl overflow-hidden border-2 border-border"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="gradient-festival">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary-foreground">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary-foreground">Event</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary-foreground">Team</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary-foreground">Candidate</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary-foreground">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {results.map((result, index) => (
                  <motion.tr
                    key={result.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="hover:bg-muted/50 transition-smooth group"
                  >
                    <td className="px-6 py-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                        result.rank === 1 ? 'gradient-secondary text-secondary-foreground glow-gold' : 'bg-muted text-muted-foreground'
                      }`}>
                        {result.rank}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-foreground group-hover:text-primary transition-smooth">
                      {result.event}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                        {result.team}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{result.candidate}</td>
                    <td className="px-6 py-4">
                      <span className="text-2xl font-bold text-primary">{result.score}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Empty State Message */}
        {results.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Trophy className="w-24 h-24 mx-auto text-muted-foreground mb-4 opacity-20" />
            <p className="text-xl text-muted-foreground">No results available yet</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Results;
