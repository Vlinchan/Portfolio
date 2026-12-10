import * as THREE from 'three';

// ==========================================================
// PORTFOLIO DATA (Grounded with your real repo assets)
// ==========================================================
const EXPERIENCES = [
  {
    id: 'cim-tools',
    role: 'IT Admin',
    company: 'CIM Tools Pvt. Ltd.',
    location: 'Bengaluru, India',
    period: 'Present',
    current: true,
    categories: ['networking', 'operations'],
    summary: 'Currently working as IT Admin handling enterprise networking tasks, network administration, connectivity, and day-to-day IT infrastructure operations.',
    bullets: [
      'Manage enterprise networking tasks, LAN/WAN connectivity, and internal network stability.',
      'Handle day-to-day IT administration, workstation support, and proactive system maintenance.',
      'Diagnose and resolve network, hardware, and software issues to keep operations smooth.'
    ],
    tags: ['Enterprise Networking', 'IT Administration', 'Troubleshooting', 'Infrastructure Ops']
  },
  {
    id: 'goat-gaming',
    role: 'IT Manager',
    company: 'Goat Gaming Cafe',
    location: 'New BEL Road, Bengaluru',
    period: 'Aug – Nov',
    current: false,
    categories: ['networking', 'hardware', 'operations'],
    summary: 'Managed technical operations and customer support — maintaining the PC fleet, game updates, local cafe network, PlayStation 5 setups, and racing simulator.',
    bullets: [
      'Handled PC fleet updates, game patching, launch checks, and troubleshooting across all gaming PCs.',
      'Managed local cafe networking to maintain low-latency, stable multiplayer sessions.',
      'Set up PlayStation 5 (PS5) stations, connected/paired controllers, and configured the racing simulator.',
      'Supported customers directly on the floor to deliver seamless gaming sessions.'
    ],
    tags: ['PC Fleet & Updates', 'Game Patch Ops', 'Cafe Networking', 'PS5 & Controllers', 'Racing Sim Setup', 'Customer Ops']
  }
];

const PROJECTS = [
  {
    id: 'fashion-rec',
    title: 'Fashion Recommendation System',
    category: 'AI & ML',
    tags: ['Computer Vision', 'Diffusion Models', 'AI'],
    shortDesc: 'Smart AI-powered system that suggests similar outfits and lets users virtually try them on using state-of-the-art diffusion models.',
    fullDesc: 'Combines computer vision, deep learning embeddings, and generative diffusion models to retrieve matching styles and render virtual try-on previews.',
    highlights: [
      'Visual similarity retrieval powered by deep feature extraction.',
      'Virtual try-on pipeline built with generative diffusion models.',
      'End-to-end computer vision workflow for apparel matching.'
    ],
    github: 'https://github.com/Vlinchan/Fashion-Recommendation-System',
    image: 'assets/images/fashion.png'
  },
  {
    id: 'ai-story',
    title: 'AI Story Teller',
    category: 'AI & ML',
    tags: ['Python', 'Generative AI', 'NLP'],
    shortDesc: 'Interactive app that generates personalized narrative experiences using generative AI models from custom prompts, genres, and characters.',
    fullDesc: 'An interactive storytelling engine built with Python and NLP / Generative AI models, letting users steer plotlines, genres, and characters dynamically.',
    highlights: [
      'Dynamic narrative generation from custom prompts and genres.',
      'Character-aware story progression via Python NLP pipelines.',
      'Clean interactive experience for creative ideation.'
    ],
    github: 'https://github.com/Vlinchan/Ai_story_teller',
    image: 'assets/images/aistory.png'
  },
  {
    id: 'employee-tracker',
    title: 'Employee Performance Tracker',
    category: 'Mobile',
    tags: ['Kotlin', 'Android', 'Firebase'],
    shortDesc: 'Native Android app for managing workforce metrics, attendance, and daily performance with offline-first reliability.',
    fullDesc: 'Built with Kotlin, Room SQLite, and Firebase Auth for reliable workforce attendance tracking and daily performance monitoring even offline.',
    highlights: [
      'Offline-first architecture using Room SQLite local persistence.',
      'Secure user sign-in via Firebase Authentication.',
      'Native Kotlin Android interface for daily workforce metrics.'
    ],
    github: 'https://github.com/Vlinchan/EmployeeTracker',
    image: 'assets/images/emp.png'
  },
  {
    id: 'pink-cat',
    title: 'Pink Cat Game 2D Platformer',
    category: 'Game Dev',
    tags: ['Godot', 'Game Dev', '2D'],
    shortDesc: 'A fun 2D platformer built with Godot Engine where the player controls a pink cat with responsive movement, jumping, and enemy avoidance.',
    fullDesc: 'A 2D platformer created in Godot Engine demonstrating responsive physics, collision detection, jumping mechanics, and enemy avoidance.',
    highlights: [
      'Responsive 2D character movement and jumping controls in Godot.',
      'Enemy patrol and avoidance mechanics with crisp collisions.',
      'Modular scene design showcasing core game dev architecture.'
    ],
    github: 'https://github.com/Vlinchan/Pink-cat',
    image: 'assets/images/cat.png'
  }
];

