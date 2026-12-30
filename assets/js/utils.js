/**
 * UTILITY FUNCTIONS
 * Shared helpers used across all pages.
 */

// ---- Resolve asset URL with basePath prefix ----
function assetUrl(path) {
  if (!path || path.startsWith('http') || path.startsWith('//')) return path;
  const base = window.APP_CONFIG?.basePath ?? '';
  // path already starts with '/', just prepend base
  return base + path;
}

// ---- CV button: right file for the current language, with basePath ----
function initCvLink(btnId) {
  const btn = document.getElementById(btnId);
  const urls = window.APP_CONFIG?.site?.cvUrl;
  if (!btn || !urls) return;
  const update = (lang) => {
    btn.href = assetUrl(urls[lang] || urls.fr);
    btn.setAttribute('download', '');
  };
  update(document.documentElement.lang === 'en' ? 'en' : 'fr');
  document.addEventListener('langchange', (e) => update(e.detail.lang));
}

// ---- Format file size ----
function formatFileSize(bytes) {
  if (!bytes || bytes === 0) return '';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

// ---- Format date ----
function formatDate(dateStr, lang = 'fr') {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', {
      year: 'numeric', month: 'long'
    });
  } catch (e) {
    return dateStr;
  }
}

// ---- Get file type icon and class ----
function getFileIcon(filename) {
  const ext = (filename || '').split('.').pop().toLowerCase();
  const map = {
    pdf:  { icon: 'fa-file-pdf',          cls: 'doc-pdf'   },
    doc:  { icon: 'fa-file-word',          cls: 'doc-word'  },
    docx: { icon: 'fa-file-word',          cls: 'doc-word'  },
    xls:  { icon: 'fa-file-excel',         cls: 'doc-excel' },
    xlsx: { icon: 'fa-file-excel',         cls: 'doc-excel' },
    ppt:  { icon: 'fa-file-powerpoint',    cls: 'doc-ppt'   },
    pptx: { icon: 'fa-file-powerpoint',    cls: 'doc-ppt'   },
    zip:  { icon: 'fa-file-zipper',        cls: 'doc-zip'   },
    '7z': { icon: 'fa-file-zipper',        cls: 'doc-zip'   },
    rar:  { icon: 'fa-file-zipper',        cls: 'doc-zip'   },
    shp:  { icon: 'fa-map',               cls: 'doc-geo'   },
    gpkg: { icon: 'fa-database',           cls: 'doc-geo'   },
    geojson: { icon: 'fa-map-location-dot', cls: 'doc-geo' },
    kml:  { icon: 'fa-map-pin',           cls: 'doc-geo'   },
    kmz:  { icon: 'fa-map-pin',           cls: 'doc-geo'   },
    csv:  { icon: 'fa-file-csv',           cls: 'doc-data'  },
    qgz:  { icon: 'fa-layer-group',       cls: 'doc-geo'   },
    qgs:  { icon: 'fa-layer-group',       cls: 'doc-geo'   },
    py:   { icon: 'fa-file-code',          cls: 'doc-code'  },
    html: { icon: 'fa-file-code',          cls: 'doc-code'  },
    js:   { icon: 'fa-file-code',          cls: 'doc-code'  },
    sql:  { icon: 'fa-file-code',          cls: 'doc-code'  },
    txt:  { icon: 'fa-file-lines',         cls: 'doc-other' },
    png:  { icon: 'fa-image',             cls: 'doc-other' },
    jpg:  { icon: 'fa-image',             cls: 'doc-other' },
    jpeg: { icon: 'fa-image',             cls: 'doc-other' },
    tif:  { icon: 'fa-image',             cls: 'doc-other' },
    tiff: { icon: 'fa-image',             cls: 'doc-other' },
    mp4:  { icon: 'fa-file-video',        cls: 'doc-other' },
  };
  return map[ext] || { icon: 'fa-file', cls: 'doc-other' };
}

// ---- Get project localized fields ----
function getProjectField(project, field, lang = 'fr') {
  const localizedKey = `${field}_${lang}`;
  return project[localizedKey] || project[`${field}_fr`] || project[`${field}_en`] || project[field] || '';
}

// ---- Generate technology badge HTML ----
function techBadge(tech) {
  const colorMap = {
    QGIS: 'badge-green', PyQGIS: 'badge-green', Python: 'badge-blue',
    PostgreSQL: 'badge-blue', PostGIS: 'badge-teal', GeoServer: 'badge-orange',
    Leaflet: 'badge-green', OpenLayers: 'badge-blue', Lizmap: 'badge-orange',
    QField: 'badge-teal', 'QGIS Server': 'badge-green', ArcGIS: 'badge-purple',
    'HEC-RAS': 'badge-navy', EPANET: 'badge-navy', AutoCAD: 'badge-gray',
    JavaScript: 'badge-orange', HTML: 'badge-orange', CSS: 'badge-blue',
    GeoJSON: 'badge-teal', KML: 'badge-teal', 'Google Earth': 'badge-purple',
  };
  const cls = colorMap[tech] || 'badge-gray';
  return `<span class="badge ${cls}">${tech}</span>`;
}

// ---- Slugify string ----
function slugify(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// ---- Escape HTML ----
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ---- Show toast notification ----
function showToast(message, type = 'info', duration = 4000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: 'fa-circle-check', error: 'fa-circle-xmark', info: 'fa-circle-info' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ---- Copy text to clipboard ----
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  }
}

// ---- Scroll animations (Intersection Observer) ----
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ---- Navbar scroll effect ----
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const handler = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', handler, { passive: true });
  handler();

  // Mobile menu toggle
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.nav-mobile');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    // Close on link click
    mobileNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }
}

// ---- Back to top button ----
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ---- Active nav link ----
function setActiveNavLink(page) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });
}

// ---- Counter animation ----
function animateCounter(el, target, duration = 1500) {
  const start = 0;
  const startTime = performance.now();
  const update = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(start + (target - start) * eased);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// ---- Get URL param ----
function getUrlParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// ---- Build share URLs ----
function buildShareUrls(url, title) {
  const encoded = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  return {
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encoded}`,
    email:    `mailto:?subject=${encodedTitle}&body=${encoded}`,
  };
}

// ---- Expose globally ----
window.utils = {
  formatFileSize, formatDate, getFileIcon, getProjectField,
  techBadge, slugify, escapeHtml, showToast, copyToClipboard,
  initScrollAnimations, initNavbar, initBackToTop, setActiveNavLink,
  animateCounter, getUrlParam, buildShareUrls,
};
