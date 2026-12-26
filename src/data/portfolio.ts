export type ProjectArtworkId = 'manipulator' | 'mpc-rover' | 'lidar-rig' | 'plc-cell';

export interface ProjectItem {
  id: number;
  artworkId: ProjectArtworkId;
  aspect: '4-3' | '4-5';
  column: 'left' | 'right';
  ariaLabel: string;
  meta: string;
  title: string;
  lead: string;
  challenge: string;
  approach: string;
  facts: string[];
  githubUrl: string;
}

export interface ToolCategory {
  title: string;
  items: string[];
}

export interface JourneyEntry {
  year: string;
  role: string;
  organization: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface ResearchItem {
  meta: string;
  title: string;
  summary: string;
  href: string;
}

export interface SocialLink {
  label: string;
  displayText: string;
  href: string;
  external?: boolean;
}

export const PROFILE = {
  brand: 'Subin',
  fullName: 'Subin Mohan Stanly Mohan',
  programLine: 'M.Sc. Automation & Robotics at TU Dortmund',
  location: 'Dortmund, Germany',
  availability: 'Dortmund, Germany — Open to Werkstudent & research roles',
  lead: 'I design and build autonomous robots, control loops, and perception pipelines — focused on bridging clean theory with real hardware that works outside the simulation.',
  contactIntro:
    'Always happy to chat about Robotics & Automation Werkstudent roles, internships, Master’s thesis ideas, or interesting control problems.',
  email: 'subin.mohan@tu-dortmund.de',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Email',
    displayText: 'subin.mohan@tu-dortmund.de',
    href: 'mailto:subin.mohan@tu-dortmund.de',
    external: false,
  },
  {
    label: 'GitHub',
    displayText: 'github.com/ChaosFreeze',
    href: 'https://github.com/ChaosFreeze',
    external: true,
  },
  {
    label: 'LinkedIn',
    displayText: 'linkedin.com/in/subin-mohan-stanly',
    href: 'https://linkedin.com',
    external: true,
  },
  {
    label: 'Google Scholar',
    displayText: 'Google Scholar',
    href: 'https://scholar.google.com',
    external: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 0,
    artworkId: 'manipulator',
    aspect: '4-3',
    column: 'left',
    ariaLabel: 'Open Autonomous Mobile Manipulator project details',
    meta: 'ROS 2 Humble · Mobile Manipulation · 2026',
    title: 'Autonomous Mobile Manipulator Navigation & Grasping',
    lead: 'Synchronizing omnidirectional Nav2 base motion with 6-DOF MoveIt 2 planning so a mobile manipulator can pick and place reliably in cluttered lab aisles.',
    challenge:
      'When base navigation and arm motion planning are decoupled, narrow spaces and moving people regularly cause unreachable grasps or sudden stops.',
    approach:
      'Built a BehaviorTree.CPP coordinator linking Nav2 MPPI base control with a MoveIt 2 servo node and live OctoMap collision updates in Gazebo.',
    facts: [
      '96.4% grasp success (120 trials)',
      '50 Hz whole-body loop',
      'ROS 2 Humble',
      'Nav2 & MoveIt 2',
      'C++20',
    ],
    githubUrl: 'https://github.com/ChaosFreeze',
  },
  {
    id: 1,
    artworkId: 'mpc-rover',
    aspect: '4-5',
    column: 'right',
    ariaLabel: 'Open Nonlinear MPC Autonomous Rover project details',
    meta: 'Optimal Control · NMPC · 2025',
    title: 'Nonlinear MPC for Agile Mobile Robot Trajectory Tracking',
    lead: 'A receding-horizon nonlinear model predictive controller designed for fast cornering on low-friction surfaces without losing tracking accuracy.',
    challenge:
      'Purely kinematic controllers drift noticeably once tire slip kicks in during tight turns or rapid acceleration.',
    approach:
      'Formulated a real-time CasADi NMPC solver paired with an online Extended Kalman Filter estimating lateral slip at 100 Hz.',
    facts: [
      '±1.1 cm tracking RMSE',
      '100 Hz solver rate',
      'CasADi',
      'MATLAB / Simulink',
      'Python',
    ],
    githubUrl: 'https://github.com/ChaosFreeze',
  },
  {
    id: 2,
    artworkId: 'lidar-rig',
    aspect: '4-5',
    column: 'left',
    ariaLabel: 'Open 3D LiDAR and Stereo Perception Rig project details',
    meta: 'Perception · 3D SLAM · 2025',
    title: 'Real-Time 3D LiDAR–Camera Sensor Fusion & SLAM',
    lead: 'Tightly-coupled LiDAR, IMU, and stereo odometry for dense 3D mapping inside GPS-denied industrial warehouses.',
    challenge:
      'Dynamic occlusions from carts and forklifts cause standard scan-matching SLAM to accumulate drift over long corridors.',
    approach:
      'Combined factor-graph optimization with dynamic point filtering and extrinsic camera–LiDAR calibration running smoothly on embedded hardware.',
    facts: [
      '0.8% drift over 100 m',
      '30 FPS point-cloud fusion',
      'PCL & OpenCV',
      'PyTorch',
      'ROS 2',
    ],
    githubUrl: 'https://github.com/ChaosFreeze',
  },
  {
    id: 3,
    artworkId: 'plc-cell',
    aspect: '4-3',
    column: 'right',
    ariaLabel: 'Open PLC Industrial Pick-and-Place Cell project details',
    meta: 'Industrial Automation · PLC & Digital Twin · 2025',
    title: 'PLC-Integrated Robotic Pick-and-Place Cell',
    lead: 'Bridging a Siemens TIA Portal industrial PLC cell with ROS 2 via low-latency OPC-UA telemetry and a synchronized digital twin.',
    challenge:
      'Testing PLC safety interlocks and cycle-time bottlenecks directly on shop-floor cells is slow and risky.',
    approach:
      'Engineered a sub-4 ms OPC-UA bridge mirroring live conveyor and arm state into Gazebo for offline commissioning and verification.',
    facts: [
      '14.2 cycles / min',
      'OPC-UA latency < 4 ms',
      'Siemens TIA Portal',
      'UR5e / ROS 2',
      'Docker',
    ],
    githubUrl: 'https://github.com/ChaosFreeze',
  },
];

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    title: 'Robotics',
    items: [
      'ROS 2 (Humble / Jazzy)',
      'Nav2 & MoveIt 2',
      'Gazebo & Isaac Sim',
      'URDF / TF2 / ros2_control',
    ],
  },
  {
    title: 'Control & Modeling',
    items: [
      'Nonlinear MPC & LQR',
      'CasADi & Acados',
      'MATLAB / Simulink',
      'Kalman Filtering (EKF / UKF)',
    ],
  },
  {
    title: 'Perception',
    items: [
      '3D LiDAR & Factor-Graph SLAM',
      'OpenCV & PCL',
      'PyTorch & Object Detection',
      'Camera–LiDAR Calibration',
    ],
  },
  {
    title: 'Embedded & Industrial',
    items: [
      'C++20 & Python',
      'STM32 / FreeRTOS',
      'Siemens TIA Portal (PLC)',
      'OPC-UA, CAN & Docker',
    ],
  },
];

