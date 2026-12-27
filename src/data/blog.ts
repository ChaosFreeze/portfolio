export type BlogCategory = 'Robotics' | 'Control' | 'Perception' | 'Industrial';

export type BlogBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'code'; language: string; code: string }
  | { type: 'list'; items: string[] }
  | { type: 'note'; title?: string; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  isoDate: string;
  readTime: string;
  category: BlogCategory;
  excerpt: string;
  lead: string;
  tags: string[];
  content: BlogBlock[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Robotics',
  'Control',
  'Perception',
  'Industrial',
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'nav2-moveit2-sim-to-real-lessons',
    title: 'Why My Nav2 + MoveIt 2 Mobile Manipulator Failed on Real Floor Tiles',
    date: 'Dec 2026',
    isoDate: '2026-12-14',
    readTime: '6 min read',
    category: 'Robotics',
    excerpt:
      'Everything worked cleanly in Gazebo until caster-wheel friction, TF2 timestamp jitter, and tight costmap inflation met the actual lab hallway.',
    lead: 'Running a mobile manipulator in Gazebo feels calm and deterministic. Moving that exact ROS 2 stack onto a wheeled base with a 6-DOF arm on slightly uneven lab tiles quickly exposes every assumption hidden in your launch files.',
    tags: ['ROS 2 Humble', 'Nav2', 'MoveIt 2', 'TF2'],
    content: [
      {
        type: 'paragraph',
        text: 'When you couple an omnidirectional mobile base running Nav2 with a 6-DOF arm controlled by MoveIt 2, small errors compound fast. A 1.5 cm base stopping error that looks harmless during point-to-point navigation becomes a missed grasp or a joint-limit stall once the arm reaches into a cluttered shelf.',
      },
      {
        type: 'heading',
        text: '1. TF2 latency shows up right before contact',
      },
      {
        type: 'paragraph',
        text: 'In simulation, transforms between map, odom, base_link, and the wrist camera arrive on a clean clock. On hardware, Wi-Fi jitter and unsynchronized IMU publishing caused our OctoMap collision checks to lag behind the base by 40–70 ms—just enough for MoveIt 2 to reject valid grasp trajectories as self-colliding.',
      },
      {
        type: 'code',
        language: 'yaml',
        code: `# Tightened Nav2 local costmap & transform tolerance
local_costmap:
  local_costmap:
    ros__parameters:
      update_frequency: 10.0
      publish_frequency: 5.0
      transform_tolerance: 0.15
      inflation_layer:
        inflation_radius: 0.38
        cost_scaling_factor: 4.5`,
      },
      {
        type: 'heading',
        text: '2. Let the BehaviorTree re-base instead of forcing the arm',
      },
      {
        type: 'paragraph',
        text: 'Our first instinct was to loosen inverse-kinematics tolerances so the arm would stretch harder to recover from base drift. That only produced awkward elbow-flip solutions near singularities. Moving the recovery upstream into BehaviorTree.CPP made the system far calmer:',
      },
      {
        type: 'list',
        items: [
          'Check manipulability score before committing to a grasp trajectory; if below threshold, request a short local base adjustment.',
          'Freeze global costmap updates during the final 15 cm pre-grasp approach to prevent transient LiDAR reflections from triggering spin recoveries.',
          'Run a dedicated 50 Hz watchdog node monitoring joint torque and base velocity so either subsystem can pause cleanly.',
        ],
      },
      {
        type: 'note',
        title: 'Key takeaway',
        text: 'Most sim-to-real bugs in mobile manipulation are coordination and timing bugs rather than planner bugs. Logging TF2 delays alongside controller cycle times saved more hours than tuning any single planner parameter.',
      },
    ],
  },
  {
    slug: 'realtime-casadi-nmpc-100hz-budget',
    title: 'Keeping a CasADi Nonlinear MPC Loop Inside a 100 Hz Budget',
    date: 'Nov 2026',
    isoDate: '2026-11-18',
    readTime: '7 min read',
    category: 'Control',
    excerpt:
      'Practical notes on discretization steps, warm-starting SQP iterations, and pairing an EKF lateral slip observer with receding-horizon control.',
    lead: 'Nonlinear Model Predictive Control looks great on a whiteboard, right up until your solver takes 18 ms on an embedded CPU while your control loop expects a new command every 10 ms.',
    tags: ['NMPC', 'CasADi', 'EKF', 'Optimal Control'],
    content: [
      {
        type: 'paragraph',
        text: 'While building a trajectory tracker for an agile mobile robot on polished lab floors, a purely kinematic bicycle model drifted noticeably during tight cornering. Adding tire slip dynamics fixed the physics, but naive IPOPT solves blew past our 10 ms deadline.',
      },
      {
        type: 'heading',
        text: 'Trim the horizon before sacrificing the dynamics',
      },
      {
        type: 'paragraph',
        text: 'Switching from a uniform 40-step horizon at 20 ms to a 20-step horizon with a short initial step (10 ms) and slightly coarser tail steps cut solver time by more than half with almost no change in lateral tracking RMSE.',
      },
      {
        type: 'code',
        language: 'python',
        code: `# Warm-starting the next NMPC cycle by shifting the previous solution
u_guess = np.vstack([u_prev[1:], u_prev[-1:]])
x_guess = np.vstack([x_prev[1:], x_prev[-1:]])

solver_args = {
    "x0": pack_decision_vars(x_guess, u_guess),
    "p": np.concatenate([x_est, ref_horizon.ravel(), [slip_est]]),
}`,
      },
      {
        type: 'heading',
        text: 'Estimate slip outside the NLP',
      },
      {
        type: 'paragraph',
        text: 'Rather than trying to identify friction parameters inside the nonlinear optimization problem itself, we ran a lightweight Extended Kalman Filter at 200 Hz fusing wheel odometry and IMU yaw rate, then fed the estimated lateral slip angle into the NMPC as a time-varying parameter.',
      },
      {
        type: 'list',
        items: [
          'Keep the online NLP smooth and well-scaled—normalize steering angles, velocities, and heading errors to similar orders of magnitude.',
          'Always cap maximum solver iterations and fall back cleanly to the shifted previous control sequence if an occasional cycle times out.',
          'Benchmark worst-case solve time (p99), not the mean; control loops fail on tail latency.',
        ],
      },
    ],
  },
  {
    slug: 'filtering-dynamic-obstacles-3d-lidar-slam',
    title: 'Filtering Moving People Out of 3D LiDAR SLAM in Busy Corridors',
    date: 'Oct 2026',
    isoDate: '2026-10-05',
    readTime: '5 min read',
    category: 'Perception',
    excerpt:
      'How ghost trails quietly poison scan-to-map registration in university hallways and warehouse aisles, and a simple visibility check that clears them.',
    lead: 'Standard LiDAR-inertial odometry produces crisp maps in an empty building after hours. Walk three people and a rolling lab cart through the corridor, and suddenly your map fills with floating silhouettes that pull ICP registration off course.',
    tags: ['3D SLAM', 'LiDAR', 'PCL', 'Sensor Fusion'],
    content: [
      {
        type: 'paragraph',
        text: 'Long hallways are already geometrically degenerate for scan matching because parallel walls offer weak longitudinal constraints. When moving objects get baked into the local submap, scan-to-map ICP happily locks onto the ghost trail of a walking person and drags your pose estimate along with them.',
      },
      {
        type: 'heading',
        text: 'Ray-consistency beats pure bounding-box removal',
      },
      {
        type: 'paragraph',
        text: 'We initially tried removing only detected person bounding boxes from an onboard camera-based detector. That missed rolling carts, swinging doors, and anyone standing outside the stereo field of view. Pairing the detector with a fast spherical-range visibility check caught everything else:',
      },
      {
        type: 'list',
        items: [
          'Project candidate map voxels into the current scan’s spherical range image; if newer laser rays consistently pass through an occupied voxel, decrement its static confidence.',
          'Delay committing new voxels to the factor-graph keyframe until they survive at least 3 consecutive scans at consistent range.',
          'Verify camera-to-LiDAR extrinsic calibration whenever mounting brackets are touched—even a 0.6° pitch shift visibly misaligns distant projections.',
        ],
      },
      {
        type: 'note',
        title: 'Benchmarked on Jetson Orin',
        text: 'Keeping the visibility filter in integer spherical-bin indexing added less than 2.4 ms per frame, letting the full fusion pipeline hold 30 FPS while cutting 100 m corridor drift down to 0.8%.',
      },
    ],
  },
  {
    slug: 'bridging-siemens-plc-ros2-opcua',
    title: 'Bridging Siemens TIA Portal PLCs and ROS 2 Over OPC-UA',
    date: 'Sep 2026',
    isoDate: '2026-09-22',
    readTime: '6 min read',
    category: 'Industrial',
    excerpt:
      'Lessons from wiring a deterministic industrial PLC safety cell to an asynchronous ROS 2 perception and motion stack without breaking cycle timing.',
    lead: 'Industrial automation and modern robotics speak very different dialects. PLCs live in deterministic scan cycles with strict safety interlocks; ROS 2 thrives on asynchronous topics, actions, and variable compute loads.',
    tags: ['Siemens PLC', 'OPC-UA', 'ROS 2', 'Digital Twin'],
    content: [
      {
        type: 'paragraph',
        text: 'When connecting a Siemens S7-1500 cell in TIA Portal to a ROS 2 vision-guided manipulator, the cleanest architectural boundary is deciding early who owns safety and who owns intelligence. Safety interlocks, E-stop latching, and conveyor drive enables stay strictly inside the PLC.',
      },
      {
        type: 'heading',
        text: 'Design the OPC-UA interface like a handshake, not a firehose',
      },
      {
        type: 'paragraph',
        text: 'Polling hundreds of individual scalar tags one by one destroys latency. Grouping cell state into two compact structured data blocks—one PLC-to-ROS telemetry struct and one ROS-to-PLC command struct—kept round-trip latency comfortably under 4 ms on a local industrial Ethernet switch.',
      },
      {
        type: 'code',
        language: 'text',
        code: `PLC -> ROS 2 (Telemetry DB)      ROS 2 -> PLC (Command DB)
├─ heartbeat_seq   : UINT16      ├─ heartbeat_echo : UINT16
├─ cell_state      : UINT8       ├─ target_slot    : UINT8
├─ conveyor_ready  : BOOL        ├─ pick_complete  : BOOL
└─ safety_ok       : BOOL        └─ fault_reset    : BOOL`,
      },
      {
        type: 'heading',
        text: 'Commission the interlocks in a digital twin first',
      },
      {
        type: 'paragraph',
        text: 'By pointing the exact same OPC-UA bridge node at a Gazebo cell before touching live conveyors, we tested every fault condition safely: dropped heartbeats, mid-cycle E-stops, and duplicate part triggers. Once the physical cell went live, commissioning took an afternoon instead of a week.',
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
