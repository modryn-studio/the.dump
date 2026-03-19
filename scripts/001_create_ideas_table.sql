-- Create ideas table for quick idea dumps
CREATE TABLE IF NOT EXISTS ideas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE ideas ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read all ideas (public brain dump)
CREATE POLICY "ideas_select_all" ON ideas FOR SELECT USING (true);

-- Allow anyone to insert ideas
CREATE POLICY "ideas_insert_all" ON ideas FOR INSERT WITH CHECK (true);

-- Allow anyone to delete ideas
CREATE POLICY "ideas_delete_all" ON ideas FOR DELETE USING (true);
