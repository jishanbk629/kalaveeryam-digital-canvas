import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, Trash2, Save, X } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { logAdminAction } from "@/lib/supabase";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Result {
  id: string;
  score: number;
  rank: number | null;
  events: { name: string };
  candidates: { name: string };
  teams: { name: string };
  event_id: string;
  candidate_id: string;
  team_id: string;
}

interface Event {
  id: string;
  name: string;
}

interface Candidate {
  id: string;
  name: string;
  team_id: string;
  teams: { name: string };
}

const ResultsManagement = () => {
  const [results, setResults] = useState<Result[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    event_id: "",
    candidate_id: "",
    score: "",
    rank: "",
  });

  useEffect(() => {
    fetchResults();
    fetchEvents();
    fetchCandidates();
  }, []);

  const fetchResults = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("results")
      .select("*, events(name), candidates(name), teams(name)")
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Failed to fetch results");
      console.error(error);
    } else {
      setResults(data || []);
    }
    setLoading(false);
  };

  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from("events")
      .select("id, name")
      .order("name");

    if (error) {
      console.error(error);
    } else {
      setEvents(data || []);
    }
  };

  const fetchCandidates = async () => {
    const { data, error } = await supabase
      .from("candidates")
      .select("id, name, team_id, teams(name)")
      .order("name");

    if (error) {
      console.error(error);
    } else {
      setCandidates(data || []);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.event_id || !formData.candidate_id || !formData.score) {
      toast.error("Event, candidate, and score are required");
      return;
    }

    const selectedCandidate = candidates.find(c => c.id === formData.candidate_id);
    if (!selectedCandidate) {
      toast.error("Invalid candidate selected");
      return;
    }

    const dataToSubmit = {
      event_id: formData.event_id,
      candidate_id: formData.candidate_id,
      team_id: selectedCandidate.team_id,
      score: parseInt(formData.score),
      rank: formData.rank ? parseInt(formData.rank) : null,
    };

    if (editingId) {
      const { error } = await supabase
        .from("results")
        .update(dataToSubmit)
        .eq("id", editingId);

      if (error) {
        toast.error("Failed to update result");
        console.error(error);
      } else {
        toast.success("Result updated successfully");
        await logAdminAction("UPDATE_RESULT", { result_id: editingId });
        setEditingId(null);
        resetForm();
        fetchResults();
      }
    } else {
      const { error } = await supabase
        .from("results")
        .insert(dataToSubmit);

      if (error) {
        toast.error("Failed to add result");
        console.error(error);
      } else {
        toast.success("Result added successfully");
        await logAdminAction("ADD_RESULT", { event_id: formData.event_id, candidate_id: formData.candidate_id });
        setShowAddForm(false);
        resetForm();
        fetchResults();
      }
    }
  };

  const handleEdit = (result: Result) => {
    setEditingId(result.id);
    setFormData({
      event_id: result.event_id,
      candidate_id: result.candidate_id,
      score: result.score.toString(),
      rank: result.rank?.toString() || "",
    });
    setShowAddForm(false);
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    const { error } = await supabase
      .from("results")
      .delete()
      .eq("id", deleteId);

    if (error) {
      toast.error("Failed to delete result");
      console.error(error);
    } else {
      toast.success("Result deleted successfully");
      await logAdminAction("DELETE_RESULT", { result_id: deleteId });
      fetchResults();
    }
    setDeleteId(null);
  };

  const resetForm = () => {
    setFormData({ event_id: "", candidate_id: "", score: "", rank: "" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    resetForm();
  };

  return (
    <div className="space-y-6">
      {!showAddForm && !editingId && (
        <Button
          onClick={() => setShowAddForm(true)}
          className="gradient-primary text-primary-foreground"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add New Result
        </Button>
      )}

      <AnimatePresence>
        {(showAddForm || editingId) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <form onSubmit={handleSubmit} className="bg-card/50 backdrop-blur-sm rounded-xl p-6 space-y-4 border border-border">
              <h3 className="text-xl font-semibold text-foreground">
                {editingId ? "Edit Result" : "Add New Result"}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="event">Event *</Label>
                  <Select value={formData.event_id} onValueChange={(value) => setFormData({ ...formData, event_id: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an event" />
                    </SelectTrigger>
                    <SelectContent>
                      {events.map((event) => (
                        <SelectItem key={event.id} value={event.id}>
                          {event.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="candidate">Candidate *</Label>
                  <Select value={formData.candidate_id} onValueChange={(value) => setFormData({ ...formData, candidate_id: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a candidate" />
                    </SelectTrigger>
                    <SelectContent>
                      {candidates.map((candidate) => (
                        <SelectItem key={candidate.id} value={candidate.id}>
                          {candidate.name} ({candidate.teams?.name})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="score">Score *</Label>
                  <Input
                    id="score"
                    type="number"
                    value={formData.score}
                    onChange={(e) => setFormData({ ...formData, score: e.target.value })}
                    placeholder="Enter score"
                    required
                    min="0"
                  />
                </div>

                <div>
                  <Label htmlFor="rank">Rank</Label>
                  <Input
                    id="rank"
                    type="number"
                    value={formData.rank}
                    onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
                    placeholder="Enter rank (optional)"
                    min="1"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit" className="gradient-primary text-primary-foreground">
                  <Save className="mr-2 h-4 w-4" />
                  {editingId ? "Update" : "Add"} Result
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    if (editingId) cancelEdit();
                    else setShowAddForm(false);
                    resetForm();
                  }}
                >
                  <X className="mr-2 h-4 w-4" />
                  Cancel
                </Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading results...</div>
      ) : (
        <div className="space-y-3">
          {results.map((result, index) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border hover:border-primary transition-smooth"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-lg font-bold text-foreground">{result.events?.name}</h4>
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                      {result.teams?.name}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Candidate: {result.candidates?.name}
                  </p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-2xl font-bold text-primary">Score: {result.score}</span>
                    {result.rank && (
                      <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-semibold">
                        Rank #{result.rank}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    size="icon" 
                    variant="outline"
                    onClick={() => handleEdit(result)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="icon" 
                    variant="destructive"
                    onClick={() => setDeleteId(result.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this result. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ResultsManagement;
