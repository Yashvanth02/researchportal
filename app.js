/* ════════════════════════════════════════════════
   RESEARCH HUB v2 — Application Logic
════════════════════════════════════════════════ */

// ══ THEME ════════════════════════════════════════
let isDark = true;
function toggleTheme() {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  localStorage.setItem('rh-theme', isDark ? 'dark' : 'light');
  initParticles(); // re-init with new colours
}
(function initTheme() {
  const saved = localStorage.getItem('rh-theme');
  if (saved === 'light') { isDark = false; document.documentElement.setAttribute('data-theme','light'); }
})();

// ══ PARTICLE BACKGROUND ═══════════════════════════
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  const resize = () => {
    w = canvas.width  = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const count = 60;
  const makeP = () => ({
    x: Math.random() * w, y: Math.random() * h,
    r: Math.random() * 1.8 + 0.4,
    vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
    o: Math.random() * 0.5 + 0.1,
    col: Math.random() < 0.5 ? '#4ade80' : '#818cf8',
  });
  particles = Array.from({length: count}, makeP);

  let raf;
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const colA = isDark ? '#4ade80' : '#16a34a';
    const colB = isDark ? '#818cf8' : '#4f46e5';
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = (p.col === '#4ade80' ? colA : colB);
      ctx.globalAlpha = p.o;
      ctx.fill();
    });
    // Draw connections
    ctx.globalAlpha = 1;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i+1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx*dx + dy*dy);
        if (d < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDark ? `rgba(129,140,248,${0.08*(1-d/100)})` : `rgba(79,70,229,${0.06*(1-d/100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(draw);
  };
  cancelAnimationFrame(raf);
  draw();
}
document.addEventListener('DOMContentLoaded', initParticles);

// ══ SVG COVER GENERATORS ══════════════════════════
const COVERS = [
  // 0 — Green circuit / AI
  (w=600,h=180) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="cv0a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f2417"/><stop offset="100%" stop-color="#071a0e"/></linearGradient>
      <radialGradient id="cv0b" cx="70%" cy="50%"><stop offset="0%" stop-color="#4ade8030"/><stop offset="100%" stop-color="transparent"/></radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#cv0a)"/>
    <rect width="${w}" height="${h}" fill="url(#cv0b)"/>
    ${circuitLines(w,h,'#4ade8025')}
    <circle cx="${w*0.75}" cy="${h/2}" r="55" stroke="#4ade8035" stroke-width="1" fill="none"/>
    <circle cx="${w*0.75}" cy="${h/2}" r="35" stroke="#4ade8025" stroke-width="1" fill="none"/>
    <circle cx="${w*0.75}" cy="${h/2}" r="16" fill="#4ade8020"/>
    <text x="${w*0.75}" y="${h/2+7}" text-anchor="middle" font-size="16" fill="#4ade80" font-family="Syne" font-weight="800">AI</text>
    ${dots(w,h,'#4ade8040')}
  </svg>`,

  // 1 — Blue deep / space
  (w=600,h=180) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="cv1a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0a0e2a"/><stop offset="100%" stop-color="#060918"/></linearGradient>
      <radialGradient id="cv1b" cx="30%" cy="50%"><stop offset="0%" stop-color="#818cf830"/><stop offset="100%" stop-color="transparent"/></radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#cv1a)"/>
    <rect width="${w}" height="${h}" fill="url(#cv1b)"/>
    ${stars(w,h)}
    <polygon points="${w*0.25},${h*0.2} ${w*0.35},${h*0.5} ${w*0.25},${h*0.8} ${w*0.15},${h*0.5}" stroke="#818cf840" stroke-width="1" fill="#818cf810"/>
    ${dots(w,h,'#818cf840')}
  </svg>`,

  // 2 — Pink biotech / DNA
  (w=600,h=180) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="cv2a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e0815"/><stop offset="100%" stop-color="#12050e"/></linearGradient>
      <radialGradient id="cv2b" cx="60%" cy="50%"><stop offset="0%" stop-color="#f472b630"/><stop offset="100%" stop-color="transparent"/></radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#cv2a)"/>
    <rect width="${w}" height="${h}" fill="url(#cv2b)"/>
    ${dnaHelix(w,h,'#f472b6')}
    ${dots(w,h,'#f472b640')}
  </svg>`,

  // 3 — Amber energy / engineering
  (w=600,h=180) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="cv3a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1a1000"/><stop offset="100%" stop-color="#0f0900"/></linearGradient>
      <radialGradient id="cv3b" cx="50%" cy="50%"><stop offset="0%" stop-color="#fbbf2430"/><stop offset="100%" stop-color="transparent"/></radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#cv3a)"/>
    <rect width="${w}" height="${h}" fill="url(#cv3b)"/>
    ${gearShape(w,h,'#fbbf2430')}
    ${dots(w,h,'#fbbf2440')}
  </svg>`,

  // 4 — Cyan data / climate
  (w=600,h=180) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="cv4a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#001a1f"/><stop offset="100%" stop-color="#000f13"/></linearGradient>
      <radialGradient id="cv4b" cx="40%" cy="50%"><stop offset="0%" stop-color="#22d3ee30"/><stop offset="100%" stop-color="transparent"/></radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#cv4a)"/>
    <rect width="${w}" height="${h}" fill="url(#cv4b)"/>
    ${waveLines(w,h,'#22d3ee25')}
    ${dots(w,h,'#22d3ee40')}
  </svg>`,
];

