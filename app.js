/* ==========================================================================
   Neoclassical Veranda Villa — Multi-Angle Architectural Gallery
   ========================================================================== */

const VIEWS = [
  {
    id: 'front-elevation',
    plate: '01',
    title: 'Front Straight Elevation',
    subtitle: 'Daylight · Orthographic Eye-Level',
    category: 'elevation',
    badge: 'New AI Render',
    isOriginal: false,
    src: 'assets/front-elevation.jpg',
    originalFile: 'front-elevation.jpg',
    resolution: '1344 × 756',
    size: '833.8 KB',
    description: 'Head-on symmetrical daylight elevation capturing the warm greige horizontally grooved stucco, fluted ivory pilasters, dual stepped verandas, central bonsai granite planter, teak-slat pedestrian gate, and lush tropical framing.',
    featured: true,
  },
  {
    id: 'front-right-daylight',
    plate: '02',
    title: 'Front-Right 3/4 Elevation',
    subtitle: 'Late Morning · Opposite Approach',
    category: 'elevation',
    badge: 'New AI Render',
    isOriginal: false,
    src: 'assets/front-right-daylight.jpg',
    originalFile: 'front-right-daylight.jpg',
    resolution: '1344 × 756',
    size: '947.0 KB',
    description: 'Opposite three-quarter daylight angle showcasing the pedestrian teak-slat & wrought-iron side gate, white boundary wall cascading with pink bougainvillea, protruding right portico, upper pergola canopy, and driveway SUV.',
  },
  {
    id: 'blue-hour-night-study',
    plate: '03',
    title: 'Deep Blue-Hour Night Study',
    subtitle: 'Twilight Grade · Warm Emissive Accent',
    category: 'elevation',
    badge: 'Lighting Study',
    isOriginal: false,
    src: 'assets/blue-hour-night-study.jpg',
    originalFile: 'blue-hour-night-study.jpg',
    resolution: '1600 × 900',
    size: '429.6 KB',
    description: 'Pixel-aligned slate-cobalt blue-hour study crafted directly from the master frame — cooling ambient sky, stucco, and wet cobblestones while preserving warm 2700K soffit downlights, wall sconces, chandelier glow, and bonsai uplights.',
  },
  {
    id: 'birds-eye-overview',
    plate: '04',
    title: "High Bird's-Eye Site Overview",
    subtitle: 'Golden Afternoon · Elevated 45°',
    category: 'aerial',
    badge: 'New AI Render',
    isOriginal: false,
    src: 'assets/birds-eye-overview.jpg',
    originalFile: 'birds-eye-overview.jpg',
    resolution: '1344 × 756',
    size: '1039.1 KB',
    description: 'Elevated 45-degree aerial overview unveiling the full wrap-around terrace deck, side garden stepping-stone walkway, driveway apron, classical perimeter compound walls, bougainvillea edges, and lush tropical tree canopy.',
  },
  {
    id: 'aerial-drone-front-left',
    plate: '05',
    title: 'Aerial Drone 3/4 (Front-Left)',
    subtitle: 'Twilight Dusk · Drone Altitude',
    category: 'aerial',
    badge: 'New AI Render',
    isOriginal: false,
    src: 'assets/aerial-drone-front-left.jpg',
    originalFile: 'aerial-drone-front-left.jpg',
    resolution: '1344 × 756',
    size: '893.2 KB',
    description: 'Sweeping mid-altitude front-left drone angle under pastel twilight clouds highlighting the stepped upper momty massing, layered cornices, wrought-iron balustrades, glowing veranda soffits, and wet cobblestone puddle reflections.',
  },
  {
    id: 'portico-canopy-closeup',
    plate: '06',
    title: 'Grand Portico & Canopy Close-Up',
    subtitle: 'Blue-Hour · Low-Angle Detail Study',
    category: 'detail',
    badge: 'New AI Render',
    isOriginal: false,
    src: 'assets/portico-canopy-closeup.jpg',
    originalFile: 'portico-canopy-closeup.jpg',
    resolution: '1344 × 756',
    size: '868.7 KB',
    description: 'Dramatic upward twilight study spotlighting the fluted ivory portico columns, molded cornice layers, glowing teak-plank soffits, paneled main door with vertical brass pulls, scrollwork railings, and soaring double-height pilasters.',
  },
  {
    id: 'master-elevation-16x9',
    plate: '07',
    title: 'Master Twilight 16:9 Frame',
    subtitle: 'Rose Dusk · Watermark-Free Crop',
    category: 'detail',
    badge: 'Curated Study',
    isOriginal: false,
    src: 'assets/master-elevation-16x9.jpg',
    originalFile: 'master-elevation-16x9.jpg',
    resolution: '1600 × 900',
    size: '491.2 KB',
    description: 'Clean widescreen architectural framing of the uploaded master photograph — paired pixel-for-pixel with Plate 03 inside the interactive Twilight Dusk to Deep Blue-Hour comparison slider.',
  },
  {
    id: 'monochrome-study',
    plate: '08',
    title: 'Fine-Art Monochrome Study',
    subtitle: 'Platinum Silver-Gelatin · Proportion',
    category: 'detail',
    badge: 'Monochrome',
    isOriginal: false,
    src: 'assets/monochrome-study.jpg',
    originalFile: 'monochrome-study.jpg',
    resolution: '1600 × 900',
    size: '478.0 KB',
    description: 'Subtle platinum-tinted black-and-white study isolating pure classical proportion, cornice shadow depth, pilaster fluting rhythm, horizontal stucco grooves, and ornate wrought-iron scrollwork silhouettes.',
  },
  {
    id: 'original-reference',
    plate: '09',
    title: 'Original Uploaded Master Reference',
    subtitle: 'Uncropped Source · Full 4:3 Frame',
    category: 'elevation',
    badge: 'Original Photo',
    isOriginal: true,
    src: 'assets/original-reference.jpg',
    originalFile: 'original-reference.jpg',
    resolution: '2000 × 1519',
    size: '1693.9 KB',
    description: 'The complete uncropped master twilight photograph supplied for this exhibition — preserving full sky height, birds in flight, tropical canopy, wet cobblestone foreground, and complete architectural context.',
  },
];

