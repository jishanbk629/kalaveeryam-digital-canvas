import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, Trash2, Save, X } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import ImageUpload from "@/components/ImageUpload";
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

interface Candidate {
  id: string;
  name: string;
  team_id: string;
  photo_url: string | null;
  teams: { name: string };
}

interface Team {
  id: string;
  name: string;
}

const CandidatesManagement = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    team_id: "",
    photo_url: "",
  });

  useEffect(() => {
    fetchCandidates();
    fetchTeams();
  }, []);

  const fetchCandidates = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("candidates")
      .select("*, teams(name)")
      .order("name");

    if (error) {
      toast.error("Failed to fetch candidates");
      console.error(error);
    } else {
      setCandidates(data || []);
    }
    setLoading(false);
  };

  const fetchTeams = async () => {
    const { data, error } = await supabase
      .from("teams")
      .select("id, name")
      .order("name");

    if (error) {
      console.error(error);
    } else {
      setTeams(data || []);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.team_id) {
      toast.error("Name and team are required");
      return;
    }

    if (editingId) {
      const { error } = await supabase
        .from("candidates")
        .update({
          name: formData.name,
          team_id: formData.team_id,
          photo_url: formData.photo_url || null,
        })
        .eq("id", editingId);

      if (error) {
        toast.error("Failed to update candidate");
        console.error(error);
      } else {
        toast.success("Candidate updated successfully");
        await logAdminAction("UPDATE_CANDIDATE", { candidate_id: editingId, name: formData.name });
        setEditingId(null);
        resetForm();
        fetchCandidates();
      }
    } else {
      const { error } = await supabase
        .from("candidates")
        .insert({
          name: formData.name,
          team_id: formData.team_id,
          photo_url: formData.photo_url || null,
        });

      if (error) {
        toast.error("Failed to add candidate");
        console.error(error);
      } else {
        toast.success("Candidate added successfully");
        await logAdminAction("ADD_CANDIDATE", { name: formData.name });
        setShowAddForm(false);
        resetForm();
        fetchCandidates();
      }
    }
  };

  const handleEdit = (candidate: Candidate) => {
    setEditingId(candidate.id);
    setFormData({
      name: candidate.name,
      team_id: candidate.team_id,
      photo_url: candidate.photo_url || "",
    });
    setShowAddForm(false);
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    const { error } = await supabase
      .from("candidates")
      .delete()
      .eq("id", deleteId);

    if (error) {
      toast.error("Failed to delete candidate");
      console.error(error);
    } else {
      toast.success("Candidate deleted successfully");
      await logAdminAction("DELETE_CANDIDATE", { candidate_id: deleteId });
      fetchCandidates();
    }
    setDeleteId(null);
  };

  const resetForm = () => {
    setFormData({ name: "", team_id: "", photo_url: "" });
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
          Add New Candidate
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
                {editingId ? "Edit Candidate" : "Add New Candidate"}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Candidate Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter candidate name"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="team">Team *</Label>
                  <Select value={formData.team_id} onValueChange={(value) => setFormData({ ...formData, team_id: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a team" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((team) => (
                        <SelectItem key={team.id} value={team.id}>
                          {team.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <ImageUpload
                currentImage={formData.photo_url}
                onImageUploaded={(url) => setFormData({ ...formData, photo_url: url })}
                label="Candidate Photo"
              />

              <div className="flex gap-2">
                <Button type="submit" className="gradient-primary text-primary-foreground">
                  <Save className="mr-2 h-4 w-4" />
                  {editingId ? "Update" : "Add"} Candidate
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
        <div className="text-center py-12 text-muted-foreground">Loading candidates...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {candidates.map((candidate, index) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border hover:border-primary transition-smooth"
            >
              {candidate.photo_url && (
                <img 
                  src={candidate.photo_url} 
                  alt={candidate.name} 
                  className="w-full h-48 rounded-lg object-cover mb-4"
                />
              )}
              <h4 className="text-lg font-bold text-foreground">{candidate.name}</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Team: {candidate.teams?.name}
              </p>
              
              <div className="flex gap-2 mt-4">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleEdit(candidate)}
                  className="flex-1"
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="destructive"
                  onClick={() => setDeleteId(candidate.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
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
              This will permanently delete this candidate. This action cannot be undone.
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

export default CandidatesManagement;