function circuitLines(w,h,col) {
  let s='';
  for(let i=0;i<8;i++) {
    const x=Math.random()*w, y=Math.random()*h;
    s+=`<circle cx="${x}" cy="${y}" r="3" fill="${col}"/>`;
    s+=`<line x1="${x}" y1="${y}" x2="${x+40+Math.random()*60}" y2="${y}" stroke="${col}" stroke-width="1"/>`;
    s+=`<line x1="${x+40+Math.random()*60}" y1="${y}" x2="${x+40+Math.random()*60}" y2="${y+20+Math.random()*40}" stroke="${col}" stroke-width="1"/>`;
  }
  return s;
}
function dots(w,h,col) {
  let s='';
  for(let i=0;i<20;i++) s+=`<circle cx="${Math.random()*w}" cy="${Math.random()*h}" r="${Math.random()*2+0.5}" fill="${col}" opacity="${Math.random()*0.6+0.2}"/>`;
  return s;
}
function stars(w,h) {
  let s='';
  for(let i=0;i<30;i++) s+=`<circle cx="${Math.random()*w}" cy="${Math.random()*h}" r="${Math.random()*1.5+0.3}" fill="white" opacity="${Math.random()*0.5+0.1}"/>`;
  return s;
}
function dnaHelix(w,h,col) {
  let s='';
  const cx=w*0.72;
  for(let i=0;i<12;i++) {
    const y=h*0.1+i*(h*0.8/11);
    const x1=cx+Math.sin(i*0.9)*28, x2=cx-Math.sin(i*0.9)*28;
    s+=`<circle cx="${x1}" cy="${y}" r="4" fill="${col}30"/>`;
    s+=`<circle cx="${x2}" cy="${y}" r="4" fill="${col}30"/>`;
    s+=`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${col}30" stroke-width="1.5"/>`;
  }
  // Backbone curves
  s+=`<path d="M${cx+28},${h*0.1} ` + Array.from({length:12},(_,i)=>`${cx+Math.sin(i*0.9)*28},${h*0.1+i*(h*0.8/11)}`).join(' ') + `" stroke="${col}50" stroke-width="1.5" fill="none"/>`;
  s+=`<path d="M${cx-28},${h*0.1} ` + Array.from({length:12},(_,i)=>`${cx-Math.sin(i*0.9)*28},${h*0.1+i*(h*0.8/11)}`).join(' ') + `" stroke="${col}50" stroke-width="1.5" fill="none"/>`;
  return s;
}
function gearShape(w,h,col) {
  const cx=w*0.75, cy=h/2, r=40, teeth=8;
  let path=`M`;
  for(let i=0;i<teeth*2;i++) {
    const ang=(i/teeth)*Math.PI;
    const rad=i%2===0?r:r*0.7;
    path+=`${cx+Math.cos(ang)*rad},${cy+Math.sin(ang)*rad} `;
  }
  return `<path d="${path}Z" stroke="${col}" stroke-width="1.5" fill="${col}"/><circle cx="${cx}" cy="${cy}" r="14" stroke="${col}" stroke-width="1.5" fill="none"/>`;
}
function waveLines(w,h,col) {
  let s='';
  for(let i=0;i<4;i++) {
    const y=h*0.2+i*(h*0.2);
    const amp=15+i*5;
    let d=`M0,${y}`;
    for(let x=0;x<=w;x+=20) d+=` Q${x+10},${y-amp} ${x+20},${y}`;
    s+=`<path d="${d}" stroke="${col}" stroke-width="1.5" fill="none" opacity="${0.4+i*0.1}"/>`;
  }
  return s;
}

function coverSVG(themeIdx, forModal=false) {
  const w=forModal?780:600, h=forModal?180:160;
  try { return COVERS[themeIdx % COVERS.length](w, h); }
  catch(e) { return COVERS[0](w, h); }
}

