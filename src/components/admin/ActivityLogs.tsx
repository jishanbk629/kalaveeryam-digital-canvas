import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Activity } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import GlassmorphicCard from "@/components/GlassmorphicCard";

interface Log {
  id: string;
  action: string;
  details: any;
  created_at: string;
}

const ActivityLogs = () => {
  const [logs, setLogs] = useState<Log[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();

    // Subscribe to realtime updates
    const channel = supabase
      .channel("admin_logs")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "admin_logs",
        },
        (payload) => {
          setLogs((current) => [payload.new as Log, ...current]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchLogs = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("admin_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      console.error(error);
    } else {
      setLogs(data || []);
    }
    setLoading(false);
  };

  const getActionColor = (action: string) => {
    if (action.includes("ADD")) return "text-green-500";
    if (action.includes("UPDATE")) return "text-blue-500";
    if (action.includes("DELETE")) return "text-red-500";
    return "text-muted-foreground";
  };

  const formatAction = (action: string) => {
    return action.replace(/_/g, " ").toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <GlassmorphicCard hover={false} className="p-8">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center glow-primary">
          <Activity className="w-8 h-8 text-primary-foreground animate-pulse" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-foreground">Activity Logs</h3>
          <p className="text-muted-foreground">Recent admin actions and changes</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading logs...</div>
      ) : logs.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">No activity logs yet</div>
      ) : (
        <div className="space-y-2 max-h-[600px] overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-muted [&::-webkit-scrollbar-thumb]:bg-primary [&::-webkit-scrollbar-thumb]:rounded-full">
          {logs.map((log, index) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              className="bg-muted/30 backdrop-blur-sm rounded-lg p-4 border border-border hover:border-primary/50 transition-smooth"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className={`font-semibold ${getActionColor(log.action)}`}>
                    {formatAction(log.action)}
                  </p>
                  {log.details && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {JSON.stringify(log.details, null, 2)}
                    </p>
                  )}
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {format(new Date(log.created_at), "PPp")}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </GlassmorphicCard>
  );
};

export default ActivityLogs;
