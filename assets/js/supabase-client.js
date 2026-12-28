/**
 * SUPABASE CLIENT MODULE
 * Handles all communication with Supabase backend.
 * Falls back to local JSON data when Supabase is not configured.
 */

const DB = (() => {
  let supabase = null;

  // ---- Initialize Supabase client ----
  // The client is initialized whenever credentials are present,
  // regardless of the useSupabase flag (auth always needs it).
  // useSupabase only controls whether project DATA comes from Supabase or local JSON.
  function init() {
    const cfg = window.APP_CONFIG?.supabase;
    if (
      cfg &&
      cfg.url &&
      cfg.url !== 'YOUR_SUPABASE_URL' &&
      cfg.anonKey &&
      cfg.anonKey !== 'YOUR_SUPABASE_ANON_KEY'
    ) {
      try {
        supabase = window.supabase.createClient(cfg.url, cfg.anonKey, {
          global: {
            headers: {
              'apikey': cfg.anonKey,
              'Authorization': 'Bearer ' + cfg.anonKey,
            }
          }
        });
        console.log('[DB] Supabase client initialized');
        if (!window.APP_CONFIG?.features?.useSupabase) {
          console.info('[DB] useSupabase=false: project data loaded from local JSON');
        }
      } catch (e) {
        console.warn('[DB] Supabase init failed:', e);
        supabase = null;
      }
    } else {
      console.info('[DB] Supabase not configured – using local JSON fallback');
    }
  }

  // ---- PROJECTS ----

  async function getProjects({ category, tech, year, search, limit, offset } = {}) {
    if (supabase && window.APP_CONFIG?.features?.useSupabase) {
      return getProjectsFromSupabase({ category, tech, year, search, limit, offset });
    }
    return getProjectsFromLocal({ category, tech, year, search, limit, offset });
  }

  async function getProjectsFromSupabase({ category, tech, year, search, limit = 50, offset = 0 } = {}) {
    try {
      let query = supabase
        .from('projects')
        .select('id, slug, title_fr, title_en, description_fr, description_en, cover_image, category, technologies, date, client, location, status, sort_order')
        .eq('status', 'published')
        .order('sort_order', { ascending: true })
        .order('date', { ascending: false })
        .range(offset, offset + (limit - 1));

      if (category && category !== 'all') query = query.eq('category', category);
      if (year)  query = query.ilike('date', `%${year}%`);
      if (search) query = query.or(`title_fr.ilike.%${search}%,title_en.ilike.%${search}%,description_fr.ilike.%${search}%`);

      const { data, error } = await query;
      if (error) throw error;

      // Filter by tech client-side (array contains)
      let projects = data || [];
      if (tech && tech !== 'all') {
        projects = projects.filter(p => p.technologies && p.technologies.includes(tech));
      }
      return { data: projects, error: null };
    } catch (e) {
      console.error('[DB] getProjectsFromSupabase error:', e);
      return { data: [], error: e };
    }
  }

  async function getProjectsFromLocal({ category, tech, year, search } = {}) {
    try {
      const base = window.APP_CONFIG?.basePath ?? '';
      const res = await fetch(`${base}/data/projects.json`);
      const all = await res.json();
      let projects = all.filter(p => p.status === 'published');

      if (category && category !== 'all') {
        projects = projects.filter(p => p.category === category);
      }
      if (tech && tech !== 'all') {
        projects = projects.filter(p => p.technologies && p.technologies.includes(tech));
      }
      if (year && year !== 'all') {
        projects = projects.filter(p => p.date && p.date.toString().includes(year));
      }
      if (search) {
        const q = search.toLowerCase();
        projects = projects.filter(p =>
          (p.title_fr || '').toLowerCase().includes(q) ||
          (p.title_en || '').toLowerCase().includes(q) ||
          (p.description_fr || '').toLowerCase().includes(q)
        );
      }

      return { data: projects, error: null };
    } catch (e) {
      console.error('[DB] getProjectsFromLocal error:', e);
      return { data: [], error: e };
    }
  }

  async function getProjectBySlug(slug) {
    if (supabase && window.APP_CONFIG?.features?.useSupabase) {
      return getProjectBySlugFromSupabase(slug);
    }
    return getProjectBySlugFromLocal(slug);
  }

  async function getProjectBySlugFromSupabase(slug) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', slug)
        .eq('status', 'published')
        .single();
      if (error) throw error;

      // Also fetch documents
      const { data: docs } = await supabase
        .from('project_documents')
        .select('*')
        .eq('project_id', data.id)
        .eq('visibility', 'public')
        .order('category', { ascending: true });

      data.documents = docs || [];
      return { data, error: null };
    } catch (e) {
      return { data: null, error: e };
    }
  }

  async function getProjectBySlugFromLocal(slug) {
    try {
      const base = window.APP_CONFIG?.basePath ?? '';
      const res = await fetch(`${base}/data/projects.json`);
      const all = await res.json();
      const project = all.find(p => p.slug === slug && p.status === 'published');
      if (!project) return { data: null, error: new Error('Not found') };
      return { data: project, error: null };
    } catch (e) {
      return { data: null, error: e };
    }
  }

  async function getAdjacentProjects(currentSlug) {
    const { data: projects } = await getProjects();
    if (!projects || projects.length === 0) return { prev: null, next: null };
    const idx  = projects.findIndex(p => p.slug === currentSlug);
    const prev = idx > 0 ? projects[idx - 1] : null;
    const next = idx < projects.length - 1 ? projects[idx + 1] : null;
    return { prev, next };
  }

  // ---- ADMIN: Full CRUD (requires authenticated session) ----

  async function adminGetProjects({ status, limit = 50, offset = 0 } = {}) {
    if (!supabase) return { data: [], error: new Error('Supabase not configured') };
    let query = supabase
      .from('projects')
      .select('id, slug, title_fr, title_en, status, category, date, sort_order, updated_at')
      .order('updated_at', { ascending: false })
      .range(offset, offset + (limit - 1));
    if (status) query = query.eq('status', status);
    return query;
  }

  async function adminGetProject(id) {
    if (!supabase) return { data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('projects').select('*').eq('id', id).single();
    if (error) return { data: null, error };
    const { data: docs } = await supabase.from('project_documents').select('*').eq('project_id', id);
    data.documents = docs || [];
    return { data, error: null };
  }

  async function adminSaveProject(projectData) {
    if (!supabase) return { data: null, error: new Error('Supabase not configured') };
    const { id, ...rest } = projectData;
    if (id) {
      return supabase.from('projects').update({ ...rest, updated_at: new Date().toISOString() }).eq('id', id).select().single();
    } else {
      return supabase.from('projects').insert({ ...rest, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }).select().single();
    }
  }

  async function adminDeleteProject(id) {
    if (!supabase) return { error: new Error('Supabase not configured') };
    return supabase.from('projects').delete().eq('id', id);
  }

  async function adminPublishProject(id, publish = true) {
    if (!supabase) return { error: new Error('Supabase not configured') };
    return supabase.from('projects').update({ status: publish ? 'published' : 'draft', updated_at: new Date().toISOString() }).eq('id', id);
  }

  // ---- ADMIN: Document management ----

  async function adminGetDocuments(projectId) {
    if (!supabase) return { data: [], error: new Error('Supabase not configured') };
    return supabase.from('project_documents').select('*').eq('project_id', projectId).order('category');
  }

  async function adminSaveDocument(docData) {
    if (!supabase) return { data: null, error: new Error('Supabase not configured') };
    const { id, ...rest } = docData;
    if (id) {
      return supabase.from('project_documents').update(rest).eq('id', id).select().single();
    }
    return supabase.from('project_documents').insert(rest).select().single();
  }

  async function adminDeleteDocument(id) {
    if (!supabase) return { error: new Error('Supabase not configured') };
    return supabase.from('project_documents').delete().eq('id', id);
  }

  // ---- ADMIN: File storage ----

  async function uploadFile(file, bucket, path) {
    if (!supabase) return { data: null, error: new Error('Supabase not configured') };
    return supabase.storage.from(bucket).upload(path, file, { cacheControl: '3600', upsert: false });
  }

  async function getFileUrl(bucket, path) {
    if (!supabase) return null;
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data?.publicUrl || null;
  }

  async function deleteFile(bucket, path) {
    if (!supabase) return { error: new Error('Supabase not configured') };
    return supabase.storage.from(bucket).remove([path]);
  }

  // ---- AUTH ----

  async function signIn(email, password) {
    if (!supabase) return { data: null, error: new Error('Supabase not configured') };
    return supabase.auth.signInWithPassword({ email, password });
  }

  async function signOut() {
    if (!supabase) return;
    return supabase.auth.signOut();
  }

  async function getSession() {
    if (!supabase) return { data: { session: null } };
    return supabase.auth.getSession();
  }

  function onAuthStateChange(callback) {
    if (!supabase) return () => {};
    const { data: { subscription } } = supabase.auth.onAuthStateChange(callback);
    return () => subscription.unsubscribe();
  }

  // ---- ADMIN: Stats ----

  async function adminGetStats() {
    if (!supabase) return { total: 0, published: 0, draft: 0, documents: 0 };
    const [
      { count: total },
      { count: published },
      { count: draft },
      { count: documents },
    ] = await Promise.all([
      supabase.from('projects').select('*', { count: 'exact', head: true }),
      supabase.from('projects').select('*', { count: 'exact', head: true }).eq('status', 'published'),
      supabase.from('projects').select('*', { count: 'exact', head: true }).eq('status', 'draft'),
      supabase.from('project_documents').select('*', { count: 'exact', head: true }),
    ]);
    return { total, published, draft, documents };
  }

  // ---- Initialize ----
  init();

  return {
    // Public
    getProjects,
    getProjectBySlug,
    getAdjacentProjects,
    // Admin CRUD
    adminGetProjects,
    adminGetProject,
    adminSaveProject,
    adminDeleteProject,
    adminPublishProject,
    adminGetDocuments,
    adminSaveDocument,
    adminDeleteDocument,
    uploadFile,
    getFileUrl,
    deleteFile,
    // Auth
    signIn,
    signOut,
    getSession,
    onAuthStateChange,
    adminGetStats,
    // Utility
    get isSupabase() { return supabase !== null; },
  };
})();

window.DB = DB;