// ══ DATA STORE ════════════════════════════════════
const DB = {
  users: [
    { id:1, name:'Alice Johnson', email:'alice@uni.edu', password:'alice123', dept:'Computer Science', year:'3rd Year', role:'user' },
    { id:2, name:'Bob Chen', email:'bob@uni.edu', password:'bob123', dept:'Mechanical Engineering', year:'4th Year', role:'user' },
    { id:3, name:'Sara Kim', email:'sara@uni.edu', password:'sara123', dept:'Biotechnology', year:'PhD', role:'user' },
    { id:4, name:'Priya Nair', email:'priya@uni.edu', password:'priya123', dept:'Climate Science', year:'2nd Year', role:'user' },
    { id:5, name:'Carlos Mendez', email:'carlos@uni.edu', password:'carlos123', dept:'Physics', year:'PhD', role:'user' },
    { id:6, name:'Yuna Park', email:'yuna@uni.edu', password:'yuna123', dept:'Neuroscience', year:'3rd Year', role:'user' },
  ],
  admins: [
    { id:'a1', name:'Admin', email:'admin@researchhub.edu', password:'admin123', role:'admin' }
  ],
  projects: [
    {
      id:'p1', userId:1, title:'AI-Powered Sign Language Translator',
      category:'Artificial Intelligence', status:'approved', theme:0,
      abstract:'A real-time sign language translation system using computer vision and deep learning to bridge communication barriers for the deaf community worldwide.',
      description:'This project implements a convolutional neural network trained on 50,000+ ASL gesture images to recognize and translate American Sign Language in real-time. The system uses MediaPipe for hand landmark detection, achieving 94% accuracy across 26 alphabets and 100+ common phrases. Deployed as a browser extension with WebRTC integration for seamless video call accessibility.',
      tech:'Python, TensorFlow, OpenCV, MediaPipe, React, WebRTC', link:'https://github.com', date:'2024-10-15', likes:142,
    },
    {
      id:'p2', userId:2, title:'Self-Healing Concrete with Bacterial Spores',
      category:'Materials Science', status:'approved', theme:3,
      abstract:'Incorporating Bacillus subtilis bacteria into concrete mixtures enables autonomous crack repair, significantly extending infrastructure lifespan and reducing maintenance costs.',
      description:'Concrete micro-cracks are seeded with dormant Bacillus subtilis spores encapsulated in silica gel beads. Upon water infiltration through cracks, spores activate, metabolize calcium lactate, and precipitate calcite—sealing cracks up to 0.8mm wide. Test specimens showed 90% strength recovery and demonstrated self-repair over 28 days in accelerated weathering tests. Estimated 35% reduction in bridge maintenance costs.',
      tech:'Material Testing, Microbiology, SEM Imaging, Structural Analysis, AutoCAD', link:'', date:'2024-11-02', likes:89,
    },
    {
      id:'p3', userId:3, title:'CRISPR-Based Malaria Rapid Diagnostic',
      category:'Biotechnology', status:'approved', theme:2,
      abstract:'A low-cost, field-deployable diagnostic tool using CRISPR-Cas12a technology to detect Plasmodium falciparum with 99% sensitivity in 30 minutes.',
      description:'Leveraging CRISPR-Cas12a\'s collateral cleavage activity, this paper-strip assay detects P. falciparum DNA at concentrations as low as 1 parasite/μL. The reaction works at room temperature in 30 minutes without specialized equipment. Clinical trials in 200 patients showed 99.1% sensitivity and 98.4% specificity, outperforming all current RDTs available on the market.',
      tech:'CRISPR-Cas12a, PCR, Lateral Flow Assay, Molecular Biology, LAMP', link:'https://doi.org', date:'2024-09-20', likes:211,
    },
    {
      id:'p4', userId:4, title:'Urban Heat Island Mitigation via ML',
      category:'Climate Tech', status:'approved', theme:4,
      abstract:'Machine learning model predicting urban heat island intensity to optimize cool roof and green space placement for maximum temperature reduction at minimal cost.',
      description:'Using satellite thermal imagery, weather station data, and urban morphology features, a gradient boosting model predicts neighborhood-level UHI intensity with RMSE of 0.8°C. The optimization engine recommends targeted cool roof installations and green space additions. Simulations for Chennai predicted a 2.3°C average reduction with 40% lower implementation cost versus uniform deployment strategies.',
      tech:'Python, XGBoost, Google Earth Engine, QGIS, Satellite Imagery, Pandas', link:'', date:'2025-01-10', likes:76,
    },
    {
      id:'p5', userId:5, title:'Quantum Entanglement Key Distribution',
      category:'Quantum Computing', status:'approved', theme:1,
      abstract:'Implementing BB84 quantum key distribution protocol with photonic entanglement to achieve theoretically unbreakable encryption over 80km fiber optic links.',
      description:'We constructed a QKD testbed using entangled photon pairs generated via spontaneous parametric down-conversion (SPDC). The system achieves a secure key rate of 12.3 kbps over 80km single-mode fiber with quantum bit error rate below 2%. Post-processing modules apply cascade error correction and privacy amplification. Demonstrated resistance to intercept-resend and photon-number-splitting attacks.',
      tech:'Quantum Optics, SPDC, Single-Photon Detectors, FPGA, Python', link:'https://github.com', date:'2024-12-05', likes:303,
    },
    {
      id:'p6', userId:6, title:'Neural Decoding of Motor Imagery EEG',
      category:'Neuroscience', status:'approved', theme:2,
      abstract:'A brain-computer interface that decodes imagined hand movements from EEG signals with 87% accuracy, enabling assistive control for ALS patients.',
      description:'Using a 64-channel EEG headset, we collected motor imagery signals from 20 healthy participants imagining left/right hand movements. A hybrid CNN-LSTM architecture achieves 87.4% 4-class decoding accuracy with 250ms latency. The pipeline includes adaptive artifact removal using ICA and real-time spatial filtering via CSP. Successfully demonstrated cursor control in three ALS patients over 8-week trials.',
      tech:'Python, MNE, PyTorch, ICA, EEG, Signal Processing', link:'', date:'2025-01-22', likes:167,
    },
    {
      id:'p7', userId:1, title:'Federated Learning for Medical Imaging',
      category:'Artificial Intelligence', status:'approved', theme:0,
      abstract:'Privacy-preserving federated learning framework enabling hospitals to collaboratively train diagnostic AI models without sharing sensitive patient data.',
      description:'Our federated learning architecture coordinates 12 hospital nodes, each training locally on chest X-ray data. Differential privacy with ε=0.5 is applied at each node. Using FedAvg with momentum, the global model achieves 94.2% pneumonia detection accuracy—matching a centralized baseline—while keeping all patient data local. Secure aggregation via homomorphic encryption prevents the server from inferring node data.',
      tech:'PySyft, PyTorch, TensorFlow Federated, Docker, Kubernetes', link:'https://github.com', date:'2025-02-01', likes:198,
    },
    {
      id:'p8', userId:2, title:'Hydrogen Fuel Cell Bicycle',
      category:'Clean Energy', status:'approved', theme:3,
      abstract:'A retrofitted bicycle powered by a compact PEM hydrogen fuel cell, achieving 120km range from a 2L hydrogen cartridge with zero emissions.',
      description:'We designed a proton exchange membrane (PEM) fuel cell stack delivering 350W peak power integrated into a standard bicycle frame. The system uses a custom DC-DC converter for motor control and regenerative braking. Safety features include hydrogen leak detection, pressure relief valves, and battery buffer for peak demand. Field tests yielded 118km range at 25km/h average speed with 2L hydrogen at 350bar.',
      tech:'PEM Fuel Cell, Power Electronics, Embedded C, SolidWorks, LabVIEW', link:'', date:'2025-01-08', likes:256,
    },
    {
      id:'p9', userId:4, title:'Ocean Microplastic Harvesting Drone',
      category:'Environmental Science', status:'approved', theme:4,
      abstract:'An autonomous surface drone using sonar and computer vision to locate and collect microplastic concentrations in coastal waters, processing up to 50L/hour.',
      description:'The drone uses a forward-looking sonar array to detect subsurface plastic accumulations and a hyperspectral camera to identify plastic types at the surface. A peristaltic pump draws water through a cascaded filter system (5μm, 1μm, 0.3μm). An onboard ML classifier identifies false positives (seaweed, sand). Field trials in Chennai harbor demonstrated 73% microplastic capture efficiency at 0.5m/s cruise speed.',
      tech:'ROS2, Computer Vision, Sonar, ESP32, Python, SolidWorks', link:'https://github.com', date:'2024-11-20', likes:184,
    },
    {
      id:'p10', userId:3, title:'Gut Microbiome & Depression Correlation',
      category:'Biotechnology', status:'approved', theme:2,
      abstract:'Longitudinal study identifying 14 bacterial genera whose relative abundance predicts depressive episodes with 81% accuracy, opening a gut-brain axis therapeutic target.',
      description:'We analyzed 16S rRNA sequencing data from 340 participants over 18 months, correlating gut microbiome composition with PHQ-9 depression scores. Random forest classification on genus-level OTU counts achieved 81.3% AUC. Bifidobacterium and Lactobacillus depletion alongside Alistipes enrichment showed strongest association. Mouse models with human microbiome transplants replicated behavioral outcomes, confirming causality.',
      tech:'16S rRNA Sequencing, R, QIIME2, Random Forest, Statistical Analysis', link:'', date:'2024-10-30', likes:229,
    },
    {
      id:'p11', userId:5, title:'Room-Temperature Superconductor Search',
      category:'Physics', status:'pending', theme:1,
      abstract:'Systematic DFT screening of 2,400 hydrogen-rich compounds under high pressure to identify candidate room-temperature superconductors above 300K.',
      description:'Using density functional theory (DFT) and BCS theory approximations, we screened 2,400 ternary hydride compounds for superconducting critical temperatures above 300K at <200GPa. The pipeline runs on a 256-GPU cluster. Top candidates include YLuH8 (predicted Tc: 287K at 180GPa) and CaBeH8 (predicted Tc: 312K at 165GPa). Synthesis attempts are ongoing using diamond anvil cell apparatus.',
      tech:'VASP, Quantum ESPRESSO, Python, DFT, HPC, Materials Project API', link:'https://doi.org', date:'2025-02-10', likes:0,
    },
    {
      id:'p12', userId:6, title:'VR Exposure Therapy for Acrophobia',
      category:'Psychology', status:'pending', theme:1,
      abstract:'A gradual VR exposure protocol for height phobia showing 68% symptom reduction after 6 sessions, validated in a randomized controlled trial with 80 participants.',
      description:'Participants were randomized to VR exposure (n=40) or waitlist control (n=40). VR environments progress from a 2nd-floor balcony to a skyscraper edge across 6 weekly 45-minute sessions. Galvanic skin response and heart rate were monitored throughout. SUDS scores decreased 68.2% in the VR group versus 8.1% in controls (p<0.001). Six-month follow-up maintained 71% of gains.',
      tech:'Unity3D, C#, Oculus SDK, Biofeedback Sensors, R, SPSS', link:'', date:'2025-02-15', likes:0,
    },
  ],
  queries: [
    { id:'q1', userId:1, subject:'Project review timeline', message:'How long does the review process typically take? I submitted my project 5 days ago and haven\'t heard back.', date:'2025-01-12', status:'open', reply:null },
    { id:'q2', userId:2, subject:'Collaborator access', message:'Can I add a co-author to my project submission? We worked together on the research throughout the semester.', date:'2025-01-13', status:'replied', reply:'Currently the platform supports single-author submissions, but multi-author support is coming in Q2 2025. Please mention co-authors in your project description for now.' },
    { id:'q3', userId:4, subject:'Dataset upload limit', message:'I\'d like to share the raw satellite data used in my project. Is there a file size limit for attachments?', date:'2025-01-28', status:'open', reply:null },
  ],
  nextUserId:7, nextProjectId:13, nextQueryId:4,
};

