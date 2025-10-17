import { supabase } from "@/integrations/supabase/client";

// Auth helpers
export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
};

export const updatePassword = async (newPassword: string) => {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword
  });
  return { data, error };
};

// Image upload helper
export const uploadImage = async (
  file: File,
  bucket: string = "kalaveeryam-images"
): Promise<{ url: string | null; error: Error | null }> => {
  const fileExt = file.name.split(".").pop();
  const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
  const filePath = `${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) {
    return { url: null, error: uploadError };
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);

  return { url: data.publicUrl, error: null };
};

// Admin log helper
export const logAdminAction = async (action: string, details: any) => {
  await supabase.from("admin_logs").insert({
    action,
    details,
  });
};

// Project helpers
export const createProject = async (title: string, userId: string) => {
  const { data, error } = await supabase
    .from('projects')
    .insert([{ title, user_id: userId }])
    .select();
  return { data, error };
};

export const saveProject = async (projectId: string, canvasData: any) => {
  const { data, error } = await supabase
    .from('projects')
    .update({ canvas_data: canvasData, updated_at: new Date().toISOString() })
    .eq('id', projectId)
    .select();
  return { data, error };
};

export const getProjectsByUser = async (userId: string) => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', userId);
  return { data, error };
};

// Brush preset helpers
export const createBrushPreset = async (userId: string, name: string, settings: any) => {
  const { data, error } = await supabase
    .from('brush_presets')
    .insert([{ user_id: userId, name, brush_settings: settings }])
    .select();
  return { data, error };
};

export const getBrushPresetsByUser = async (userId: string) => {
  const { data, error } = await supabase
    .from('brush_presets')
    .select('*')
    .eq('user_id', userId);
  return { data, error };
};
