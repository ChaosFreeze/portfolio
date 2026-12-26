/* ==========================================================================
   Subin Mohan Stanly Mohan — Smooth Parallax, Waving Interaction & Case Studies
   ========================================================================== */

(() => {
  const params = new URLSearchParams(window.location.search);
  const captureMode = params.get('capture') === '1';
  if (captureMode) {
    document.body.classList.add('capture-mode');
  }
  const prefersReduced = captureMode || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------
  // 1. Smooth Multi-Layer Scroll + Cursor Parallax (60fps rAF lerp)
  // ------------------------------------------------------------------
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  const mouseEls = Array.from(document.querySelectorAll('[data-mouse]'));

  let targetMouseX = 0;
  let targetMouseY = 0;
  let curMouseX = 0;
  let curMouseY = 0;
  let curScrollY = window.scrollY;

  if (!prefersReduced) {
    window.addEventListener('pointermove', (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;  // -1 .. +1
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2; // -1 .. +1
    }, { passive: true });

    const tick = () => {
      curMouseX += (targetMouseX - curMouseX) * 0.06;
      curMouseY += (targetMouseY - curMouseY) * 0.06;
      curScrollY += (window.scrollY - curScrollY) * 0.1;

      const vh = window.innerHeight;
      const isMobile = window.innerWidth <= 680;

      for (const el of parallaxEls) {
        const speed = parseFloat(el.dataset.parallax || '0');
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const scrollShift = isMobile ? 0 : centerOffset * speed;

        let mx = 0;
        let my = 0;
        if (!isMobile && el.dataset.mouse) {
          const mAmp = parseFloat(el.dataset.mouse);
          mx = curMouseX * mAmp;
          my = curMouseY * (mAmp * 0.55);
        }

        el.style.transform = `translate3d(${mx.toFixed(2)}px, ${(scrollShift + my).toFixed(2)}px, 0)`;
      }

      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }

  // ------------------------------------------------------------------
  // 2. Click Avatar to Trigger an Extra Friendly Wave
  // ------------------------------------------------------------------
  const avatarFigure = document.getElementById('avatarFigure');
  if (avatarFigure) {
    let waveTimer = null;
    avatarFigure.addEventListener('click', () => {
      avatarFigure.classList.add('is-waving');
      clearTimeout(waveTimer);
      waveTimer = setTimeout(() => avatarFigure.classList.remove('is-waving'), 2100);
    });
  }

  // ------------------------------------------------------------------
  // 3. Project Case Study Modal (keeps the gallery cards 100% wordless)
  // ------------------------------------------------------------------
  const projects = [
    {
      meta: 'ROS 2 Humble · Mobile Manipulation · 2026',
      title: 'Autonomous Mobile Manipulator Navigation & Grasping',
      lead: 'Synchronizing omnidirectional Nav2 base motion with 6-DOF MoveIt 2 planning so a mobile manipulator can pick and place reliably in cluttered lab aisles.',
      challenge: 'When base navigation and arm motion planning are decoupled, narrow spaces and moving people regularly cause unreachable grasps or sudden stops.',
      approach: 'Built a BehaviorTree.CPP coordinator linking Nav2 MPPI base control with a MoveIt 2 servo node and live OctoMap collision updates in Gazebo.',
      facts: ['96.4% grasp success (120 trials)', '50 Hz whole-body loop', 'ROS 2 Humble', 'Nav2 & MoveIt 2', 'C++20'],
    },
    {
      meta: 'Optimal Control · NMPC · 2025',
      title: 'Nonlinear MPC for Agile Mobile Robot Trajectory Tracking',
      lead: 'A receding-horizon nonlinear model predictive controller designed for fast cornering on low-friction surfaces without losing tracking accuracy.',
      challenge: 'Purely kinematic controllers drift noticeably once tire slip kicks in during tight turns or rapid acceleration.',
      approach: 'Formulated a real-time CasADi NMPC solver paired with an online Extended Kalman Filter estimating lateral slip at 100 Hz.',
      facts: ['±1.1 cm tracking RMSE', '100 Hz solver rate', 'CasADi', 'MATLAB / Simulink', 'Python'],
    },
    {
      meta: 'Perception · 3D SLAM · 2025',
      title: 'Real-Time 3D LiDAR–Camera Sensor Fusion & SLAM',
      lead: 'Tightly-coupled LiDAR, IMU, and stereo odometry for dense 3D mapping inside GPS-denied industrial warehouses.',
      challenge: 'Dynamic occlusions from carts and forklifts cause standard scan-matching SLAM to accumulate drift over long corridors.',
      approach: 'Combined factor-graph optimization with dynamic point filtering and extrinsic camera–LiDAR calibration running smoothly on embedded hardware.',
      facts: ['0.8% drift over 100 m', '30 FPS point-cloud fusion', 'PCL & OpenCV', 'PyTorch', 'ROS 2'],
    },
    {
      meta: 'Industrial Automation · PLC & Digital Twin · 2025',
      title: 'PLC-Integrated Robotic Pick-and-Place Cell',
      lead: 'Bridging a Siemens TIA Portal industrial PLC cell with ROS 2 via low-latency OPC-UA telemetry and a synchronized digital twin.',
      challenge: 'Testing PLC safety interlocks and cycle-time bottlenecks directly on shop-floor cells is slow and risky.',
      approach: 'Engineered a sub-4 ms OPC-UA bridge mirroring live conveyor and arm state into Gazebo for offline commissioning and verification.',
      facts: ['14.2 cycles / min', 'OPC-UA latency < 4 ms', 'Siemens TIA Portal', 'UR5e / ROS 2', 'Docker'],
    },
  ];

  const modal = document.getElementById('projectModal');
  const modalMeta = document.getElementById('modalMeta');
  const modalTitle = document.getElementById('modalTitle');
  const modalLead = document.getElementById('modalLead');
  const modalVisual = document.getElementById('modalVisual');
  const modalChallenge = document.getElementById('modalChallenge');
  const modalApproach = document.getElementById('modalApproach');
  const modalFacts = document.getElementById('modalFacts');
  const modalClose = document.getElementById('modalClose');
  const modalAsk = document.getElementById('modalAsk');

  function openProject(idx, cardEl) {
    const p = projects[idx];
    if (!p) return;
    modalMeta.textContent = p.meta;
    modalTitle.textContent = p.title;
    modalLead.textContent = p.lead;
    modalChallenge.textContent = p.challenge;
    modalApproach.textContent = p.approach;

    // Clone the card's crisp visual SVG into the story modal
    modalVisual.innerHTML = '';
    const svg = cardEl.querySelector('svg');
    if (svg) modalVisual.appendChild(svg.cloneNode(true));

    modalFacts.innerHTML = '';
    for (const f of p.facts) {
      const span = document.createElement('span');
      span.className = 'fact-pill';
      span.textContent = f;
      modalFacts.appendChild(span);
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProject() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => {
      openProject(Number(card.dataset.project), card);
    });
  });

  // Optional ?modal=0..3 query param to capture the Project Story Modal cleanly into Figma
  const modalParam = params.get('modal');
  if (modalParam !== null) {
    const idx = Number(modalParam);
    const card = document.querySelector(`.project-card[data-project="${idx}"]`);
    if (card) openProject(idx, card);
  }

  modalClose?.addEventListener('click', closeProject);
  modalAsk?.addEventListener('click', closeProject);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeProject();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeProject();
  });

  // ------------------------------------------------------------------
  // 4. Contact Form Feedback (Prototype)
  // ------------------------------------------------------------------
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = 'Thanks for reaching out — your note is ready to hook up to your email backend.';
    form.reset();
  });
})();