let currentUser = null;
let currentPortal = null;
let currentAdminProjectId = null;
let currentQueryId = null;

// ══ CATEGORY COLORS ══════════════════════════════
const CAT_COLORS = ['cat-0','cat-1','cat-2','cat-3','cat-4'];
const CAT_GRAD   = ['grad-0','grad-1','grad-2','grad-3','grad-4'];
const catMap = {};
let catIdx = 0;
function getCat(cat) {
  const k = cat.toLowerCase();
  if (!catMap[k]) { const i = catIdx++ % 5; catMap[k] = {col:CAT_COLORS[i], grad:CAT_GRAD[i], theme:i}; }
  return catMap[k];
}

// ══ AUTH ══════════════════════════════════════════
function showPortalAuth(type) {
  currentPortal = type;
  document.getElementById('portal-select').classList.add('hidden');
  const wrap = document.getElementById('auth-form-wrap');
  wrap.classList.remove('hidden');
  const label = document.getElementById('auth-portal-label');
  label.textContent = type === 'admin' ? '🛡️ Admin Portal' : '🎓 Student Portal';
  label.style.borderColor = type === 'admin' ? 'rgba(129,140,248,0.3)' : 'rgba(74,222,128,0.3)';
  label.style.color = type === 'admin' ? 'var(--accent2)' : 'var(--accent)';
  label.style.background = type === 'admin' ? 'var(--accent2Dim)' : 'var(--accentDim)';

  document.getElementById('register-tab').style.display = type === 'admin' ? 'none' : '';
  document.getElementById('login-email').value = '';
  document.getElementById('login-password').value = '';
  document.getElementById('login-error').classList.add('hidden');
}

function showPortalSelect() {
  document.getElementById('portal-select').classList.remove('hidden');
  document.getElementById('auth-form-wrap').classList.add('hidden');
}

