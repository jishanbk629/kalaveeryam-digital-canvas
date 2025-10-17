import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { getProjectsByUser } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';

interface Project {
  id: string;
  title: string;
  updated_at: string;
}

const DashboardPage = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      if (user) {
        const { data, error } = await getProjectsByUser(user.id);
        if (error) {
          console.error('Error fetching projects:', error);
        } else {
          setProjects(data || []);
        }
        setLoading(false);
      }
    };

    fetchProjects();
  }, [user]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading projects...</div>;
  }

  return (
    <div className="min-h-screen container mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8">Your Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map(project => (
          <div key={project.id} className="bg-card rounded-lg p-6 shadow-md">
            <h2 className="text-2xl font-semibold mb-2">{project.title}</h2>
            <p className="text-muted-foreground mb-4">
              Last updated: {new Date(project.updated_at).toLocaleDateString()}
            </p>
            <Link to={`/canvas?project=${project.id}`}>
              <Button>Open Project</Button>
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <Link to="/canvas">
          <Button>Create New Project</Button>
        </Link>
      </div>
    </div>
  );
};

export default DashboardPage;