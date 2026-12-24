-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Portfolio – Anis HARMEL
-- ============================================================
-- Run AFTER schema.sql in Supabase SQL Editor
-- ============================================================

-- ============================================================
-- Enable RLS on all tables
-- ============================================================
ALTER TABLE projects          ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_documents ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- TABLE: projects – POLICIES
-- ============================================================

-- Public: Anyone can READ published projects
CREATE POLICY "Public can read published projects"
  ON projects FOR SELECT
  USING (status = 'published');

-- Admin: Authenticated users can read ALL projects (including drafts)
CREATE POLICY "Authenticated users can read all projects"
  ON projects FOR SELECT
  TO authenticated
  USING (true);

-- Admin: Authenticated users can INSERT new projects
CREATE POLICY "Authenticated users can insert projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Admin: Authenticated users can UPDATE projects
CREATE POLICY "Authenticated users can update projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Admin: Authenticated users can DELETE projects
CREATE POLICY "Authenticated users can delete projects"
  ON projects FOR DELETE
  TO authenticated
  USING (true);

-- ============================================================
-- TABLE: project_documents – POLICIES
-- ============================================================

-- Public: Anyone can read PUBLIC documents of PUBLISHED projects
CREATE POLICY "Public can read published project documents"
  ON project_documents FOR SELECT
  USING (
    visibility = 'public'
    AND EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = project_documents.project_id
        AND projects.status = 'published'
    )
  );

-- Admin: Authenticated users can read ALL documents
CREATE POLICY "Authenticated users can read all documents"
  ON project_documents FOR SELECT
  TO authenticated
  USING (true);

-- Admin: Authenticated users can INSERT documents
CREATE POLICY "Authenticated users can insert documents"
  ON project_documents FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Admin: Authenticated users can UPDATE documents
CREATE POLICY "Authenticated users can update documents"
  ON project_documents FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Admin: Authenticated users can DELETE documents
CREATE POLICY "Authenticated users can delete documents"
  ON project_documents FOR DELETE
  TO authenticated
  USING (true);

-- ============================================================
-- STORAGE POLICIES (run via Supabase Dashboard or API)
-- ============================================================
-- For bucket "documents":

-- Public read access to files in published project folders:
-- Storage > documents > Policies > Add Policy
--   Policy name: "Public read documents"
--   Operation: SELECT
--   Policy definition: true  (bucket is public)

-- Authenticated upload:
-- Storage > documents > Policies > Add Policy
--   Policy name: "Authenticated upload"
--   Operation: INSERT
--   Policy definition: (auth.role() = 'authenticated')

-- Authenticated delete:
-- Storage > documents > Policies > Add Policy
--   Policy name: "Authenticated delete"
--   Operation: DELETE
--   Policy definition: (auth.role() = 'authenticated')

-- ============================================================
-- NOTES ON SECURITY
-- ============================================================
-- 1. Never expose your Supabase service_role key in the frontend
-- 2. The anon key is safe to use in the frontend (RLS enforces access)
-- 3. The admin panel uses Supabase Auth – only authenticated sessions
--    can bypass the public RLS restrictions
-- 4. Create the admin user manually:
--    Dashboard > Authentication > Users > Invite user
--    (Or use the SQL below)

-- ============================================================
-- CREATE ADMIN USER (replace with your actual email and password)
-- Use Supabase Dashboard > Authentication > Users > Add user
-- ============================================================
-- Or use the following SQL (Supabase auth extension required):
/*
SELECT supabase_admin.create_user(
  '{"email": "admin@yourdomain.com", "password": "your-secure-password-here", "email_confirm": true}'::jsonb
);
*/
-- IMPORTANT: Use a strong password (12+ chars, mix of upper/lower/digits/symbols)
-- ============================================================