function switchTab(tab) {
  ['login','register'].forEach(t => {
    document.getElementById(t+'-form').classList.toggle('hidden', t!==tab);
    document.getElementById(t+'-tab').classList.toggle('active', t===tab);
  });
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-password').value;
  const errEl = document.getElementById('login-error');
  if (currentPortal === 'admin') {
    const admin = DB.admins.find(a => a.email===email && a.password===pass);
    if (!admin) { showErr(errEl,'Invalid admin credentials. Try: admin@researchhub.edu / admin123'); return; }
    currentUser = admin; enterAdmin();
  } else {
    const user = DB.users.find(u => u.email===email && u.password===pass);
    if (!user) { showErr(errEl,'Invalid email or password. Try: alice@uni.edu / alice123'); return; }
    currentUser = user; enterUser();
  }
  errEl.classList.add('hidden');
}

function handleRegister(e) {
  e.preventDefault();
  const name  = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const dept  = document.getElementById('reg-dept').value.trim();
  const year  = document.getElementById('reg-year').value;
  const pass  = document.getElementById('reg-password').value;
  const errEl = document.getElementById('reg-error');
  if (DB.users.find(u=>u.email===email)) { showErr(errEl,'An account with this email already exists.'); return; }
  const newUser = { id:DB.nextUserId++, name, email, password:pass, dept, year, role:'user' };
  DB.users.push(newUser);
  currentUser = newUser;
  errEl.classList.add('hidden');
  showToast('Account created! Welcome to ResearchHub 🎉','success');
  enterUser();
}

function showErr(el, msg) { el.textContent = msg; el.classList.remove('hidden'); }

// ══ ENTER PORTALS ═════════════════════════════════
function enterUser() {
  switchScreen('user-screen');
  document.getElementById('user-avatar-sm').textContent = currentUser.name[0].toUpperCase();
  document.getElementById('user-info-sm').textContent = currentUser.name.split(' ')[0];
  showUserPage('home');
}

function enterAdmin() {
  switchScreen('admin-screen');
  updateAdminBadges();
  renderAdminProjects();
  showAdminPage('projects');
}

function switchScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function logout() {
  currentUser = null; currentPortal = null;
  switchScreen('auth-screen');
  showPortalSelect(); switchTab('login');
  document.getElementById('login-error').classList.add('hidden');
}

// ══ USER PAGES ════════════════════════════════════
function showUserPage(page, linkEl) {
  document.querySelectorAll('#user-main .page').forEach(p=>p.classList.remove('active'));
  document.getElementById('user-'+page)?.classList.add('active');
  document.querySelectorAll('#user-nav .nav-link').forEach(l=>l.classList.remove('active'));
  if(linkEl) linkEl.classList.add('active');
  else {
    const links = document.querySelectorAll('#user-nav .nav-link');
    const idx = ['home','explore','profile','contact'].indexOf(page);
    if(idx>=0 && links[idx]) links[idx].classList.add('active');
  }
  if(page==='home')    { animateStats(); renderHomeFeatures(); }
  if(page==='explore') renderExplore();
  if(page==='profile') updateProfilePage();
}

function showAdminPage(page, linkEl) {
  document.querySelectorAll('#admin-main .page').forEach(p=>p.classList.remove('active'));
  document.getElementById('admin-'+page)?.classList.add('active');
  document.querySelectorAll('#admin-nav .nav-link').forEach(l=>l.classList.remove('active'));
  if(linkEl) linkEl.classList.add('active');
  else {
    const links = document.querySelectorAll('#admin-nav .nav-link');
    const idx = ['projects','review','queries'].indexOf(page);
    if(idx>=0 && links[idx]) links[idx].classList.add('active');
  }
  if(page==='review')  renderReviewQueue();
  if(page==='queries') renderQueries();
  if(page==='projects') renderAdminProjects();
}

// ══ STATS ANIMATION ═══════════════════════════════
function animateStats() {
  const approved = DB.projects.filter(p=>p.status==='approved').length;
  const students  = DB.users.length;
  const depts     = [...new Set(DB.users.map(u=>u.dept))].length;
  const el = document.getElementById('hero-greeting');
  if(el) el.textContent = `Welcome back, ${currentUser.name.split(' ')[0]}! 👋`;
  countUp('stat-projects', approved);
  countUp('stat-students', students);
  countUp('stat-depts', depts);
}

function countUp(id, target) {
  const el = document.getElementById(id);
  if(!el) return;
  let val=0; const step=Math.max(1,target/40);
  const t = setInterval(()=>{ val=Math.min(val+step,target); el.textContent=Math.floor(val); if(val>=target)clearInterval(t); },25);
}

// ══ HOME ══════════════════════════════════════════
function renderHomeFeatures() {
  const featured = DB.projects.filter(p=>p.status==='approved').slice(0,6);
  renderGrid('home-featured', featured, {clickable:true});
}

// ══ EXPLORE ═══════════════════════════════════════
let activeTag = '';
function renderExplore() {
  const approved = DB.projects.filter(p=>p.status==='approved');
  renderFilterTags(approved);
  renderExploreGrid(approved);
}

function renderFilterTags(projects) {
  const cats = ['All', ...[...new Set(projects.map(p=>p.category))]];
  document.getElementById('filter-tags').innerHTML = cats.map(c=>{
    const isAll = c==='All';
    return `<span class="filter-tag${(isAll&&!activeTag)||(!isAll&&activeTag===c)?' active':''}" onclick="filterByTag('${isAll?'':c}')">${c}</span>`;
  }).join('');
}

function filterByTag(cat) {
  activeTag = cat;
  const approved = DB.projects.filter(p=>p.status==='approved');
  renderFilterTags(approved);
  const q = document.getElementById('explore-search').value.toLowerCase();
  const filtered = approved.filter(p=>
    (!cat || p.category===cat) &&
    (!q || matchSearch(p,q))
  );
  renderExploreGrid(filtered);
}