const SKILLS = [
  { name: 'Python', cat: 'AI & ML' },
  { name: 'TensorFlow', cat: 'AI & ML' },
  { name: 'PyTorch', cat: 'AI & ML' },
  { name: 'LangChain', cat: 'AI & ML' },
  { name: 'OpenCV', cat: 'AI & ML' },
  { name: 'Diffusion Models', cat: 'AI & ML' },
  { name: 'React', cat: 'Dev & Game' },
  { name: 'FastAPI', cat: 'Dev & Game' },
  { name: 'Kotlin', cat: 'Dev & Game' },
  { name: 'Android', cat: 'Dev & Game' },
  { name: 'Firebase', cat: 'Dev & Game' },
  { name: 'Godot', cat: 'Dev & Game' },
  { name: 'Enterprise Networking', cat: 'IT & Networking' },
  { name: 'IT Administration', cat: 'IT & Networking' },
  { name: 'PC Fleet & Game Ops', cat: 'IT & Networking' },
  { name: 'PS5 & Racing Sim Setup', cat: 'IT & Networking' }
];

const state = {
  theme: 'dark',
  expFilter: 'all',
  expandedExp: { 'cim-tools': true, 'goat-gaming': true },
  projectFilter: 'all',
  skillFilter: 'all',
  cmdIndex: 0
};

// ==========================================================
// TOAST HELPER
// ==========================================================
let toastTimer = null;
function showToast(message, isError = false) {
  const toast = document.getElementById('toast');
  const text = document.getElementById('toastText');
  const icon = document.getElementById('toastIcon');
  if (!toast || !text) return;
  text.textContent = message;
  if (icon) {
    icon.className = isError ? 'bx bx-error-circle' : 'bx bx-check-circle';
    icon.style.color = isError ? '#ef4444' : '#10b981';
  }
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
}

// ==========================================================
// THEME, CURSOR GLOW & PARTICLES
// ==========================================================
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('vl_portfolio_theme', theme); } catch (_) {}
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = theme === 'dark' ? 'bx bx-sun' : 'bx bx-moon';
}

function initAmbientEffects() {
  let saved = 'dark';
  try {
    const s = localStorage.getItem('vl_portfolio_theme');
    if (s === 'light' || s === 'dark') saved = s;
  } catch (_) {}
  applyTheme(saved);

  const glow = document.getElementById('cursorGlow');
  if (glow) {
    document.addEventListener('pointermove', e => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    }, { passive: true });
  }

  const particles = document.getElementById('particles');
  if (particles) {
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = (Math.random() * 3.5 + 2).toFixed(1);
      p.style.cssText = `
        left:${(Math.random() * 100).toFixed(1)}%;
        width:${size}px;
        height:${size}px;
        animation-duration:${(Math.random() * 14 + 10).toFixed(1)}s;
        animation-delay:${(Math.random() * -18).toFixed(1)}s;
      `;
      particles.appendChild(p);
    }
  }
}