const PLANNED_ANGLES = [
  {
    title: 'Rooftop Pergola Lounge Eye-Level',
    note: 'Standing on the upper terrace beneath the cantilevered teak-lined pergola looking across the scrollwork railings.',
  },
  {
    title: 'Rear Courtyard & Side Elevation',
    note: 'Garden-side perspective completing the 360-degree architectural envelope with matching horizontal stucco grooves.',
  },
  {
    title: 'Wide Street Approach (Left)',
    note: 'Low pedestrian street framing leading past the left compound wall, bougainvillea cascades, and driveway SUV.',
  },
  {
    title: 'Main Teak Door & Hardware Macro',
    note: 'Editorial close-up of the paneled natural teak entry door, brass vertical pulls, granite threshold, and sconces.',
  },
  {
    title: 'Covered Veranda Interior Look-Out',
    note: 'From inside the elevated porch looking out through the fluted columns toward the manicured bonsai and street.',
  },
  {
    title: 'Golden-Hour Sunset Facade',
    note: 'Low amber sun raking across the grooved greige stucco and casting long diagonal shadows across the pilasters.',
  },
];

const state = {
  filter: 'all',
  lightboxIndex: 0,
  zoomed: false,
  split: 50,
};

/* ---------- Theme Toggle ---------- */
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeLabel = document.getElementById('themeLabel');

const savedTheme = localStorage.getItem('veranda-villa-theme');
if (savedTheme === 'daylight' || savedTheme === 'dusk') {
  setTheme(savedTheme);
}

function setTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  themeLabel.textContent = theme === 'dusk' ? 'Blue-Hour' : 'Daylight';
  localStorage.setItem('veranda-villa-theme', theme);
}

themeToggle.addEventListener('click', () => {
  const next = htmlEl.getAttribute('data-theme') === 'dusk' ? 'daylight' : 'dusk';
  setTheme(next);
});

/* ---------- Header Scroll & Progress ---------- */
const siteHeader = document.getElementById('siteHeader');
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollUI() {
  const y = window.scrollY;
  siteHeader.classList.toggle('scrolled', y > 40);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0;
  scrollProgress.style.width = `${pct}%`;
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

/* ---------- Hero Switcher ---------- */
const heroImgs = document.querySelectorAll('.hero-img');
const heroChips = document.querySelectorAll('.hero-chip');
let activeHero = 'bluehour';

function showHero(target) {
  activeHero = target;
  heroImgs.forEach((img) => {
    img.classList.toggle('active', img.dataset.hero === target);
  });
  heroChips.forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.target === target);
  });
}