function filterExplore() {
  const q = document.getElementById('explore-search').value.toLowerCase();
  document.getElementById('search-clear').style.display = q ? '' : 'none';
  const approved = DB.projects.filter(p=>p.status==='approved');
  const filtered = approved.filter(p=>(!activeTag||p.category===activeTag)&&(!q||matchSearch(p,q)));
  renderExploreGrid(filtered);
}

function clearSearch() {
  document.getElementById('explore-search').value = '';
  document.getElementById('search-clear').style.display = 'none';
  activeTag = '';
  renderExplore();
}

function matchSearch(p,q) {
  return p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) ||
         p.abstract.toLowerCase().includes(q) || (p.tech||'').toLowerCase().includes(q);
}

function renderExploreGrid(projects) {
  renderGrid('explore-grid', projects, {clickable:true});
  const empty = document.getElementById('explore-empty');
  empty.classList.toggle('hidden', projects.length>0);
  const meta = document.getElementById('explore-meta');
  meta.textContent = `Showing ${projects.length} project${projects.length!==1?'s':''}`;
}

// ══ PROFILE ═══════════════════════════════════════
function updateProfilePage() {
  if(!currentUser) return;
  const av = currentUser.name[0].toUpperCase();
  document.getElementById('profile-avatar').textContent = av;
  document.getElementById('profile-name').textContent = currentUser.name;
  document.getElementById('profile-dept').textContent = `${currentUser.dept} • ${currentUser.year}`;
  document.getElementById('profile-dept-badge').textContent = currentUser.dept.split(' ').map(w=>w[0]).join('').slice(0,3).toUpperCase();
  document.getElementById('profile-email').textContent = currentUser.email;

  const mine     = DB.projects.filter(p=>p.userId===currentUser.id);
  const approved = mine.filter(p=>p.status==='approved');
  const pending  = mine.filter(p=>p.status==='pending');

  document.getElementById('ptab-count-published').textContent = approved.length;
  document.getElementById('ptab-count-pending').textContent   = pending.length;

  renderGrid('my-projects-grid', approved, {showStatus:true});
  renderGrid('pending-grid', pending, {showStatus:true});
  document.getElementById('myprojects-empty').classList.toggle('hidden', approved.length>0);
  document.getElementById('pending-empty').classList.toggle('hidden', pending.length>0);
}

