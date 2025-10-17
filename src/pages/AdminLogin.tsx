import { motion } from "framer-motion";
import { Lock, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import WatercolorParticles from "@/components/WatercolorParticles";

const AdminLogin = () => {
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Will be connected to Supabase auth
    console.log("Admin login attempted");
  };

  return (
    <div className="min-h-screen watercolor-bg flex items-center justify-center">
      <WatercolorParticles />
      
      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <Link to="/" className="inline-block mb-8">
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>

          {/* Login Card */}
          <div className="bg-card rounded-2xl p-8 shadow-2xl border-2 border-border">
            {/* Icon */}
            <motion.div
              className="w-20 h-20 mx-auto mb-6 rounded-xl gradient-primary flex items-center justify-center glow-primary"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Lock className="w-10 h-10 text-primary-foreground" />
            </motion.div>

            {/* Title */}
            <h1 
              className="text-3xl font-bold text-center text-gradient mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Admin Portal
            </h1>
            <p className="text-center text-muted-foreground mb-8">
              Secure access for administrators only
            </p>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="password">Admin Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter admin password"
                  className="h-12"
                />
              </div>

              <Button 
                type="submit"
                className="w-full h-12 gradient-primary text-primary-foreground hover:opacity-90 font-semibold text-lg"
              >
                Access Portal
              </Button>
            </form>

            {/* Security Notice */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 p-4 bg-muted/50 rounded-lg"
            >
              <p className="text-sm text-muted-foreground text-center">
                🔒 This area is restricted to authorized administrators only
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminLogin;
