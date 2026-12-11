// ==========================================
// 1. Alternador de tema diurno / nocturno (Light / Dark Mode)
// ==========================================
const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

function applyTheme(theme) {
  if (theme === 'light') {
    htmlEl.setAttribute('data-theme', 'light');
    localStorage.setItem('portfolio-theme', 'light');
  } else {
    htmlEl.removeAttribute('data-theme');
    localStorage.setItem('portfolio-theme', 'dark');
  }
}

// Inicializar tema respetando guardado o preferencia del sistema
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) {
  applyTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
  applyTheme('light');
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isLight = htmlEl.getAttribute('data-theme') === 'light';
    applyTheme(isLight ? 'dark' : 'light');
  });
}

// ==========================================
// 2. Sistema de Internacionalización (i18n ES / EN)
// ==========================================
function getNestedTranslation(obj, keyPath) {
  if (!obj) return null;
  const parts = keyPath.split('.');
  let cur = obj;
  for (const part of parts) {
    if (!cur || cur[part] === undefined) return null;
    cur = cur[part];
  }
  return cur;
}

function setLanguage(lang) {
  if (!window.I18N || !window.I18N[lang]) {
    lang = 'es';
  }

  const dict = window.I18N[lang];
  htmlEl.lang = lang;
  localStorage.setItem('portfolio-lang', lang);

  // Meta & Page Title
  const pageDictionary = dict[document.body.dataset.page];
  if (pageDictionary && pageDictionary.pageTitle) {
    document.title = pageDictionary.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', pageDictionary.pageDescription);
  } else if (dict.meta) {
    if (dict.meta.title) document.title = dict.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.meta.desc) metaDesc.setAttribute('content', dict.meta.desc);
  }

  // Text translations
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = getNestedTranslation(dict, key);
    if (val !== null) el.textContent = val;
  });

  // HTML markup translations (preserve <strong>, <code>, <br>)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const val = getNestedTranslation(dict, key);
    if (val !== null) el.innerHTML = val;
  });

  // Title and Aria attributes
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    const val = getNestedTranslation(dict, key);
    if (val !== null) el.setAttribute('title', val);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    const val = getNestedTranslation(dict, key);
    if (val !== null) el.setAttribute('aria-label', val);
  });

  // Update open/closed state of drawer toggle buttons on language switch
  document.querySelectorAll('.btn-drawer-toggle').forEach(btn => {
    const textSpan = btn.querySelector('.btn-drawer-text');
    if (!textSpan) return;
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    if (dict && dict.projects) {
      textSpan.textContent = isExpanded 
        ? (dict.projects.drawerCollapse || 'Plegar Aspectos Técnicos Clave')
        : (dict.projects.drawerExpand || 'Desplegar Aspectos Técnicos Clave');
    }
  });

  // Dynamic CV Links & Previews (ES vs EN)
  const heroCvBtn = document.getElementById('hero-cv-btn');
  const cvPdfBtn = document.getElementById('cv-pdf-btn');
  const cvEnBtn = document.getElementById('cv-en-btn');
  const cvDocxBtn = document.getElementById('cv-docx-btn');
  const cvPreviewImg = document.getElementById('cv-preview-img');
  const cvPreviewWrapper = document.getElementById('cv-preview-wrapper');

  if (lang === 'en') {
    if (heroCvBtn) heroCvBtn.setAttribute('href', 'docs/Carlos_Juarez_en.pdf?v=6915bb5e');
    if (cvPdfBtn) cvPdfBtn.setAttribute('href', 'docs/Carlos_Juarez_en.pdf?v=6915bb5e');
    if (cvEnBtn) cvEnBtn.setAttribute('href', 'docs/Carlos_Juarez_CV.pdf?v=0d23034e');
    if (cvDocxBtn) cvDocxBtn.setAttribute('href', 'docs/Carlos_Juarez_en.docx');
    if (cvPreviewImg) {
      cvPreviewImg.setAttribute('src', 'images/cv-preview-en.png?v=6915bb5e');
      cvPreviewImg.setAttribute('alt', 'Curriculum Vitae Carlos Juárez (English)');
    }
    if (cvPreviewWrapper) {
      cvPreviewWrapper.setAttribute('onclick', "openLightbox('images/cv-preview-en.png?v=6915bb5e', 'Professional Curriculum Vitae - Carlos Juárez')");
    }
  } else {
    if (heroCvBtn) heroCvBtn.setAttribute('href', 'docs/Carlos_Juarez_CV.pdf?v=0d23034e');
    if (cvPdfBtn) cvPdfBtn.setAttribute('href', 'docs/Carlos_Juarez_CV.pdf?v=0d23034e');
    if (cvEnBtn) cvEnBtn.setAttribute('href', 'docs/Carlos_Juarez_en.pdf?v=6915bb5e');
    if (cvDocxBtn) cvDocxBtn.setAttribute('href', 'docs/Carlos_Juarez.docx');
    if (cvPreviewImg) {
      cvPreviewImg.setAttribute('src', 'images/cv-preview.png?v=0d23034e');
      cvPreviewImg.setAttribute('alt', 'Curriculum Vitae Carlos Juárez (Español)');
    }
    if (cvPreviewWrapper) {
      cvPreviewWrapper.setAttribute('onclick', "openLightbox('images/cv-preview.png?v=0d23034e', 'Curriculum Vitae Profesional - Carlos Juárez')");
    }
  }

  // Update Navbar Language Toggle Pill UI
  const esCode = document.querySelector('.lang-code.es');
  const enCode = document.querySelector('.lang-code.en');
  if (esCode && enCode) {
    if (lang === 'en') {
      esCode.classList.remove('active');
      enCode.classList.add('active');
    } else {
      esCode.classList.add('active');
      enCode.classList.remove('active');
    }
  }

  const langToggleBtn = document.getElementById('lang-toggle');
  if (langToggleBtn && dict.nav) {
    langToggleBtn.setAttribute('title', dict.nav.langTitle);
    langToggleBtn.setAttribute('aria-label', dict.nav.langAria);
  }

  // Sync URL cleanly without breaking subpath or root
  try {
    const url = new URL(window.location.href);
    if (lang === 'en') {
      url.searchParams.set('lang', 'en');
    } else {
      url.searchParams.delete('lang');
    }
    const cleanSearch = url.searchParams.toString() ? '?' + url.searchParams.toString() : '';
    window.history.replaceState({ lang }, '', url.pathname + cleanSearch + url.hash);
  } catch (e) {
    // Fallback
  }
}

