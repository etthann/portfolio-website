export const profile = {
  name: ["Ethan", "Ieong"],
  standfirst:
    "Computer Engineering at Toronto Metropolitan University. I write firmware and robotics software close to the hardware — control loops, sensor drivers, and the boards they run on.",
  location: "Toronto, Ontario",
  links: [
    { label: "GitHub", href: "https://github.com/etthann" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ethan-ieong" },
    { label: "Email", href: "mailto:ethanieong99@gmail.com" },
    { label: "Resume (PDF)", href: "/resume.pdf" },
  ],
};

export type Stint = {
  when: string;
  role: string;
  org: string;
  note?: string;
  current?: boolean;
};

export const experience: Stint[] = [
  {
    when: "Sep 2026 — Dec 2026",
    role: "Firmware Developer Intern",
    org: "The Home Depot Canada",
    current: true,
  },
  {
    when: "Dec 2025 — present",
    role: "Research Assistant",
    org: "Intelligent Systems & Robotics / Micro Manufacturing Lab, TMU",
    note: "Control and perception software for a Unitree G1 humanoid.",
    current: true,
  },
  {
    when: "Sep 2024 — present",
    role: "Control Systems Project Manager",
    org: "MetRocketry Design Team",
    note: "Software Lead from 2025, Project Manager from 2026. Avionics and active roll control for a student-built rocket.",
    current: true,
  },
  {
    when: "May 2025 — Aug 2025",
    role: "Software Developer Intern",
    org: "First Insurance Funding of Canada",
    note: "Triaged 500+ static analysis findings across OWASP Top 10 categories and remediated path traversal and SQL injection in a production .NET system.",
  },
  {
    when: "May 2024 — Aug 2024",
    role: "IT Support Intern",
    org: "First Insurance Funding of Canada",
    note: "Automated Excel reporting and data pulls in Python.",
  },
  {
    when: "2023 — Apr 2028",
    role: "B.Eng. Computer Engineering",
    org: "Toronto Metropolitan University",
  },
];

export type Project = {
  title: string;
  stack: string[];
  blurb: string;
  figures?: { value: string; label: string }[];
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Unitree G1 humanoid control stack",
    stack: ["C++", "ROS2", "MoveIt2", "Unitree SDK2"],
    blurb:
      "Finite state machine and polymorphic behavior interface so new robot behaviors drop in as self-contained modules. Depth and color streams map detected objects into robot-frame coordinates, and MoveIt2 plans collision-aware dual-arm motion from live obstacle geometry.",
    figures: [
      { value: "500 Hz", label: "control loop" },
      { value: "< 50 ms", label: "motion plans" },
      { value: "82–92%", label: "detection confidence" },
    ],
  },
  {
    title: "Rocket avionics and roll control",
    stack: ["C", "STM32", "FreeRTOS", "Cortex-M4"],
    blurb:
      "Roll-stabilizing fin control with a Linear and Extended Kalman Filter for state estimation. SPI and I2C drivers are paced by interrupt pins and binary semaphores rather than polling, with mutexes protecting shared buses.",
    figures: [
      { value: "10 ms", label: "actuator latency" },
      { value: "316 µs", label: "altitude update" },
      { value: "2 ms", label: "sensor acquisition" },
    ],
  },
  {
    title: "Flight computer PCB",
    stack: ["KiCad", "LoRa", "SDIO"],
    blurb:
      "Four-layer board with dedicated power and ground planes carrying an IMU, GPS and barometer over SPI, UART and I2C. RF traces are impedance matched to keep EMI down, and the microSD socket is placed to suit the MCU pinout so the SDIO bus stays length matched.",
    figures: [
      { value: "50 Ω", label: "RF traces" },
      { value: "2.5 mm", label: "SDIO length match" },
      { value: "45k ft", label: "telemetry ceiling" },
    ],
    // TODO: replace with the real repository URL
    repo: "https://github.com/etthann",
  },
  {
    title: "Synthetic data pipeline for grasp detection",
    stack: ["Isaac Sim", "Replicator", "YOLOv8"],
    blurb:
      "Domain randomization over lighting, object pose, materials and camera angle to build a labelled training set, with an export step that writes annotations straight into YOLOv8 format.",
    figures: [{ value: "2,000+", label: "images generated" }],
  },
];
