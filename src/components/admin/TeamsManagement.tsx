import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

interface Team {
  id: string;
  name: string;
  leader_1: string;
  leader_2: string | null;
  logo_url: string | null;
  score: number;
  is_default: boolean;
}

const TeamsManagement = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    leader_1: "",
    leader_2: "",
    logo_url: "",
  });

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("teams")
      .select("*")
      .order("name");

    if (error) {
      toast.error("Failed to fetch teams");
      console.error(error);
    } else {
      setTeams(data || []);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.leader_1.trim()) {
      toast.error("Team name and at least one leader are required");
      return;
    }

    if (editingId) {
      const { error } = await supabase
        .from("teams")
        .update({
          name: formData.name,
          leader_1: formData.leader_1,
          leader_2: formData.leader_2 || null,
          logo_url: formData.logo_url || null,
        })
        .eq("id", editingId);

      if (error) {
        toast.error("Failed to update team");
        console.error(error);
      } else {
        toast.success("Team updated successfully");
        await logAdminAction("UPDATE_TEAM", { team_id: editingId, name: formData.name });
        setEditingId(null);
        resetForm();
        fetchTeams();
      }
    } else {
      const { error } = await supabase
        .from("teams")
        .insert({
          name: formData.name,
          leader_1: formData.leader_1,
          leader_2: formData.leader_2 || null,
          logo_url: formData.logo_url || null,
          is_default: false,
        });

      if (error) {
        toast.error("Failed to add team");
        console.error(error);
      } else {
        toast.success("Team added successfully");
        await logAdminAction("ADD_TEAM", { name: formData.name });
        setShowAddForm(false);
        resetForm();
        fetchTeams();
      }
    }
  };

  const handleEdit = (team: Team) => {
    setEditingId(team.id);
    setFormData({
      name: team.name,
      leader_1: team.leader_1,
      leader_2: team.leader_2 || "",
      logo_url: team.logo_url || "",
    });
    setShowAddForm(false);
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    const { error } = await supabase
      .from("teams")
      .delete()
      .eq("id", deleteId);

    if (error) {
      toast.error("Failed to delete team");
      console.error(error);
    } else {
      toast.success("Team deleted successfully");
      await logAdminAction("DELETE_TEAM", { team_id: deleteId });
      fetchTeams();
    }
    setDeleteId(null);
  };

  const resetForm = () => {
    setFormData({ name: "", leader_1: "", leader_2: "", logo_url: "" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    resetForm();
  };

  return (
    <div className="space-y-6">
      {/* Add Button */}
      {!showAddForm && !editingId && (
        <Button
          onClick={() => setShowAddForm(true)}
          className="gradient-primary text-primary-foreground"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add New Team
        </Button>
      )}

      {/* Add/Edit Form */}
      <AnimatePresence>
        {(showAddForm || editingId) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <form onSubmit={handleSubmit} className="bg-card/50 backdrop-blur-sm rounded-xl p-6 space-y-4 border border-border">
              <h3 className="text-xl font-semibold text-foreground">
                {editingId ? "Edit Team" : "Add New Team"}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Team Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter team name"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="leader_1">Leader 1 *</Label>
                  <Input
                    id="leader_1"
                    value={formData.leader_1}
                    onChange={(e) => setFormData({ ...formData, leader_1: e.target.value })}
                    placeholder="Enter first leader name"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="leader_2">Leader 2</Label>
                  <Input
                    id="leader_2"
                    value={formData.leader_2}
                    onChange={(e) => setFormData({ ...formData, leader_2: e.target.value })}
                    placeholder="Enter second leader name (optional)"
                  />
                </div>
              </div>

              <ImageUpload
                currentImage={formData.logo_url}
                onImageUploaded={(url) => setFormData({ ...formData, logo_url: url })}
                label="Team Logo"
              />

              <div className="flex gap-2">
                <Button type="submit" className="gradient-primary text-primary-foreground">
                  <Save className="mr-2 h-4 w-4" />
                  {editingId ? "Update" : "Add"} Team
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

      {/* Teams List */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading teams...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {teams.map((team, index) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border hover:border-primary transition-smooth"
            >
              <div className="flex items-start gap-4">
                {team.logo_url && (
                  <img 
                    src={team.logo_url} 
                    alt={team.name} 
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xl font-bold text-foreground flex items-center gap-2">
                        {team.name}
                        {team.is_default && (
                          <span className="text-xs px-2 py-1 rounded-full bg-secondary/20 text-secondary">
                            Default
                          </span>
                        )}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Leaders: {team.leader_1}{team.leader_2 ? ` & ${team.leader_2}` : ""}
                      </p>
                      <p className="text-sm text-primary font-semibold mt-2">
                        Score: {team.score}
                      </p>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button 
                        size="icon" 
                        variant="outline"
                        onClick={() => handleEdit(team)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      {!team.is_default && (
                        <Button 
                          size="icon" 
                          variant="destructive"
                          onClick={() => setDeleteId(team.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this team and all associated data. This action cannot be undone.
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

export default TeamsManagement;
