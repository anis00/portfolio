/**
 * PORTFOLIO CONFIGURATION
 * Anis HARMEL – GIS & Geomatics Expert
 *
 * HOW TO CONFIGURE:
 * 1. Create a Supabase project at https://supabase.com
 * 2. Copy your project URL and anon key from Project Settings > API
 * 3. Replace the placeholder values below
 * 4. Never commit your service_role key here (keep it server-side only)
 */

const APP_CONFIG = {
  // ----------------------------------------------------------------
  // SUPABASE CONFIGURATION
  // ----------------------------------------------------------------
  supabase: {
    url:     'https://ctwpbtwvrudyfjpdjlyn.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN0d3BidHd2cnVkeWZqcGRqbHluIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgxNTcwNjAsImV4cCI6MjExMzczMzA2MH0.tbRJISVpdafCZwoNb05mYLukk9HWpObTKpc9PSfIOKY',
  },

  // ----------------------------------------------------------------
  // SITE CONFIGURATION
  // ----------------------------------------------------------------
  site: {
    title:    'Anis HARMEL – Expert SIG & Géomatique',
    titleEn:  'Anis HARMEL – GIS & Geomatics Expert',
    email:    'anis.7armel@gmail.com',
    phone:    '+216 56 555 214',
    linkedin: 'https://www.linkedin.com/in/anisharmel',
    github:   'https://github.com/anis00',
    upwork:   'https://www.upwork.com/freelancers/~013b76a6985c36d51a',
    location: 'Tunis, Tunisie',
    cvUrl: {
      fr: '/assets/files/CV_Anis_HARMEL_Complet_FR.pdf',
      en: '/assets/files/CV_Anis_HARMEL_Full_EN.pdf',
    },
  },

  // ----------------------------------------------------------------
  // FEATURES FLAGS
  // ----------------------------------------------------------------
  features: {
    // If false, projects are loaded from /data/projects.json (local fallback)
    useSupabase: false,

    // Show contact form (requires a form backend like Formspree or Supabase)
    contactForm: false,
    contactFormUrl: '',  // e.g. https://formspree.io/f/xxxx

    // Enable project search
    search: true,

    // Enable language switcher
    i18n: true,
  },

  // ----------------------------------------------------------------
  // BASE PATH (auto-detected)
  // '' on localhost, '/portfolio' on GitHub Pages
  // ----------------------------------------------------------------
  basePath: (() => {
    const h = window.location.hostname;
    if (h === 'localhost' || h === '127.0.0.1') return '';
    // Extract first path segment (e.g. '/portfolio')
    const m = window.location.pathname.match(/^(\/[^/]+)/);
    return m ? m[1] : '';
  })(),

  // ----------------------------------------------------------------
  // DEFAULT LANGUAGE
  // ----------------------------------------------------------------
  defaultLang: 'fr',   // 'fr' or 'en'

  // ----------------------------------------------------------------
  // ANALYTICS (optional)
  // ----------------------------------------------------------------
  analytics: {
    enabled: false,
    id: '',  // Google Analytics measurement ID
  },
};

// Make config globally available
window.APP_CONFIG = APP_CONFIG;
