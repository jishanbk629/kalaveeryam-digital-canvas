import { useState } from "react";
import { motion } from "framer-motion";
import { Users, UserPlus, Calendar, Trophy, Image, Key, Activity, LogOut, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GlassmorphicCard from "@/components/GlassmorphicCard";
import WatercolorParticles from "@/components/WatercolorParticles";
import { signOut } from "@/lib/supabase";
import { toast } from "sonner";
import TeamsManagement from "@/components/admin/TeamsManagement";
import CandidatesManagement from "@/components/admin/CandidatesManagement";
import EventsManagement from "@/components/admin/EventsManagement";
import ResultsManagement from "@/components/admin/ResultsManagement";
import ChangePassword from "@/components/admin/ChangePassword";
import ActivityLogs from "@/components/admin/ActivityLogs";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("teams");

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast.error("Failed to sign out");
    } else {
      toast.success("Signed out successfully");
      navigate("/admin");
    }
  };

  return (
    <div className="min-h-screen watercolor-bg">
      <WatercolorParticles />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Home
                </Button>
              </Link>
              <div>
                <h1 
                  className="text-4xl md:text-5xl font-bold text-gradient"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Admin Dashboard
                </h1>
                <p className="text-muted-foreground mt-1">Manage Kalaveeryam Arts Fest</p>
              </div>
            </div>

            <Button 
              variant="destructive" 
              onClick={handleSignOut}
              className="gap-2"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </motion.div>

        {/* Dashboard Content */}
        <GlassmorphicCard delay={0.2} hover={false} className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 bg-muted/50 backdrop-blur-sm p-1 gap-1">
              <TabsTrigger value="teams" className="gap-2">
                <Users className="h-4 w-4" />
                Teams
              </TabsTrigger>
              <TabsTrigger value="candidates" className="gap-2">
                <UserPlus className="h-4 w-4" />
                Candidates
              </TabsTrigger>
              <TabsTrigger value="events" className="gap-2">
                <Calendar className="h-4 w-4" />
                Events
              </TabsTrigger>
              <TabsTrigger value="results" className="gap-2">
                <Trophy className="h-4 w-4" />
                Results
              </TabsTrigger>
              <TabsTrigger value="password" className="gap-2">
                <Key className="h-4 w-4" />
                Password
              </TabsTrigger>
              <TabsTrigger value="logs" className="gap-2">
                <Activity className="h-4 w-4" />
                Logs
              </TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="teams" className="m-0">
                <TeamsManagement />
              </TabsContent>

              <TabsContent value="candidates" className="m-0">
                <CandidatesManagement />
              </TabsContent>

              <TabsContent value="events" className="m-0">
                <EventsManagement />
              </TabsContent>

              <TabsContent value="results" className="m-0">
                <ResultsManagement />
              </TabsContent>

              <TabsContent value="password" className="m-0">
                <ChangePassword />
              </TabsContent>

              <TabsContent value="logs" className="m-0">
                <ActivityLogs />
              </TabsContent>
            </div>
          </Tabs>
        </GlassmorphicCard>
      </div>
    </div>
  );
};

export default AdminDashboard;