function switchProfileTab(tab, el) {
  document.querySelectorAll('.ptab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('tab-'+tab).classList.add('active');
}

// ══ PROJECT GRID RENDERER ═════════════════════════
function renderGrid(containerId, projects, opts={}) {
  const container = document.getElementById(containerId);
  if(!container) return;
  if(!projects.length) { container.innerHTML=''; return; }

  container.innerHTML = projects.map((p,i)=>{
    const user   = DB.users.find(u=>u.id===p.userId);
    const cat    = getCat(p.category);
    const delay  = Math.min(i*0.06, 0.5);
    const theme  = p.theme ?? cat.theme;
    const statusBadge = opts.showStatus
      ? `<span class="status-badge status-${p.status}">${p.status==='approved'?'✓ Live':p.status==='pending'?'⏳ Review':'✕ Rejected'}</span>`
      : `<span class="card-date">${fmtDate(p.date)}</span>`;
    const avatarGrad = cat.grad;
    return `
    <div class="project-card" style="animation-delay:${delay}s" ${opts.clickable?`onclick="openDetail('${p.id}')"`:''}>
      <div class="card-cover">
        ${coverSVG(theme)}
        <div class="card-cover-overlay"></div>
      </div>
      <div class="card-body">
        <div class="card-top">
          <span class="card-category ${cat.col}">${p.category}</span>
          ${p.likes?`<span class="card-likes">♥ ${p.likes}</span>`:''}
        </div>
        <div class="card-title">${p.title}</div>
        <div class="card-abstract">${p.abstract}</div>
        <div class="card-footer">
          <div class="card-author">
            <div class="avatar-tiny ${avatarGrad}" style="background:linear-gradient(135deg,var(--g1),var(--g2))">${user?user.name[0]:'?'}</div>
            <span class="card-author-name">${user?user.name.split(' ')[0]+' '+user.name.split(' ').slice(-1)[0][0]+'.':'Unknown'}</span>
          </div>
          ${statusBadge}
        </div>
      </div>
    </div>`;
  }).join('');
}

// ══ PROJECT DETAIL MODAL ══════════════════════════
function openDetail(pid) {
  const p    = DB.projects.find(x=>x.id===pid);
  if(!p) return;
  const user = DB.users.find(u=>u.id===p.userId);
  const cat  = getCat(p.category);
  const theme = p.theme ?? cat.theme;

  document.getElementById('detail-title').textContent = p.title;
  document.getElementById('detail-cover').innerHTML = coverSVG(theme, true);
  document.getElementById('detail-abstract').textContent = p.abstract;
  document.getElementById('detail-desc').textContent = p.description;

  document.getElementById('detail-meta').innerHTML = `
    <span class="card-category ${cat.col}">${p.category}</span>
    <span class="card-date">${fmtDate(p.date)}</span>
    ${p.likes?`<span class="card-date">♥ ${p.likes} likes</span>`:''}
  `;

  const techWrap = document.getElementById('detail-tech-wrap');
  if(p.tech) {
    techWrap.classList.remove('hidden');
    document.getElementById('detail-tech').innerHTML = p.tech.split(',').map(t=>`<span class="tech-tag">${t.trim()}</span>`).join('');
  } else techWrap.classList.add('hidden');

  document.getElementById('detail-researcher').innerHTML = user ? `
    <div class="researcher-card-inner">
      <div class="researcher-av ${cat.grad}" style="background:linear-gradient(135deg,var(--g1),var(--g2))">${user.name[0]}</div>
      <div><div class="researcher-name">${user.name}</div><div class="researcher-meta">${user.dept} • ${user.year}</div></div>
    </div>` : '';

  const linkWrap = document.getElementById('detail-link-wrap');
  if(p.link) { linkWrap.classList.remove('hidden'); document.getElementById('detail-link').href=p.link; }
  else linkWrap.classList.add('hidden');

  openModal('project-detail-modal');
}

// ══ ADD PROJECT ═══════════════════════════════════
function openAddProjectModal() {
  ['proj-title','proj-abstract','proj-desc','proj-tech','proj-link'].forEach(id=>{ const el=document.getElementById(id); if(el)el.value=''; });
  document.getElementById('proj-category').value='';
  document.getElementById('proj-theme').value='0';
  openModal('add-project-modal');
}

function submitProject(e) {
  e.preventDefault();
  const p = {
    id:'p'+DB.nextProjectId++,
    userId: currentUser.id,
    title:    document.getElementById('proj-title').value.trim(),
    category: document.getElementById('proj-category').value.trim(),
    abstract: document.getElementById('proj-abstract').value.trim(),
    description: document.getElementById('proj-desc').value.trim(),
    tech:   document.getElementById('proj-tech').value.trim(),
    link:   document.getElementById('proj-link').value.trim(),
    theme:  parseInt(document.getElementById('proj-theme').value),
    status:'pending', date:new Date().toISOString().split('T')[0], likes:0,
  };
  DB.projects.push(p);
  closeModal('add-project-modal');
  updateProfilePage();
  updateAdminBadges();
  showToast('Project submitted for review! 🎉','success');
}

// ══ CONTACT ═══════════════════════════════════════
function submitQuery(e) {
  e.preventDefault();
  DB.queries.push({
    id:'q'+DB.nextQueryId++, userId:currentUser.id,
    subject: document.getElementById('query-subject').value.trim(),
    message: document.getElementById('query-message').value.trim(),
    date: new Date().toISOString().split('T')[0], status:'open', reply:null,
  });
  document.getElementById('query-subject').value='';
  document.getElementById('query-message').value='';
  document.getElementById('query-success').classList.remove('hidden');
  updateAdminBadges();
  setTimeout(()=>document.getElementById('query-success').classList.add('hidden'),4500);
}

// ══ ADMIN: PROJECTS ═══════════════════════════════
function renderAdminProjects(filter='') {
  const all = DB.projects.filter(p=>!filter||p.title.toLowerCase().includes(filter)||p.category.toLowerCase().includes(filter));
  const tbody = document.getElementById('admin-projects-tbody');
  const count = document.getElementById('admin-project-count');
  if(count) count.textContent = `${all.length} project${all.length!==1?'s':''} total`;
  tbody.innerHTML = all.map(p=>{
    const user = DB.users.find(u=>u.id===p.userId);
    const cat  = getCat(p.category);
    return `<tr>
      <td><div class="project-title-cell">${p.title}<small>${p.category}</small></div></td>
      <td>${user?.name||'Unknown'}</td>
      <td>${user?.dept||'-'}</td>
      <td>${fmtDate(p.date)}</td>
      <td><span class="status-badge status-${p.status}">${p.status}</span></td>
      <td class="actions">
        <button class="btn-sm btn-view" onclick="openAdminDetail('${p.id}')">View</button>
        <button class="btn-sm btn-reject" onclick="deleteProject('${p.id}',event)">Delete</button>
      </td>
    </tr>`;
  }).join('');
}

function filterAdminProjects(val) { renderAdminProjects(val.toLowerCase()); }

function openAdminDetail(pid) {
  const p    = DB.projects.find(x=>x.id===pid);
  if(!p) return;
  const user = DB.users.find(u=>u.id===p.userId);
  const cat  = getCat(p.category);
  currentAdminProjectId = pid;

  document.getElementById('admin-detail-title').textContent = p.title;
  document.getElementById('admin-detail-cover').innerHTML = coverSVG(p.theme??cat.theme, true);
  document.getElementById('admin-student-info').innerHTML = `
    <div class="student-info-table">
      <div><strong style="color:var(--accent2)">Student</strong><br>${user?.name||'Unknown'}</div>
      <div><strong style="color:var(--accent2)">Email</strong><br>${user?.email||'-'}</div>
      <div><strong style="color:var(--accent2)">Department</strong><br>${user?.dept||'-'}</div>
      <div><strong style="color:var(--accent2)">Year</strong><br>${user?.year||'-'}</div>
    </div>`;
  document.getElementById('admin-detail-meta').innerHTML = `
    <span class="card-category ${cat.col}">${p.category}</span>
    <span class="status-badge status-${p.status}">${p.status}</span>
    <span class="card-date">${fmtDate(p.date)}</span>`;
  document.getElementById('admin-detail-abstract').textContent = p.abstract;
  document.getElementById('admin-detail-desc').textContent = p.description;
  document.getElementById('admin-delete-btn').onclick = ()=>{ deleteProject(pid); closeModal('admin-detail-modal'); };
  openModal('admin-detail-modal');
}

function deleteProject(pid, e) {
  if(e) e.stopPropagation();
  const idx = DB.projects.findIndex(p=>p.id===pid);
  if(idx!==-1) DB.projects.splice(idx,1);
  renderAdminProjects();
  updateAdminBadges();
  showToast('Project deleted.','info');
}

// ══ ADMIN: REVIEW ═════════════════════════════════
function renderReviewQueue() {
  const pending = DB.projects.filter(p=>p.status==='pending');
  const list = document.getElementById('review-list');
  const empty = document.getElementById('review-empty');
  if(!pending.length) { list.innerHTML=''; empty.classList.remove('hidden'); return; }
  empty.classList.add('hidden');
  list.innerHTML = pending.map(p=>{
    const user = DB.users.find(u=>u.id===p.userId);
    const cat  = getCat(p.category);
    const theme = p.theme??cat.theme;
    return `
    <div class="review-card" id="rc-${p.id}">
      <div class="review-card-cover">${coverSVG(theme, false)}</div>
      <div class="review-card-body">
        <div class="review-card-header">
          <div>
            <div class="review-card-meta"><span class="card-category ${cat.col}" style="margin-bottom:4px;display:inline-flex">${p.category}</span> — ${user?.name||'Unknown'} · ${user?.dept||''}</div>
            <h3>${p.title}</h3>
          </div>
          <span class="status-badge status-pending">⏳ Pending</span>
        </div>
        <div class="review-card-abstract">${p.abstract}</div>
        <div class="review-card-actions">
          <button class="btn-sm btn-approve" onclick="reviewProject('${p.id}','approve')">✓ Approve</button>
          <button class="btn-sm btn-reject" onclick="reviewProject('${p.id}','reject')">✕ Reject</button>
          <button class="btn-sm btn-view" onclick="openAdminDetail('${p.id}')">Full Details</button>
          <span style="margin-left:auto;font-size:0.77rem;color:var(--textMuted)">${fmtDate(p.date)}</span>
        </div>
      </div>
    </div>`;
  }).join('');
}

function reviewProject(pid, action) {
  const p = DB.projects.find(x=>x.id===pid);
  if(!p) return;
  p.status = action==='approve'?'approved':'rejected';
  const card = document.getElementById('rc-'+pid);
  if(card) {
    card.style.transition='all 0.4s ease';
    card.style.opacity='0'; card.style.transform='translateX(40px)';
    setTimeout(()=>{ renderReviewQueue(); updateAdminBadges(); renderAdminProjects(); }, 400);
  }
  showToast(`Project ${action==='approve'?'approved and published ✓':'rejected'}`, action==='approve'?'success':'info');
}

// ══ ADMIN: QUERIES ════════════════════════════════
function renderQueries() {
  const list  = document.getElementById('queries-list');
  const empty = document.getElementById('queries-empty');
  if(!DB.queries.length) { list.innerHTML=''; empty.classList.remove('hidden'); return; }
  empty.classList.add('hidden');
  list.innerHTML = DB.queries.map(q=>{
    const user = DB.users.find(u=>u.id===q.userId);
    const isOpen = q.status==='open';
    return `
    <div class="query-card">
      <div class="query-card-header">
        <h3>${q.subject}</h3>
        <span style="font-size:0.77rem;font-weight:700;color:${isOpen?'var(--warning)':'var(--accent)'}">${isOpen?'○ Open':'✓ Replied'}</span>
      </div>
      <div class="query-from">From: <strong>${user?.name||'Unknown'}</strong> (${user?.email||''}) • ${fmtDate(q.date)}</div>
      <div class="query-message">${q.message}</div>
      ${q.reply?`<div class="query-reply"><strong>Admin:</strong> ${q.reply}</div>`:''}
      ${isOpen?`<button class="btn-sm btn-approve" style="margin-top:14px" onclick="openReplyModal('${q.id}')">💬 Reply</button>`:''}
    </div>`;
  }).join('');
}

function openReplyModal(qid) {
  currentQueryId = qid;
  const q = DB.queries.find(x=>x.id===qid);
  document.getElementById('query-detail-view').innerHTML = `
    <div style="background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:16px 18px;margin-bottom:18px;font-size:0.875rem;line-height:1.6">
      <div><strong>Subject:</strong> ${q.subject}</div>
      <div style="margin-top:6px;color:var(--textDim)">${q.message}</div>
    </div>`;
  document.getElementById('reply-text').value='';
  openModal('reply-modal');
}

function sendReply(e) {
  e.preventDefault();
  const q = DB.queries.find(x=>x.id===currentQueryId);
  if(q) { q.reply=document.getElementById('reply-text').value.trim(); q.status='replied'; }
  closeModal('reply-modal');
  renderQueries(); updateAdminBadges();
  showToast('Reply sent! ✓','success');
}

function updateAdminBadges() {
  const pr = DB.projects.filter(p=>p.status==='pending').length;
  const qr = DB.queries.filter(q=>q.status==='open').length;
  const rb = document.getElementById('review-badge');
  const qb = document.getElementById('queries-badge');
  if(rb) { rb.textContent=pr; rb.style.display=pr?'':'none'; }
  if(qb) { qb.textContent=qr; qb.style.display=qr?'':'none'; }
}

// ══ MODALS ════════════════════════════════════════
function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
  document.body.style.overflow='hidden';
}
function closeModal(id) {
  const el = document.getElementById(id);
  el.style.animation='overlayOut 0.2s ease forwards';
  setTimeout(()=>{ el.classList.add('hidden'); el.style.animation=''; },200);
  document.body.style.overflow='';
}

document.querySelectorAll('.modal-overlay').forEach(o=>{
  o.addEventListener('click',function(e){ if(e.target===this) closeModal(this.id); });
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m=>closeModal(m.id));
});

// ══ TOAST ════════════════════════════════════════
const TOAST_ICONS = { success:'✅', error:'❌', info:'ℹ️' };
let toastTimer;
function showToast(msg, type='info') {
  const t  = document.getElementById('toast');
  const ti = document.getElementById('toast-icon');
  const tm = document.getElementById('toast-msg');
  ti.textContent = TOAST_ICONS[type]||'💬';
  tm.textContent = msg;
  t.className = `toast ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{
    t.style.opacity='0'; t.style.transform='translateY(10px)';
    setTimeout(()=>{ t.classList.add('hidden'); t.style.opacity=''; t.style.transform=''; },300);
  }, 3500);
}

// ══ UTILS ════════════════════════════════════════
function fmtDate(d) {
  return new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
}

// ══ INIT ═════════════════════════════════════════
document.addEventListener('DOMContentLoaded',()=>{
  updateAdminBadges();
  document.getElementById('search-clear').style.display='none';
  // Pre-warm category colours so they're stable
  DB.projects.forEach(p=>getCat(p.category));
});