// Inicializar idioma (URL ?lang=, /en, localStorage o por defecto 'es')
const pathLower = window.location.pathname.toLowerCase();
const pathIsEn = pathLower.endsWith('/en') || pathLower.includes('/en/');
const urlParams = new URLSearchParams(window.location.search);
const savedLang = localStorage.getItem('portfolio-lang');
const initialLang = urlParams.get('lang') || (pathIsEn ? 'en' : (savedLang || 'es'));

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setLanguage(initialLang));
} else {
  setLanguage(initialLang);
}

const langToggle = document.getElementById('lang-toggle');
if (langToggle) {
  langToggle.addEventListener('click', () => {
    const cur = htmlEl.lang === 'en' ? 'en' : 'es';
    const target = cur === 'en' ? 'es' : 'en';
    setLanguage(target);
  });
}

// ==========================================
// 3. Navegación móvil
// ==========================================
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// ==========================================
// 4. Filtro de proyectos
// ==========================================
const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
const projectItems = document.querySelectorAll('.project-item');
const technologyFilter = document.getElementById('technology-filter');
const projectsEmpty = document.getElementById('projects-empty');
const projectTechnologies = new Map([
  ['nodejs', 'Node.js'], ['java', 'Java'], ['python', 'Python'],
  ['typescript', 'TypeScript'], ['rust', 'Rust'], ['javascript', 'JS'], ['php', 'PHP'], ['go', 'Go'],
  ["claude", "Claude"],
  ["codex", "Codex"],
  ["antigravity", "Antigravity"],
  ["n8n", "n8n"],
  ["zapier", "Zapier"],
  ["make", "Make"],
  ["mcp", "MCP"],
  ["spec-driven", "Spec-Driven Dev"],
  ["powershell", "PowerShell 7"],
  ["express", "Express.js"],
  ["spring-boot", "Spring Boot"],
  ["react", "React"],
  ["nextjs", "Next.js"],
  ["vue", "Vue.js"],
  ["angular", "Angular"],
  ["django", "Django"],
  ["laravel", "Laravel"],
  ["wails", "Wails (Go + Web)"],
  ["postgresql", "PostgreSQL"],
  ["mysql", "MySQL"],
  ["mariadb", "MariaDB"],
  ["sqlserver", "SQL Server"],
  ["mongodb", "MongoDB"],
  ["odbc", "ODBC DB2"],
  ["render", "Render Cloud"],
  ["azure", "Azure"],
  ["docker", "Docker"],
  ["synology", "Synology NAS"],
  ["git", "Git"],
  ["github", "GitHub"],
  ["ibm-i", "IBM i (AS/400)"],
  ["hllapi", "IBM HLLAPI"],
  ["rest-api", "APIs REST"],
  ["outlook-mapi", "Outlook MAPI"],
  ["ni-daqmx", "NI-DAQmx"],
]);
const requestedTechnology = new URLSearchParams(window.location.search).get('tech');
let selectedTechnology = projectTechnologies.has(requestedTechnology) ? requestedTechnology : null;
let selectedCategory = 'all';

