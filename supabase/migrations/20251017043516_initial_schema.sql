-- Create the users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create the projects table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  canvas_data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create the collaborators table
CREATE TABLE collaborators (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL, -- e.g., 'editor', 'viewer'
  UNIQUE (project_id, user_id)
);

-- Create the brush_presets table
CREATE TABLE brush_presets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  brush_settings JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert the default user
-- The password 'artsFORSIDRA' should be hashed by the application before being inserted.
-- For the purpose of this schema, we will insert a placeholder hash.
-- In a real application, you would use Supabase Auth to handle user creation.
INSERT INTO users (email, username, password_hash)
VALUES ('sidra@kalaveeryam', 'sidra', 'placeholder_hash');

-- Insert a sample project for the default user
INSERT INTO projects (user_id, title, canvas_data)
SELECT id, 'My First Masterpiece', '{"layers": [{"id": 1, "name": "Layer 1", "visible": true, "data": ""}]}'::jsonb
FROM users WHERE email = 'sidra@kalaveeryam';