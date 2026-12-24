-- ============================================================
-- SUPABASE DATABASE SCHEMA
-- Portfolio – Anis HARMEL
-- ============================================================
-- Run this SQL in Supabase SQL Editor (project > SQL Editor > New Query)
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- TABLE: projects
-- ============================================================
CREATE TABLE IF NOT EXISTS projects (
  id              UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  slug            TEXT NOT NULL UNIQUE,
  status          TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  sort_order      INTEGER DEFAULT 999,

  -- Titles (bilingual)
  title_fr        TEXT NOT NULL,
  title_en        TEXT,

  -- Short descriptions (for project cards)
  description_fr  TEXT,
  description_en  TEXT,

  -- Long content
  context_fr      TEXT,
  context_en      TEXT,
  objectives_fr   JSONB DEFAULT '[]',   -- Array of strings
  objectives_en   JSONB DEFAULT '[]',
  missions_fr     TEXT,
  missions_en     TEXT,
  results_fr      JSONB DEFAULT '[]',   -- Array of strings
  results_en      JSONB DEFAULT '[]',

  -- Project metadata
  client          TEXT,
  location        TEXT,
  date            TEXT,                  -- Free text: "2020-2023" or "2022"
  category        TEXT,                  -- sig_pro|onas|freelance|websig|qgis|cartography|hydraulic|personal

  -- Media
  cover_image     TEXT,                  -- URL or relative path
  gallery         JSONB DEFAULT '[]',    -- Array of image URLs

  -- Technologies
  technologies    JSONB DEFAULT '[]',    -- Array of tech names

  -- External links
  links           JSONB DEFAULT '[]',    -- [{label, url}]

  -- Timestamps
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Index for public queries
CREATE INDEX IF NOT EXISTS idx_projects_status    ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_category  ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_slug      ON projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_sort      ON projects(sort_order, created_at DESC);

-- ============================================================
-- TABLE: project_documents
-- ============================================================
CREATE TABLE IF NOT EXISTS project_documents (
  id           UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  project_id   UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,

  name         TEXT NOT NULL,           -- Display name
  description  TEXT,                    -- Short description
  file_url     TEXT NOT NULL,           -- Supabase Storage public URL
  storage_path TEXT,                    -- Internal storage path for deletion
  type         TEXT,                    -- File extension: PDF, DOCX, GPKG...
  size         BIGINT,                  -- Size in bytes
  category     TEXT DEFAULT 'other',    -- reports|geodata|maps|apps|code|other
  visibility   TEXT DEFAULT 'public' CHECK (visibility IN ('public', 'private')),
  date         DATE,

  created_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_docs_project_id ON project_documents(project_id);
CREATE INDEX IF NOT EXISTS idx_docs_visibility ON project_documents(visibility);

-- ============================================================
-- TRIGGER: auto-update updated_at
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_projects_updated_at ON projects;
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_documents_updated_at ON project_documents;
CREATE TRIGGER update_documents_updated_at
  BEFORE UPDATE ON project_documents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- STORAGE BUCKETS
-- Run these in Supabase Dashboard > Storage > New Bucket
-- Or use the SQL below (requires Supabase storage extension)
-- ============================================================
-- Bucket: "documents" – stores project files (PDF, SHP, etc.)
-- Bucket: "images"    – stores project cover images and gallery
--
-- Create via Dashboard:
--   1. Go to Storage > New Bucket
--   2. Name: "documents", Public: true (for public downloads)
--   3. Name: "images", Public: true (for public display)
-- ============================================================

-- ============================================================
-- SAMPLE DATA (optional – for testing)
-- Remove this section in production
-- ============================================================
/*
INSERT INTO projects (slug, status, sort_order, title_fr, title_en, description_fr, description_en, category, technologies, date, client, location)
VALUES
  ('integration-sig-onas', 'published', 1,
   'Intégration SIG à l''ONAS – Réseau d''assainissement de la région de Tunis',
   'GIS Integration at ONAS – Sanitation Network of Tunis Region',
   'Mise en place d''un Système d''Information Géographique complet pour la gestion du réseau d''assainissement.',
   'Implementation of a comprehensive Geographic Information System for the management of the sanitation network.',
   'onas',
   '["QGIS", "PostGIS", "PostgreSQL", "PyQGIS", "QField"]',
   '2015-2024',
   'ONAS – Office National de l''Assainissement',
   'Tunis, Tunisie'),
  ('application-web-sig-lizmap', 'published', 2,
   'Application Web SIG – Consultation du réseau technique',
   'Web GIS Application – Technical Network Viewer',
   'Développement d''une application Web SIG permettant la consultation interactive du réseau.',
   'Development of a Web GIS application allowing interactive consultation of the network.',
   'websig',
   '["GeoServer", "Lizmap", "QGIS Server", "Leaflet", "PostgreSQL", "PostGIS"]',
   '2018-2022',
   'ONAS',
   'Tunis, Tunisie');
*/