function applyProjectFilters() {
  let visibleCount = 0;
  projectItems.forEach(item => {
    const categories = (item.getAttribute('data-category') || '').split(/\s+/);
    const technologies = (item.getAttribute('data-technologies') || '').split(/\s+/);
    const matchesCategory = selectedCategory === 'all' || categories.includes(selectedCategory);
    const matchesTechnology = !selectedTechnology || technologies.includes(selectedTechnology);
    const visible = matchesCategory && matchesTechnology;
    item.style.display = visible ? (item.classList.contains('project-card') ? 'flex' : 'grid') : 'none';
    if (visible) visibleCount++;
  });
  filterBtns.forEach(btn => {
    const active = btn.getAttribute('data-filter') === selectedCategory;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  if (technologyFilter) {
    technologyFilter.hidden = !selectedTechnology;
    technologyFilter.textContent = selectedTechnology ? projectTechnologies.get(selectedTechnology) + ' ×' : '';
  }
  if (projectsEmpty) projectsEmpty.hidden = visibleCount > 0;
}

function clearProjectTechnology() {
  selectedTechnology = null;
  const url = new URL(window.location.href);
  url.searchParams.delete('tech');
  window.history.replaceState(null, '', url.pathname + url.search + url.hash);
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    selectedCategory = btn.getAttribute('data-filter');
    if (selectedCategory === 'all') clearProjectTechnology();
    applyProjectFilters();
  });
});

if (technologyFilter) {
  technologyFilter.addEventListener('click', () => {
    clearProjectTechnology();
    applyProjectFilters();
  });
}
if (filterBtns.length) applyProjectFilters();

// ==========================================
// 5. Modal Lightbox para infografías y CV
// ==========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDownload = document.getElementById('lightbox-download');

function openLightbox(imgSrc, title) {
  if (!lightbox) return;
  const currentLang = htmlEl.lang === 'en' ? 'en' : 'es';
  const defaultTitle = window.I18N && window.I18N[currentLang] && window.I18N[currentLang].lightbox 
    ? window.I18N[currentLang].lightbox.defaultTitle 
    : 'Infografía de Arquitectura Técnica';

  lightboxImg.src = imgSrc;
  lightboxTitle.textContent = title || defaultTitle;
  lightboxDownload.href = imgSrc;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('active');
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

// Cerrar con la tecla ESC (Lightbox)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
    closeLightbox();
  }
});

// ==========================================
// 6. Cajón Desplegable de Aspectos Técnicos Clave
// ==========================================
function toggleTechDrawer(drawerId, btn) {
  const drawer = document.getElementById(drawerId);
  if (!drawer) return;

  const isOpen = drawer.classList.contains('is-open');
  const currentLang = htmlEl.lang === 'en' ? 'en' : 'es';
  const dict = window.I18N && window.I18N[currentLang] ? window.I18N[currentLang].projects : null;

  const defaultExpand = dict && dict.drawerExpand ? dict.drawerExpand : 'Desplegar Aspectos Técnicos Clave';
  const defaultCollapse = dict && dict.drawerCollapse ? dict.drawerCollapse : 'Plegar Aspectos Técnicos Clave';

  // Encontrar botones relacionados con este drawer
  const toggleButtons = document.querySelectorAll(`button[onclick*="'${drawerId}'"], button[onclick*='"${drawerId}"']`);

  if (isOpen) {
    drawer.classList.remove('is-open');
    toggleButtons.forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.classList.remove('active', 'is-open');
      const textSpan = b.querySelector('.btn-drawer-text');
      if (textSpan) textSpan.textContent = defaultExpand;
    });
  } else {
    drawer.classList.add('is-open');
    toggleButtons.forEach(b => {
      b.setAttribute('aria-expanded', 'true');
      b.classList.add('active', 'is-open');
      const textSpan = b.querySelector('.btn-drawer-text');
      if (textSpan) textSpan.textContent = defaultCollapse;
    });
  }
}