export const JOURNEY_ENTRIES: JourneyEntry[] = [
  {
    year: '2025 — Now',
    role: 'M.Sc. Automation and Robotics',
    organization: 'TU Dortmund University · Dortmund, Germany',
    description:
      'Focusing on autonomous mobile robotics, nonlinear & optimal control, 3D perception, and cyber-physical industrial automation.',
  },
  {
    year: '2025 — Now',
    role: 'Research Assistant (HiWi) — Autonomous Systems',
    organization: 'TU Dortmund · Robotics & Control Group',
    description:
      'Building ROS 2 navigation packages, C++20 perception bridges, and reproducible Gazebo hardware-in-the-loop benchmarks.',
    isPlaceholder: true,
  },
  {
    year: '2023 — 2024',
    role: 'Automation & Robotics Intern',
    organization: 'Industrial Automation Partner',
    description:
      'Connected Siemens PLC cells to ROS 2 over OPC-UA and helped calibrate vision-guided pick-and-place routines.',
    isPlaceholder: true,
  },
  {
    year: '2020 — 2024',
    role: 'B.Tech / B.Sc. Engineering',
    organization: 'Undergraduate University',
    description:
      'Control engineering, mechatronics, embedded microcontrollers, and an autonomous rover capstone project.',
    isPlaceholder: true,
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    meta: 'TU Dortmund Seminar · 2026',
    title: 'Real-Time Nonlinear MPC for Mobile Robots Under Slip Uncertainty',
    summary:
      'Receding-horizon CasADi NMPC paired with online EKF slip estimation across Gazebo and physical lab trials.',
    href: '#contact',
  },
  {
    meta: 'Lab Preprint · 2025',
    title: 'Tightly-Coupled LiDAR–Inertial–Visual Odometry in GPS-Denied Warehouses',
    summary:
      'Factor-graph SLAM evaluation under dynamic occlusions running at 30 FPS on embedded Jetson Orin.',
    href: '#contact',
  },
];