heroChips.forEach((chip) => {
  chip.addEventListener('click', () => showHero(chip.dataset.target));
});

document.getElementById('heroCompareBtn').addEventListener('click', () => {
  document.getElementById('compare').scrollIntoView({ behavior: 'smooth' });
});

setInterval(() => {
  if (window.scrollY > 400 || !document.getElementById('lightbox').hidden) return;
  const order = ['bluehour', 'elevation', 'aerial'];
  const next = order[(order.indexOf(activeHero) + 1) % order.length];
  showHero(next);
}, 7500);

/* ---------- Render Gallery ---------- */
const galleryGrid = document.getElementById('galleryGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderGallery() {
  const filtered = state.filter === 'all'
    ? VIEWS
    : VIEWS.filter((v) => v.category === state.filter);

  galleryGrid.innerHTML = filtered
    .map((view, idx) => {
      const isFeatured = state.filter === 'all' && idx === 0;
      const globalIdx = VIEWS.findIndex((item) => item.id === view.id);
      return `
        <article class="plate-card reveal ${isFeatured ? 'featured' : ''}" data-index="${globalIdx}">
          <div class="plate-media" data-open="${globalIdx}" role="button" tabindex="0" aria-label="Open ${view.title} in full-screen lightbox">
            <img src="${view.src}" alt="${view.title}" loading="${isFeatured ? 'eager' : 'lazy'}" />
            <span class="plate-badge ${view.isOriginal ? 'is-original' : ''}">${view.badge}</span>
            <button type="button" class="plate-expand" data-open="${globalIdx}" aria-label="Inspect full size">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                <path d="M9 4H4v5M15 4h5v5M20 15v5h-5M4 15v5h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
          <div class="plate-body">
            <div>
              <div class="plate-top">
                <span>Plate ${view.plate}</span>
                <span class="plate-specs">${view.resolution}</span>
              </div>
              <h3 class="plate-title">${view.title}</h3>
              <p class="plate-desc">${view.description}</p>
            </div>
            <div class="plate-foot">
              <span class="plate-file" title="${view.originalFile}">${view.originalFile}</span>
              <div class="plate-actions">
                <button type="button" class="text-link" data-open="${globalIdx}">Inspect</button>
                <a class="text-link" href="${view.src}" download="${view.originalFile}">Download</a>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  galleryGrid.querySelectorAll('[data-open]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(Number(el.dataset.open));
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(Number(el.dataset.open));
      }
    });
  });

  observeReveals();
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderGallery();
  });
});

/* ---------- Render Planned Roadmap ---------- */
const roadmapGrid = document.getElementById('roadmapGrid');
roadmapGrid.innerHTML = PLANNED_ANGLES.map(
  (item, idx) => `
    <article class="roadmap-card reveal">
      <div class="roadmap-top">
        <span class="roadmap-index">PASS · ${String(idx + 1).padStart(2, '0')}</span>
        <span class="status-pill">Planned</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.note}</p>
    </article>
  `
).join('');

/* ---------- Render Archive Table ---------- */
function renderArchive() {
  const archiveBody = document.getElementById('archiveBody');
  archiveBody.innerHTML = VIEWS.map(
    (view, idx) => `
      <tr>
        <td class="mono">${view.plate}</td>
        <td><strong>${view.title}</strong></td>
        <td class="mono">${view.originalFile}</td>
        <td class="mono">${view.resolution}</td>
        <td class="mono">${view.size}</td>
        <td class="col-action">
          <span class="row-actions">
            <button type="button" class="text-link" data-archive-open="${idx}">View</button>
            <a class="text-link" href="${view.src}" download="${view.originalFile}">JPG ↓</a>
          </span>
        </td>
      </tr>
    `
  ).join('');

  archiveBody.querySelectorAll('[data-archive-open]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(Number(btn.dataset.archiveOpen)));
  });
}

/* ---------- Comparison Split Slider ---------- */
const compareStage = document.getElementById('compareStage');
const compareAfterWrap = document.getElementById('compareAfterWrap');
const compareHandle = document.getElementById('compareHandle');
const presetBtns = document.querySelectorAll('.preset-btn');

let isDragging = false;

function setSplit(pct) {
  const clamped = Math.max(2, Math.min(98, pct));
  state.split = clamped;
  compareAfterWrap.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
  compareHandle.style.left = `${clamped}%`;
  compareHandle.setAttribute('aria-valuenow', String(Math.round(clamped)));
  presetBtns.forEach((b) => {
    b.classList.toggle('active', Math.abs(Number(b.dataset.split) - clamped) < 4);
  });
}

function updateSplitFromPointer(clientX) {
  const rect = compareStage.getBoundingClientRect();
  const pct = ((clientX - rect.left) / rect.width) * 100;
  setSplit(pct);
}

compareStage.addEventListener('pointerdown', (e) => {
  isDragging = true;
  compareStage.setPointerCapture(e.pointerId);
  updateSplitFromPointer(e.clientX);
});

compareStage.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  updateSplitFromPointer(e.clientX);
});

compareStage.addEventListener('pointerup', () => {
  isDragging = false;
});

compareStage.addEventListener('pointercancel', () => {
  isDragging = false;
});

compareHandle.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') setSplit(state.split - 5);
  if (e.key === 'ArrowRight') setSplit(state.split + 5);
});

presetBtns.forEach((btn) => {
  btn.addEventListener('click', () => setSplit(Number(btn.dataset.split)));
});

/* ---------- Lightbox ---------- */
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbFigure = document.getElementById('lbFigure');
const lbPlate = document.getElementById('lbPlate');
const lbTitle = document.getElementById('lbTitle');
const lbSub = document.getElementById('lbSub');
const lbDescription = document.getElementById('lbDescription');
const lbFilename = document.getElementById('lbFilename');
const lbDownloadBtn = document.getElementById('lbDownloadBtn');
const lbThumbs = document.getElementById('lbThumbs');
const lbZoomPlus = document.getElementById('lbZoomPlus');

function buildThumbs() {
  lbThumbs.innerHTML = VIEWS.map(
    (v, idx) => `
      <button type="button" class="lb-thumb" data-thumb="${idx}" aria-label="View ${v.title}">
        <img src="${v.src}" alt="" />
      </button>
    `
  ).join('');

  lbThumbs.querySelectorAll('.lb-thumb').forEach((btn) => {
    btn.addEventListener('click', () => showLightboxSlide(Number(btn.dataset.thumb)));
  });
}

function showLightboxSlide(index) {
  const total = VIEWS.length;
  state.lightboxIndex = (index + total) % total;
  const view = VIEWS[state.lightboxIndex];

  setZoom(false);
  lbImage.src = view.src;
  lbImage.alt = view.title;
  lbPlate.textContent = `${view.plate} / ${String(total).padStart(2, '0')}`;
  lbTitle.textContent = view.title;
  lbSub.textContent = `${view.subtitle} · ${view.resolution} · ${view.size}`;
  lbDescription.textContent = view.description;
  lbFilename.textContent = view.originalFile;
  lbDownloadBtn.href = view.src;
  lbDownloadBtn.download = view.originalFile;

  lbThumbs.querySelectorAll('.lb-thumb').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === state.lightboxIndex);
  });
}

function openLightbox(index) {
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  showLightboxSlide(index);
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
  setZoom(false);
}

function setZoom(next) {
  state.zoomed = next;
  lbFigure.classList.toggle('zoomed', next);
  lbZoomPlus.style.opacity = next ? '0' : '1';
}

document.getElementById('lbCloseBtn').addEventListener('click', closeLightbox);
document.getElementById('lbBackdrop').addEventListener('click', closeLightbox);
document.getElementById('lbPrevBtn').addEventListener('click', () => showLightboxSlide(state.lightboxIndex - 1));
document.getElementById('lbNextBtn').addEventListener('click', () => showLightboxSlide(state.lightboxIndex + 1));
document.getElementById('lbZoomBtn').addEventListener('click', () => setZoom(!state.zoomed));
lbImage.addEventListener('click', () => setZoom(!state.zoomed));

window.addEventListener('keydown', (e) => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showLightboxSlide(state.lightboxIndex - 1);
  if (e.key === 'ArrowRight') showLightboxSlide(state.lightboxIndex + 1);
});

/* ---------- Scroll Reveal Observer ---------- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
);

function observeReveals() {
  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observer.observe(el));
}

/* ---------- Initialize ---------- */
buildThumbs();
renderGallery();
renderArchive();
setSplit(50);
observeReveals();