function bindSpotlightCards() {
  document.querySelectorAll('.spotlight-card').forEach(card => {
    if (card.dataset.spotBound) return;
    card.dataset.spotBound = '1';
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

// ==========================================================
// RENDER EXPERIENCE, PROJECTS & SKILLS
// ==========================================================
function renderExperience() {
  const list = document.getElementById('experienceList');
  if (!list) return;
  const items = state.expFilter === 'all'
    ? EXPERIENCES
    : EXPERIENCES.filter(e => e.categories.includes(state.expFilter));

  list.innerHTML = items.map(exp => {
    const open = !!state.expandedExp[exp.id];
    return `
      <div class="exp-item">
        <div class="exp-node ${exp.current ? 'current' : ''}"></div>
        <article class="surface-card spotlight-card exp-card">
          <div class="exp-head">
            <div>
              <span class="exp-period ${exp.current ? 'current' : ''}">${exp.period}</span>
              <span class="exp-loc">${exp.location}</span>
              <h3>${exp.role}</h3>
              <p class="company-accent">${exp.company}</p>
            </div>
            <button type="button" class="btn-chip" data-toggle-exp="${exp.id}">
              ${open ? 'Hide Details' : 'View Responsibilities'}
            </button>
          </div>
          <p class="card-body" style="margin-top:1.4rem;">${exp.summary}</p>
          ${open ? `<ul class="exp-bullets">${exp.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
          <div class="tag-row" style="margin-top:1.8rem;">
            ${exp.tags.map(t => `<span>${t}</span>`).join('')}
          </div>
        </article>
      </div>
    `;
  }).join('');

  bindSpotlightCards();
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  const items = state.projectFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === state.projectFilter);

  grid.innerHTML = items.map(p => `
    <article class="surface-card spotlight-card project-card">
      <div class="project-img">
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        <span class="project-cat-badge">${p.category}</span>
      </div>
      <div class="project-body">
        <div>
          <h3>${p.title}</h3>
          <p>${p.shortDesc}</p>
          <div class="tag-row" style="margin-top:1.4rem;">
            ${p.tags.map(t => `<span>${t}</span>`).join('')}
          </div>
        </div>
        <div class="project-actions">
          <button type="button" class="link-accent" data-open-project="${p.id}">
            <span>Inspect Details</span>
            <i class="bx bx-right-arrow-alt"></i>
          </button>
          <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn-chip">
            <i class="bx bxl-github"></i> GitHub
          </a>
        </div>
      </div>
    </article>
  `).join('');

  bindSpotlightCards();
}

function renderSkills() {
  const cloud = document.getElementById('skillsCloud');
  if (!cloud) return;
  const items = state.skillFilter === 'all'
    ? SKILLS
    : SKILLS.filter(s => s.cat === state.skillFilter);
  cloud.innerHTML = items.map(s => `<span>${s.name}</span>`).join('');
}

// ==========================================================
// MODALS & COMMAND PALETTE
// ==========================================================
function openProjectModal(id) {
  const p = PROJECTS.find(item => item.id === id);
  if (!p) return;
  document.getElementById('pmImg').src = p.image;
  document.getElementById('pmImg').alt = p.title;
  document.getElementById('pmCat').textContent = p.category;
  document.getElementById('pmTitle').textContent = p.title;
  document.getElementById('pmDesc').textContent = p.fullDesc;
  document.getElementById('pmGithub').href = p.github;
  document.getElementById('pmHighlights').innerHTML = p.highlights.map(h => `<li>${h}</li>`).join('');
  document.getElementById('pmTags').innerHTML = p.tags.map(t => `<span>${t}</span>`).join('');
  document.getElementById('projectModal').classList.remove('hidden');
}

function closeModals() {
  document.getElementById('projectModal')?.classList.add('hidden');
  document.getElementById('resumeModal')?.classList.add('hidden');
  document.getElementById('cmdModal')?.classList.add('hidden');
}

const COMMANDS = [
  { id: 'home', label: 'Jump to Home', hint: 'Hero & 3D Model', icon: 'bx-home', run: () => jumpTo('#home') },
  { id: 'now', label: 'Jump to Currently Working On', hint: 'CIM Tools Pvt. Ltd.', icon: 'bx-pulse', run: () => jumpTo('#now') },
  { id: 'exp', label: 'Jump to Work Experience', hint: 'CIM Tools & Goat Gaming', icon: 'bx-briefcase', run: () => jumpTo('#experience') },
  { id: 'proj', label: 'Jump to Featured Projects', hint: '4 Projects', icon: 'bx-code-alt', run: () => jumpTo('#projects') },
  { id: 'lab', label: 'Jump to Gamer\'s 3D Sandbox', hint: 'Drive Car / 3D Models', icon: 'bx-joystick', run: () => jumpTo('#playground') },
  { id: 'about', label: 'Jump to About & Skills', hint: 'Profile & Capabilities', icon: 'bx-user', run: () => jumpTo('#about') },
  { id: 'contact', label: 'Jump to Contact Form', hint: 'EmailJS', icon: 'bx-envelope', run: () => jumpTo('#contact') },
  { id: 'resume', label: 'Open Resume Preview', hint: 'View / Download PDF', icon: 'bx-file', run: () => document.getElementById('resumeModal')?.classList.remove('hidden') },
  { id: 'theme', label: 'Toggle Dark / Warm Cream Theme', hint: 'Appearance', icon: 'bx-palette', run: () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    showToast(state.theme === 'dark' ? 'Obsidian Dark theme active' : 'Warm Cream theme active');
  }}
];

function jumpTo(hash) {
  const el = document.querySelector(hash);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function renderCommands(q = '') {
  const list = document.getElementById('cmdList');
  if (!list) return;
  const query = q.trim().toLowerCase();
  const filtered = query ? COMMANDS.filter(c => c.label.toLowerCase().includes(query) || c.hint.toLowerCase().includes(query)) : COMMANDS;
  if (!filtered.length) {
    list.innerHTML = '<div style="padding:1.6rem;text-align:center;color:var(--text-soft);">No matching commands</div>';
    return;
  }
  if (state.cmdIndex >= filtered.length) state.cmdIndex = 0;
  list.innerHTML = filtered.map((c, idx) => `
    <button type="button" class="cmd-item ${idx === state.cmdIndex ? 'selected' : ''}" data-cmd-id="${c.id}">
      <span class="cmd-item-left"><i class="bx ${c.icon}"></i><span>${c.label}</span></span>
      <span class="cmd-item-hint">${c.hint}</span>
    </button>
  `).join('');
}

// ==========================================================
// EMAILJS CONTACT FORM (Your real keys preserved)
// ==========================================================
function initEmailJS() {
  if (window.emailjs) {
    window.emailjs.init('e0TmXEjJsNP5SqL-x');
  }
  const form = document.getElementById('contact-form');
  const btn = document.getElementById('sendBtn');
  if (!form || !btn) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!window.emailjs) {
      showToast('EmailJS failed to load. Please try again later.', true);
      return;
    }

    btn.innerHTML = '<span>Sending...</span><i class="bx bx-loader-alt bx-spin"></i>';
    btn.disabled = true;

    window.emailjs.sendForm('service_gbyol5m', 'template_q3kbx5x', form)
      .then(() => {
        showToast("Message sent! I'll get back to you soon.");
        form.reset();
      })
      .catch(err => {
        console.error('EmailJS Error:', err);
        showToast('Failed to send message. Please try again.', true);
      })
      .finally(() => {
        btn.innerHTML = '<span>Send Message</span><i class="bx bx-send"></i>';
        btn.disabled = false;
      });
  });
}

// ==========================================================
// OPTIMIZED THREE.JS 3D GAMING SANDBOX
// Street Heist (Walk + Jack Car + Nitro) / Sim Showroom / Emotes
// ==========================================================
function initGamingLab3D() {
  const container = document.getElementById('labViewport');
  const fallback = document.getElementById('labFallback');
  if (!container) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch (_) {
    if (fallback) fallback.classList.remove('hidden');
    return;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x090a12);
  scene.fog = new THREE.FogExp2(0x090a12, 0.022);

  const camera = new THREE.PerspectiveCamera(52, 16 / 9, 0.1, 140);
  camera.position.set(0, 7.5, 13.5);

  let highQuality = true;
  function updateSize() {
    const w = Math.max(280, container.clientWidth);
    const h = Math.max(280, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, highQuality ? 1.75 : 1));
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.insertBefore(renderer.domElement, container.firstChild);

  // Lights
  scene.add(new THREE.HemisphereLight(0x8fa8ff, 0x1a1310, 0.9));
  const dir = new THREE.DirectionalLight(0xffb88c, 1);
  dir.position.set(12, 22, 14);
  scene.add(dir);
  const rim = new THREE.PointLight(0xff6a2b, 1.5, 32);
  rim.position.set(-8, 6, -8);
  scene.add(rim);

  // City Block Ground & Roads
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(76, 76),
    new THREE.MeshStandardMaterial({ color: 0x10121c, roughness: 0.9 })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const grid = new THREE.GridHelper(64, 32, 0xff6a2b, 0x22263a);
  grid.position.y = 0.02;
  scene.add(grid);

  const roadMat = new THREE.MeshStandardMaterial({ color: 0x171a26, roughness: 0.85 });
  const roadH = new THREE.Mesh(new THREE.PlaneGeometry(46, 8.5), roadMat);
  roadH.rotation.x = -Math.PI / 2;
  roadH.position.y = 0.03;
  scene.add(roadH);

  const roadV = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 46), roadMat);
  roadV.rotation.x = -Math.PI / 2;
  roadV.position.y = 0.035;
  scene.add(roadV);

  const dashMat = new THREE.MeshBasicMaterial({ color: 0xff8a4c });
  const dashGeo = new THREE.PlaneGeometry(2.1, 0.22);
  for (let i = -20; i <= 20; i += 4.5) {
    if (Math.abs(i) < 4) continue;
    const d1 = new THREE.Mesh(dashGeo, dashMat);
    d1.rotation.x = -Math.PI / 2;
    d1.position.set(i, 0.05, 0);
    scene.add(d1);

    const d2 = new THREE.Mesh(dashGeo, dashMat);
    d2.rotation.x = -Math.PI / 2;
    d2.rotation.z = Math.PI / 2;
    d2.position.set(0, 0.05, i);
    scene.add(d2);
  }

  // Low-Poly Neon Skyline
  const bldgMat = new THREE.MeshStandardMaterial({ color: 0x161926, roughness: 0.7, metalness: 0.25 });
  const winColors = [0xff6a2b, 0x06b6d4, 0x10b981, 0xf43f5e];
  [
    [-14, -14, 6, 12, 6], [-21, -9, 5, 16, 5], [14, -14, 7, 14, 6], [21, -8, 5, 11, 5],
    [-14, 14, 6, 13, 6], [14, 14, 6, 15, 6], [-21, 9, 5, 9, 5], [21, 9, 5, 12, 5]
  ].forEach(([bx, bz, bw, bh, bd], idx) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), bldgMat);
    b.position.set(bx, bh / 2, bz);
    scene.add(b);
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(bw + 0.14, 0.25, bd + 0.14),
      new THREE.MeshBasicMaterial({ color: winColors[idx % winColors.length] })
    );
    strip.position.set(bx, bh - 0.6, bz);
    scene.add(strip);
  });

  // Turntable Ring
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(3.2, 3.65, 48),
    new THREE.MeshBasicMaterial({ color: 0xff6a2b, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.07;
  ring.visible = false;
  scene.add(ring);

  // Stylized Cyber Sports Car
  const car = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1f2433, roughness: 0.25, metalness: 0.78 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xff6a2b, roughness: 0.3, metalness: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.1, metalness: 0.9 });

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.58, 4.3), bodyMat);
  chassis.position.y = 0.62;
  car.add(chassis);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.14, 4.34), accentMat);
  stripe.position.y = 0.56;
  car.add(stripe);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.52, 2.05), glassMat);
  cabin.position.set(0, 1.12, -0.15);
  car.add(cabin);

  const spoiler = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.1, 0.42), accentMat);
  spoiler.position.set(0, 1.12, -1.95);
  car.add(spoiler);

  const headMat = new THREE.MeshBasicMaterial({ color: 0xfff3d6 });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2a44 });
  [-0.68, 0.68].forEach(x => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.08), headMat);
    hl.position.set(x, 0.68, 2.16);
    car.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.08), tailMat);
    tl.position.set(x, 0.72, -2.16);
    car.add(tl);
  });

  const underglowMat = new THREE.MeshBasicMaterial({ color: 0xff6a2b, transparent: true, opacity: 0.42, side: THREE.DoubleSide });
  const underglow = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 4.6), underglowMat);
  underglow.rotation.x = -Math.PI / 2;
  underglow.position.y = 0.09;
  car.add(underglow);

  const underLight = new THREE.PointLight(0xff6a2b, 1.8, 9);
  underLight.position.set(0, 0.4, 0);
  car.add(underLight);

  const flameMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.9 });
  const flameL = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.15, 8), flameMat);
  flameL.rotation.x = -Math.PI / 2;
  flameL.position.set(-0.52, 0.45, -2.7);
  flameL.visible = false;
  car.add(flameL);

  const flameR = flameL.clone();
  flameR.position.x = 0.52;
  car.add(flameR);

  const wheels = [];
  const wheelGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.28, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111116, roughness: 0.85 });
  const rimMat = new THREE.MeshBasicMaterial({ color: 0xff6a2b });
  [[-1.08, 0.38, 1.32], [1.08, 0.38, 1.32], [-1.08, 0.38, -1.32], [1.08, 0.38, -1.32]].forEach(([wx, wy, wz]) => {
    const wg = new THREE.Group();
    wg.position.set(wx, wy, wz);
    wg.add(new THREE.Mesh(wheelGeo, wheelMat));
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.3, 10), rimMat);
    hub.rotation.z = Math.PI / 2;
    wg.add(hub);
    car.add(wg);
    wheels.push(wg);
  });

  car.position.set(3.2, 0, -1.5);
  car.rotation.y = -0.35;
  scene.add(car);

  // Stylized Cyber-Gamer Character
  const character = new THREE.Group();
  const hoodieMat = new THREE.MeshStandardMaterial({ color: 0xff6a2b, roughness: 0.55 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1d2230, roughness: 0.7 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6b89c, roughness: 0.6 });
  const visorMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.92, 0.42), hoodieMat);
  torso.position.y = 1.25;
  character.add(torso);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.52, 0.52), skinMat);
  head.position.y = 2.02;
  character.add(head);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.16, 0.12), visorMat);
  visor.position.set(0, 2.04, 0.24);
  character.add(visor);

  const armGeo = new THREE.BoxGeometry(0.22, 0.78, 0.22);
  const leftArm = new THREE.Mesh(armGeo, hoodieMat);
  leftArm.position.set(-0.52, 1.28, 0);
  character.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, hoodieMat);
  rightArm.position.set(0.52, 1.28, 0);
  character.add(rightArm);

  const legGeo = new THREE.BoxGeometry(0.26, 0.82, 0.26);
  const leftLeg = new THREE.Mesh(legGeo, pantsMat);
  leftLeg.position.set(-0.2, 0.42, 0);
  character.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, pantsMat);
  rightLeg.position.set(0.2, 0.42, 0);
  character.add(rightLeg);

  const controller = new THREE.Group();
  const padBody = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.34), new THREE.MeshStandardMaterial({ color: 0xf4f4f5, roughness: 0.3 }));
  const padGlow = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.14), visorMat);
  padGlow.position.set(0, 0.08, -0.05);
  controller.add(padBody, padGlow);
  controller.position.set(0, 1.15, 0.58);
  controller.visible = false;
  character.add(controller);

  character.position.set(-3.2, 0, 2.2);
  scene.add(character);

  const lab = {
    mode: 'heist',
    inCar: false,
    paused: false,
    inView: true,
    carSpeed: 0,
    nitroTimer: 0,
    emote: 'gaming',
    emoteTime: 0,
    orbitYaw: 0.55,
    orbitPitch: 0.32,
    dragging: false,
    lastX: 0,
    lastY: 0,
    keys: { up: false, down: false, left: false, right: false, nitro: false }
  };

  const stateTextEl = document.getElementById('labStateText');
  const speedEl = document.getElementById('labSpeed');
  const fpsEl = document.getElementById('labFps');
  const hintEl = document.getElementById('labHintText');
  const jackLabel = document.getElementById('labJackLabel');
  const heistControls = document.getElementById('labHeistControls');
  const showroomControls = document.getElementById('labShowroomControls');
  const gamerControls = document.getElementById('labGamerControls');

  function updateHud() {
    if (lab.mode === 'heist') {
      stateTextEl.textContent = lab.inCar ? 'DRIVING SUPERCAR' : 'ON FOOT';
      jackLabel.textContent = lab.inCar ? 'Exit Car (F)' : 'Jack Car (F)';
      hintEl.textContent = lab.inCar
        ? 'Driving! WASD / Arrows to steer · Space / Nitro for boost · Press F to exit'
        : 'WASD / Arrows or D-Pad to walk · Near car? Press F or click Jack Car!';
    } else if (lab.mode === 'showroom') {
      stateTextEl.textContent = 'SIM SHOWROOM 360°';
      hintEl.textContent = 'Drag to orbit 360° · Pick neon underglow · Click Rev Engine for Nitro';
    } else {
      stateTextEl.textContent = 'GAMER AVATAR LAB';
      hintEl.textContent = 'Drag to orbit 360° · Trigger live 3D character emotes below';
    }
  }

  function toggleCar() {
    if (lab.mode !== 'heist') return;
    if (!lab.inCar) {
      if (character.position.distanceTo(car.position) > 4.6) {
        character.position.set(car.position.x - 1.9, 0, car.position.z);
      }
      lab.inCar = true;
      character.visible = false;
      showToast('Car jacked! Hold Space for Nitro boost!');
    } else {
      lab.inCar = false;
      lab.carSpeed = 0;
      character.position.set(car.position.x - 2.2, 0, car.position.z);
      character.visible = true;
      showToast('Exited car — back on foot');
    }
    updateHud();
  }

  function setLabMode(mode) {
    lab.mode = mode;
    document.querySelectorAll('#labModeTabs .filter-pill').forEach(b => b.classList.toggle('active', b.dataset.labMode === mode));
    heistControls.classList.toggle('hidden', mode !== 'heist');
    showroomControls.classList.toggle('hidden', mode !== 'showroom');
    gamerControls.classList.toggle('hidden', mode !== 'gamer');
    ring.visible = mode === 'showroom';
    controller.visible = mode === 'gamer';

    if (mode === 'showroom') {
      lab.inCar = false;
      lab.carSpeed = 0;
      car.position.set(0, 0, 0);
      car.visible = true;
      character.visible = false;
    } else if (mode === 'gamer') {
      lab.inCar = false;
      lab.carSpeed = 0;
      car.visible = false;
      character.visible = true;
      character.position.set(0, 0, 0);
      character.rotation.set(0, 0, 0);
    } else {
      car.visible = true;
      car.position.set(3.2, 0, -1.5);
      car.rotation.set(0, -0.35, 0);
      character.visible = !lab.inCar;
      if (!lab.inCar) character.position.set(-3.2, 0, 2.2);
    }
    updateHud();
  }

  // Orbit drag
  container.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    lab.dragging = true;
    lab.lastX = e.clientX;
    lab.lastY = e.clientY;
  });
  window.addEventListener('pointermove', e => {
    if (!lab.dragging) return;
    lab.orbitYaw -= (e.clientX - lab.lastX) * 0.008;
    lab.orbitPitch = Math.max(0.12, Math.min(0.88, lab.orbitPitch + (e.clientY - lab.lastY) * 0.006));
    lab.lastX = e.clientX;
    lab.lastY = e.clientY;
  });
  window.addEventListener('pointerup', () => { lab.dragging = false; });

  // Keyboard with arrow-key scroll lock when 3D Lab is visible & active
  window.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    const k = e.key.toLowerCase();
    const isNavKey = ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k);
    if (isNavKey && lab.inView && !lab.paused && lab.mode === 'heist') {
      e.preventDefault();
    }
    if (k === 'w' || k === 'arrowup') lab.keys.up = true;
    if (k === 's' || k === 'arrowdown') lab.keys.down = true;
    if (k === 'a' || k === 'arrowleft') lab.keys.left = true;
    if (k === 'd' || k === 'arrowright') lab.keys.right = true;
    if (k === ' ') lab.keys.nitro = true;
    if (k === 'f' && lab.inView && lab.mode === 'heist') toggleCar();
  });

  window.addEventListener('keyup', e => {
    const k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') lab.keys.up = false;
    if (k === 's' || k === 'arrowdown') lab.keys.down = false;
    if (k === 'a' || k === 'arrowleft') lab.keys.left = false;
    if (k === 'd' || k === 'arrowright') lab.keys.right = false;
    if (k === ' ') lab.keys.nitro = false;
  });

  // D-Pad & UI Buttons
  document.querySelectorAll('[data-pad]').forEach(btn => {
    const dirKey = btn.dataset.pad;
    btn.addEventListener('pointerdown', e => { e.preventDefault(); lab.keys[dirKey] = true; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => btn.addEventListener(ev, () => { lab.keys[dirKey] = false; }));
  });

  document.getElementById('labModeTabs').addEventListener('click', e => {
    const btn = e.target.closest('[data-lab-mode]');
    if (btn) setLabMode(btn.dataset.labMode);
  });

  document.getElementById('labJackBtn').addEventListener('click', toggleCar);

  const nitroBtn = document.getElementById('labNitroBtn');
  nitroBtn.addEventListener('pointerdown', () => { lab.keys.nitro = true; lab.nitroTimer = 1.1; });
  ['pointerup', 'pointerleave'].forEach(ev => nitroBtn.addEventListener(ev, () => { lab.keys.nitro = false; }));

  document.getElementById('labRevBtn').addEventListener('click', () => {
    lab.nitroTimer = 1.6;
    showToast('Nitro boost engaged!');
  });

  document.querySelectorAll('[data-glow]').forEach(btn => {
    btn.addEventListener('click', () => {
      const hex = btn.dataset.glow;
      underglowMat.color.set(hex);
      underLight.color.set(hex);
      ring.material.color.set(hex);
      rimMat.color.set(hex);
      document.querySelectorAll('[data-glow]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.querySelectorAll('[data-emote]').forEach(btn => {
    btn.addEventListener('click', () => {
      lab.emote = btn.dataset.emote;
      lab.emoteTime = 0;
      document.querySelectorAll('[data-emote]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.getElementById('labQualityBtn').addEventListener('click', e => {
    highQuality = !highQuality;
    e.currentTarget.textContent = highQuality ? 'Quality: High' : 'Quality: Eco';
    updateSize();
  });

  document.getElementById('labPauseBtn').addEventListener('click', e => {
    lab.paused = !lab.paused;
    e.currentTarget.textContent = lab.paused ? 'Resume 3D' : 'Pause 3D';
  });

  document.getElementById('labResetBtn').addEventListener('click', () => {
    lab.inCar = false;
    lab.carSpeed = 0;
    lab.orbitYaw = 0.55;
    lab.orbitPitch = 0.32;
    setLabMode(lab.mode);
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      lab.inView = entries[0] ? entries[0].isIntersecting : true;
    }, { threshold: 0.05 });
    io.observe(container);
  }

  window.addEventListener('resize', updateSize);
  updateSize();
  updateHud();

  let lastTime = performance.now();
  let fpsFrames = 0;
  let fpsAccum = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    if (lab.paused || !lab.inView) {
      lastTime = now;
      return;
    }

    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    fpsFrames++;
    fpsAccum += dt;
    if (fpsAccum >= 0.5) {
      if (fpsEl) fpsEl.textContent = String(Math.round(fpsFrames / fpsAccum));
      fpsFrames = 0;
      fpsAccum = 0;
    }

    if (lab.nitroTimer > 0) lab.nitroTimer = Math.max(0, lab.nitroTimer - dt);
    const boosting = lab.keys.nitro || lab.nitroTimer > 0;

    if (lab.mode === 'heist') {
      if (lab.inCar) {
        const accel = boosting ? 28 : 16;
        const maxSpd = boosting ? 24 : 14;
        if (lab.keys.up) lab.carSpeed = Math.min(maxSpd, lab.carSpeed + accel * dt);
        else if (lab.keys.down) lab.carSpeed = Math.max(-8, lab.carSpeed - 15 * dt);
        else lab.carSpeed *= Math.pow(0.18, dt);

        if (Math.abs(lab.carSpeed) > 0.25) {
          const s = lab.carSpeed >= 0 ? 1 : -1;
          if (lab.keys.left) car.rotation.y += 2.35 * dt * s;
          if (lab.keys.right) car.rotation.y -= 2.35 * dt * s;
        }

        car.position.x = Math.max(-19, Math.min(19, car.position.x + Math.sin(car.rotation.y) * lab.carSpeed * dt));
        car.position.z = Math.max(-19, Math.min(19, car.position.z + Math.cos(car.rotation.y) * lab.carSpeed * dt));
        wheels.forEach(w => { w.rotation.x += lab.carSpeed * dt * 2.2; });
        flameL.visible = flameR.visible = boosting && lab.carSpeed > 2;
        if (flameL.visible) {
          const sc = 0.85 + Math.random() * 0.55;
          flameL.scale.set(1, sc, 1);
          flameR.scale.set(1, sc, 1);
        }
        if (speedEl) speedEl.textContent = String(Math.round(Math.abs(lab.carSpeed) * 9.5));

        const tx = car.position.x - Math.sin(car.rotation.y) * 9.5;
        const tz = car.position.z - Math.cos(car.rotation.y) * 9.5;
        camera.position.x += (tx - camera.position.x) * 0.08;
        camera.position.y += (5.2 - camera.position.y) * 0.08;
        camera.position.z += (tz - camera.position.z) * 0.08;
        camera.lookAt(car.position.x, 1, car.position.z);
      } else {
        flameL.visible = flameR.visible = false;
        let mx = 0, mz = 0;
        if (lab.keys.up) mz -= 1;
        if (lab.keys.down) mz += 1;
        if (lab.keys.left) mx -= 1;
        if (lab.keys.right) mx += 1;
        const moving = mx !== 0 || mz !== 0;
        if (moving) {
          const len = Math.hypot(mx, mz);
          mx /= len; mz /= len;
          character.position.x = Math.max(-19, Math.min(19, character.position.x + mx * 6.2 * dt));
          character.position.z = Math.max(-19, Math.min(19, character.position.z + mz * 6.2 * dt));
          character.rotation.y = Math.atan2(mx, mz);
        }
        const swing = moving ? Math.sin(now * 0.011) * 0.65 : 0;
        leftLeg.rotation.x = swing;
        rightLeg.rotation.x = -swing;
        leftArm.rotation.x = -swing * 0.8;
        rightArm.rotation.x = swing * 0.8;
        if (speedEl) speedEl.textContent = moving ? '14' : '0';

        const tx = character.position.x + Math.sin(lab.orbitYaw) * 11.5;
        const tz = character.position.z + Math.cos(lab.orbitYaw) * 11.5;
        camera.position.x += (tx - camera.position.x) * 0.09;
        camera.position.y += (3.5 + lab.orbitPitch * 8 - camera.position.y) * 0.09;
        camera.position.z += (tz - camera.position.z) * 0.09;
        camera.lookAt(character.position.x, 1.4, character.position.z);
      }
    } else if (lab.mode === 'showroom') {
      if (!lab.dragging) lab.orbitYaw += dt * 0.35;
      camera.position.set(Math.sin(lab.orbitYaw) * 7.4, 2 + lab.orbitPitch * 5.2, Math.cos(lab.orbitYaw) * 7.4);
      camera.lookAt(0, 0.85, 0);
      flameL.visible = flameR.visible = boosting;
      if (boosting) {
        wheels.forEach(w => { w.rotation.x += dt * 18; });
        if (speedEl) speedEl.textContent = '240';
      } else if (speedEl) {
        speedEl.textContent = '0';
      }
    } else {
      lab.emoteTime += dt;
      if (!lab.dragging) lab.orbitYaw += dt * 0.25;
      camera.position.set(Math.sin(lab.orbitYaw) * 5.4, 1.6 + lab.orbitPitch * 3, Math.cos(lab.orbitYaw) * 5.4);
      camera.lookAt(0, 1.35, 0);

      character.position.y = 0;
      character.rotation.y = 0;
      leftArm.rotation.set(0, 0, 0);
      rightArm.rotation.set(0, 0, 0);
      leftLeg.rotation.set(0, 0, 0);
      rightLeg.rotation.set(0, 0, 0);

      const eT = lab.emoteTime;
      if (lab.emote === 'wave') {
        rightArm.rotation.z = -2.4 + Math.sin(eT * 9) * 0.45;
        head.rotation.z = Math.sin(eT * 4) * 0.1;
      } else if (lab.emote === 'jump') {
        character.position.y = Math.abs(Math.sin(eT * 5)) * 1.1;
        leftArm.rotation.z = 2.6;
        rightArm.rotation.z = -2.6;
      } else if (lab.emote === 'spin') {
        character.rotation.y = eT * 4.5;
        leftArm.rotation.z = 1.2;
        rightArm.rotation.z = -1.2;
      } else {
        leftArm.rotation.x = -0.95 + Math.sin(eT * 10) * 0.08;
        rightArm.rotation.x = -0.95 - Math.sin(eT * 10) * 0.08;
        controller.position.y = 1.15 + Math.sin(eT * 6) * 0.04;
      }
      if (speedEl) speedEl.textContent = '0';
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

// ==========================================================
// EVENTS, SCROLL PROGRESS & BOOTSTRAP
// ==========================================================
function initUIEvents() {
  // Header scroll & progress bar & active nav
  const header = document.getElementById('header');
  const progress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.navbar a');
  const sections = ['home', 'now', 'experience', 'projects', 'playground', 'about', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 40);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && maxScroll > 0) {
      progress.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100)}%`;
    }
    let activeId = 'home';
    const pos = window.scrollY + 180;
    for (const sec of sections) {
      if (sec.offsetTop <= pos) activeId = sec.id;
    }
    navLinks.forEach(a => a.classList.toggle('active', a.dataset.section === activeId));
  }, { passive: true });

  // Mobile menu
  const menuIcon = document.getElementById('menuIcon');
  const navbar = document.getElementById('navbar');
  menuIcon?.addEventListener('click', () => navbar?.classList.toggle('active'));
  navLinks.forEach(a => a.addEventListener('click', () => navbar?.classList.remove('active')));

  // Theme switch
  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    showToast(state.theme === 'dark' ? 'Obsidian Dark theme active' : 'Warm Cream theme active');
  });

  // Experience filters & expand toggle
  document.getElementById('expFilters')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-exp-filter]');
    if (!btn) return;
    state.expFilter = btn.dataset.expFilter;
    document.querySelectorAll('#expFilters .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
    renderExperience();
  });

  document.getElementById('experienceList')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-toggle-exp]');
    if (!btn) return;
    const id = btn.dataset.toggleExp;
    state.expandedExp[id] = !state.expandedExp[id];
    renderExperience();
  });

  // Project filters & modal
  document.getElementById('projectFilters')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-project-filter]');
    if (!btn) return;
    state.projectFilter = btn.dataset.projectFilter;
    document.querySelectorAll('#projectFilters .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
    renderProjects();
  });

  document.getElementById('projectsGrid')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-open-project]');
    if (btn) openProjectModal(btn.dataset.openProject);
  });

  // Skill filters
  document.getElementById('skillFilters')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-skill-cat]');
    if (!btn) return;
    state.skillFilter = btn.dataset.skillCat;
    document.querySelectorAll('#skillFilters .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
    renderSkills();
  });

  // Resume modal triggers
  ['openResumeBtn', 'aboutResumeBtn'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => {
      document.getElementById('resumeModal')?.classList.remove('hidden');
    });
  });

  // Close modal buttons & backdrop click
  ['pmClose', 'pmCloseBottom', 'rmClose'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', closeModals);
  });
  ['projectModal', 'resumeModal', 'cmdModal'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', e => {
      if (e.target.id === id) closeModals();
    });
  });

  // Command palette
  const cmdModal = document.getElementById('cmdModal');
  const cmdInput = document.getElementById('cmdInput');
  function openCmd() {
    state.cmdIndex = 0;
    if (cmdInput) cmdInput.value = '';
    renderCommands('');
    cmdModal?.classList.remove('hidden');
    setTimeout(() => cmdInput?.focus(), 30);
  }

  document.getElementById('cmdOpenBtn')?.addEventListener('click', openCmd);
  cmdInput?.addEventListener('input', () => {
    state.cmdIndex = 0;
    renderCommands(cmdInput.value);
  });
  document.getElementById('cmdList')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-cmd-id]');
    if (!btn) return;
    const cmd = COMMANDS.find(c => c.id === btn.dataset.cmdId);
    if (cmd) { closeModals(); cmd.run(); }
  });

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal?.classList.contains('hidden')) openCmd();
      else closeModals();
      return;
    }
    if (e.key === 'Escape') { closeModals(); return; }
    if (!cmdModal?.classList.contains('hidden')) {
      const q = cmdInput?.value.trim().toLowerCase() || '';
      const filtered = q ? COMMANDS.filter(c => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)) : COMMANDS;
      if (!filtered.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        state.cmdIndex = (state.cmdIndex + 1) % filtered.length;
        renderCommands(cmdInput.value);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        state.cmdIndex = (state.cmdIndex - 1 + filtered.length) % filtered.length;
        renderCommands(cmdInput.value);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = filtered[state.cmdIndex];
        if (chosen) { closeModals(); chosen.run(); }
      }
    }
  });

  // Scroll Reveal
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }
}

window.addEventListener('DOMContentLoaded', () => {
  initAmbientEffects();
  renderExperience();
  renderProjects();
  renderSkills();
  initUIEvents();
  initEmailJS();
  initGamingLab3D();
  bindSpotlightCards();
});
