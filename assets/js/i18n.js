/**
 * INTERNATIONALIZATION (i18n) MODULE
 * Bilingual support: French / English
 *
 * Usage:
 *   - Add data-i18n="key.path" to HTML elements
 *   - Add data-i18n-attr="placeholder:key" for attributes
 *   - Call i18n.t('key.path') to get a translated string in JS
 *   - Call i18n.setLang('en') to switch language
 */

const i18n = (() => {
  let translations = {};
  let currentLang  = 'fr';
  let loadedLangs  = {};

  // ---- Resolve dot-notation key ----
  function resolve(obj, key) {
    return key.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : null), obj);
  }

  // ---- Load a locale JSON file ----
  async function loadLocale(lang) {
    if (loadedLangs[lang]) return loadedLangs[lang];
    try {
      const base = window.APP_CONFIG?.basePath ?? '';
      const res  = await fetch(`${base}/locales/${lang}.json?v=${Date.now()}`);
      const data = await res.json();
      loadedLangs[lang] = data;
      return data;
    } catch (e) {
      console.warn(`[i18n] Failed to load locale: ${lang}`, e);
      return {};
    }
  }

  // ---- Get translation ----
  function t(key, params = {}) {
    let str = resolve(translations, key);
    if (str === null) {
      console.warn(`[i18n] Missing key: ${key}`);
      return key;
    }
    // Replace {param} placeholders
    Object.keys(params).forEach(k => {
      str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), params[k]);
    });
    return str;
  }

  // ---- Apply translations to DOM ----
  function apply(root = document) {
    // Text content: data-i18n="key"
    root.querySelectorAll('[data-i18n]').forEach(el => {
      const key  = el.getAttribute('data-i18n');
      const val  = t(key);
      if (val !== key) {
        el.innerHTML = val;
      }
    });

    // HTML content: data-i18n-html="key"
    root.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const val = t(key);
      if (val !== key) el.innerHTML = val;
    });

    // Attributes: data-i18n-attr="placeholder:key,title:other.key"
    root.querySelectorAll('[data-i18n-attr]').forEach(el => {
      const pairs = el.getAttribute('data-i18n-attr').split(',');
      pairs.forEach(pair => {
        const [attr, key] = pair.trim().split(':');
        const val = t(key.trim());
        if (val !== key.trim()) el.setAttribute(attr.trim(), val);
      });
    });

    // Document title
    const titleEl = root.querySelector('[data-i18n-title]');
    if (titleEl) {
      const key = titleEl.getAttribute('data-i18n-title');
      document.title = t(key);
    }

    // Update html lang attribute
    document.documentElement.lang = currentLang;
  }

  // ---- Switch language ----
  async function setLang(lang, persist = true) {
    if (!['fr', 'en'].includes(lang)) lang = 'fr';
    currentLang  = lang;
    translations = await loadLocale(lang);
    if (persist) localStorage.setItem('portfolio_lang', lang);
    apply();

    // Update lang switcher buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Dispatch event for other modules
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  // ---- Initialize ----
  async function init() {
    const saved  = localStorage.getItem('portfolio_lang');
    const config = window.APP_CONFIG?.defaultLang || 'fr';
    const lang   = saved || config;
    await setLang(lang, false);
  }

  // ---- Public API ----
  return { t, apply, setLang, init, get lang() { return currentLang; } };
})();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => i18n.init());
} else {
  i18n.init();
}

// Expose globally
window.i18n = i18n;
