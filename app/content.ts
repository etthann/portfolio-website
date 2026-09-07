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

/** Oldest first — this order is the timeline, read left to right. */
export const experience: Stint[] = [
  {
    when: "2023 — Apr 2028",
    role: "B.Eng. Computer Engineering",
    org: "Toronto Metropolitan University",
  },
  {
    when: "May 2024 — Aug 2024",
    role: "IT Support Intern",
    org: "First Insurance Funding of Canada",
    note: "Automated Excel reporting and data pulls in Python.",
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
    when: "Dec 2025 — present",
    role: "Research Assistant",
    org: "Intelligent Systems & Robotics / Micro Manufacturing Lab, TMU",
    note: "Control and perception software for a Unitree G1 humanoid.",
    current: true,
  },
  {
    when: "Sep 2026 — Dec 2026",
    role: "Firmware Developer Intern",
    org: "The Home Depot Canada",
    current: true,
  },
];

export type Figure = {
  /** An .mp4 here renders as a video player instead of an image. */
  src: string;
  caption: string;
  portrait?: boolean;
  /** Still frame shown before a video is played. */
  poster?: string;
};

/** One block of a project page. Sections read straight down the page. */
export type Section = {
  heading: string;
  body: string[];
  /** For the material that is genuinely tabular. */
  table?: { head: string[]; rows: string[][] };
  /** Pictures of what the section just described. A pair sits side by side. */
  figures?: Figure[];
};

export type Project = {
  /** URL segment for /projects/<slug> */
  slug: string;
  title: string;
  /** Short label for the card. */
  short: string;
  /** Card and lead photo. Drop a real file in public/projects/ and point here. */
  image: string;
  imageCaption?: string;
  stack: string[];
  when: string;
  context: string;
  /** Anyone this was built with. */
  with?: string;
  blurb: string;
  figures?: { value: string; label: string }[];
  repo?: string;
  detail: {
    lede: string;
    sections: Section[];
  };
};

export const projects: Project[] = [
  {
    slug: "humanoid-control-stack",
    title: "Unitree G1 Humanoid Control Stack",
    image: "/projects/humanoid-control-stack/lead.jpg",
    imageCaption:
      "The G1 walking up on the target wheelchair inside Isaac Sim, which is where the whole pipeline gets built and validated.",
    stack: [
      "C++17",
      "ROS 2 Humble",
      "Unitree SDK2",
      "MoveIt2",
      "ONNX Runtime",
      "Isaac Sim",
    ],
    when: "Dec 2025 — present",
    context:
      "Intelligent Systems & Robotics / Micro Manufacturing (ISRMM) Laboratory, TMU",
    blurb:
      "Perception-to-grasp autonomy on a 29-DoF humanoid: find a wheelchair, work out where its push handles sit in 3D, and reach both arms out to take hold of them, with nobody in the loop.",
    figures: [
      { value: "500 Hz", label: "control loop" },
      { value: "29", label: "joints commanded" },
      { value: "2 ms", label: "command interval" },
      { value: "0.81–0.85", label: "detection confidence" },
    ],
    detail: {
      lede: "Get the G1 finding a wheelchair by itself, work out where the push handles sit in real 3D space, then reach both arms out and take hold of them. Nobody in the loop, no coordinates typed in ahead of time.",
      sections: [
        {
          heading: "Four stages per grasp",
          body: [
            "Each stage is its own ROS 2 component, so a single one can be pulled apart without disturbing anything around it. Localization runs off to the side on its own sensors, feeding the control stack rather than the grasp itself.",
            "A camera frame goes in at the top and 29 joint targets come out at the bottom. Every stage runs against Isaac Sim over the same ROS 2 and DDS interfaces the hardware uses, so what gets tested is what ships.",
          ],
          table: {
            head: ["Stage", "What runs", "What comes out"],
            rows: [
              [
                "Perceive",
                "YOLOv8 through ONNX Runtime, in a C++ ROS 2 node",
                "2D boxes and class",
              ],
              [
                "Localize",
                "Depth back-projection and TF2",
                "3D centroid, in metres",
              ],
              [
                "Plan",
                "ManipulationController and MoveIt2, RRT-Connect",
                "Dual-arm joint trajectory",
              ],
              [
                "Act",
                "Skill FSM on a 500 Hz command loop",
                "29 joint targets, every 2 ms",
              ],
            ],
          },
        },
        {
          heading: "Real-time control of the whole robot",
          body: [
            "Everything further up the stack rides on this layer, so it has to be quick and it has to be predictable. The loop runs at 500 Hz: every two milliseconds it pushes position, velocity, torque and gain targets out to all 29 motors over the Unitree SDK2 DDS transport.",
            "Behaviors are pluggable. A polymorphic skill interface sits under a finite state machine, so each behavior is a self-contained module and exactly one of them owns the robot at a time — two subsystems never end up fighting over the same joint. Standing, hold-pose, wave and manipulation are written; adding another means writing a class, nothing more.",
            "Safety is not bolted on afterward. Command queuing is thread-safe, joint limits get checked on everything going out, messages carry checksums, and every run writes a log worth going back through.",
          ],
          figures: [
            {
              src: "/projects/humanoid-control-stack/skill-sim.jpg",
              caption:
                "The G1 running a skill in Isaac Sim. Same ROS 2 and DDS interfaces as the physical robot, so the control stack cannot tell which one it is driving.",
            },
          ],
        },
        {
          heading: "From pixels to a point in metres",
          body: [
            "The trained detector is exported to ONNX and runs under ONNX Runtime inside a C++ ROS 2 node. Python never touches the runtime path.",
            "Color and depth arrive synchronized, with temporal filtering smoothing out flicker on the depth side. Each detection is then back-projected through the calibrated camera intrinsics — pixel plus depth in, position in metres out — and TF2 walks that point through the camera extrinsics into the robot's planning frame, where the motion planner can do something useful with it.",
            "On the wrist-camera frame the robot deploys from, the detector picks up both grips at roughly 0.81 confidence apiece and the wheelchair body at 0.85, with a metric depth attached to each. Two real grasp targets, expressed in the robot's own frame, handed straight to the planner.",
          ],
          figures: [
            {
              src: "/projects/humanoid-control-stack/detection.png",
              caption:
                "Detection on the wrist-camera view at grasping distance. Both handles (class 0) and the wheelchair body (class 1), each labelled with the depth resolved for it in metres.",
            },
            {
              src: "/projects/humanoid-control-stack/depth.png",
              caption:
                "The filtered depth stream. Depth is what turns a flat bounding box into a real position the arms can be planned to.",
            },
          ],
        },
        {
          heading: "Bimanual motion planning",
          body: [
            "Push handles need both hands at once, which makes this a coordinated bimanual problem rather than two arms working separately. MoveIt2 is configured specifically for the G1 through the Setup Assistant: left and right 7-DoF arms as kinematic chains, with a combined group planning both at once and executing through a joint trajectory controller.",
            "RRT-Connect does the planning — bidirectional, collision-checked against the live scene, and quick enough that working with it stays interactive. The C++ ManipulationController, written against the MoveIt2 C++ API, picks up detected centroids, moves them into the planning frame with TF2, synthesizes grasp poses off them, keeps the collision scene current, checks whether the IK is even feasible, then plans and executes.",
            "The planner was exercised on arbitrary reachable targets across both arms in RViz before perception was ever attached, so by the time detections started showing up, that half was known to be solid.",
          ],
          figures: [
            {
              src: "/projects/humanoid-control-stack/planning-rviz.png",
              caption:
                "Dual-arm planning in RViz2. Voxels are the collision scene the planner checks against, and the interactive marker sets the goal pose.",
            },
            {
              src: "/projects/humanoid-control-stack/grasp.jpg",
              caption:
                "Where all of it ends up, seen through the robot's wrist camera: both hands closed on the handles the detector found.",
            },
          ],
        },
        {
          heading: "Knowing where it stands",
          body: [
            "A grasp is only as good as where the robot happens to be standing, so it needs to know its own position and walk itself into a standoff pose in front of whatever it is going after.",
            "FAST-LIO2 handles the LiDAR-inertial stream, fusing Livox MID360 point clouds with IMU data into odometry and a map. The simulated MID360 is built on Isaac Sim's RTX LiDAR sensor, with a relay node adding the intensity fields FAST-LIO2 expects so the SLAM stack takes simulated scans without modification. IMU comes through Isaac Lab's ImuCfg, with the transform tree published to ROS 2 via OmniGraph, and Nav2 commands the base to a specific pose in the map before manipulation starts.",
          ],
          figures: [
            {
              src: "/projects/humanoid-control-stack/lio-map.jpg",
              caption:
                "The FAST-LIO2 map built off the simulated Livox MID360 stream, accumulated point cloud and odometry track together.",
            },
            {
              src: "/projects/humanoid-control-stack/lidar-registered.jpg",
              caption:
                "LiDAR returns registered against the robot in sim, which is how the sensor mounting and transform tree get confirmed.",
            },
          ],
        },
        {
          heading: "Simulation first",
          body: [
            "Calling this a simulation environment undersells it — it is where the project gets built. It started from Unitree's unitree_sim_isaaclab repository and kept getting extended until it publishes everything the physical robot does: RTX LiDAR point clouds, color and depth camera streams, IMU data and the full TF tree, all pushed out of Isaac Sim through OmniGraph ROS 2 nodes.",
            "Camera intrinsics get read from the simulator's own camera info instead of assumed, so back-projection in sim returns the same metric answer hardware does. A forked ROS 2 GUI tool with per-joint sliders and an embedded RViz2 view carries the bring-up and integration work.",
          ],
          figures: [
            {
              src: "/projects/humanoid-control-stack/pointcloud.jpg",
              caption:
                "The same depth data published as a point cloud, viewed in RViz2 next to the LiDAR map.",
            },
          ],
        },
        {
          heading: "Making four stacks agree",
          body: [
            "A vendor SDK, a ROS 2 distribution, a motion planning framework and a simulator each arrive carrying their own assumptions about transport, build and runtime. Unitree SDK2 and ROS 2 Humble ship separate builds of CycloneDDS; getting both loaded into a single process meant working out the library ordering and linkage, then pinning the DDS domain, network interface and loopback config for simulation-only runs.",
            "The MoveIt2 configuration was stood up end to end, Qt platform backend for the Setup Assistant included, plus mesh path resolution in the G1 URDF so the full collision geometry actually makes it into the planning scene.",
          ],
        },
        {
          heading: "Where it stands",
          body: [
            "Everything is built and running against the simulated G1: control stack, perception node, synthetic data pipeline, MoveIt2 configuration, SLAM and navigation. The detector resolves both push handles with a metric depth on the exact wrist-camera view the robot grasps from, and the planner turns out coordinated dual-arm motion to arbitrary reachable targets. The stages are assembled into a live end-to-end demo, detect through execute.",
            "The ManipulationController is where the time goes right now — collision scene, IK feasibility checking, and the plan-and-execute path that closes the last gap between a detected centroid and a commanded motion. After that: more synthetic training data, then bring-up on the physical robot.",
          ],
          figures: [
            {
              src: "/projects/humanoid-control-stack/arm-demo.mp4",
              poster: "/projects/humanoid-control-stack/arm-demo-poster.jpg",
              caption:
                "The end-to-end demo running against the simulated G1: the robot approaching the chair in the Isaac Sim viewport, with the live wrist-camera detections — class, confidence and depth per object — in the window alongside.",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "rocket-avionics",
    title: "Rocket Avionics and Roll Control",
    image: "/projects/rocket-avionics/lead.png",
    imageCaption:
      "The canards bay: decks carrying the flight computer, battery, servos and the canard fins, stacked on standoffs inside the airframe.",
    stack: ["C", "C++", "STM32F446", "FreeRTOS", "Eigen", "FatFs"],
    when: "Sep 2024 — present",
    context: "MetRocketry Design Team",
    with: "Ranvir Singh",
    blurb:
      "FreeRTOS flight software for a two-stage rocket: a quaternion EKF and an altitude Kalman filter feeding a PID roll controller that drives canard fins, with the board deciding for itself when to bring them live.",
    figures: [
      { value: "10 ms", label: "actuator latency" },
      { value: "6", label: "flight states" },
      { value: "7", label: "RTOS tasks" },
    ],
    repo: "https://github.com/Ryerson-Rocketry/Canards-Software",
    detail: {
      lede: "A flight computer that keeps a rocket from spinning. Partway up, the board decides on its own that the moment has come, powers the canard fins and starts actively cancelling the roll — knowing which way it is pointing, how high it is and how fast it is going, all estimated on board in real time.",
      sections: [
        {
          heading: "The control cycle",
          body: [
            "Four stages run per cycle: sense, estimate, control, actuate. Sensors go in at the top and canard deflection comes out at the bottom.",
            "Logging and telemetry hang off the state estimate rather than sitting inside the loop, so nothing downstream can stall the part that is actually flying the rocket. A slow SD write cannot delay a fin command.",
            "FreeRTOS runs on an STM32F446, generated out of CubeMX and built with CMake and Ninja. The attitude filter is C++ with Eigen, bridged into the C tasks, and logging goes through FatFs over SDIO.",
          ],
          figures: [
            {
              src: "/projects/rocket-avionics/canard-bay-3.png",
              caption:
                "The bay in section. Flight computer on the third deck, battery above it, and the canard shafts and servo linkage on the bottom deck.",
              portrait: true,
            },
          ],
        },
        {
          heading: "The flight state machine",
          body: [
            "The board tracks the flight on its own, using accelerometer thresholds, timers and its own velocity estimate, and moves through six states: PAD → BOOSTER_BURNOUT → SEPARATION → SUSTAINER_IGNITION → CANARDS_ACTIVATE → DESCENT.",
            "It detects liftoff, booster burnout, stage separation and sustainer ignition, brings the canards live for exactly the window they are needed in, then recognises descent and shuts them down again. The servo power switch is cut in every state except CANARDS_ACTIVATE, so the highest-current rail on the board is only ever energised when the fins are actually flying.",
          ],
          figures: [
            {
              src: "/projects/rocket-avionics/canard-bay-1.png",
              caption:
                "The fins the state machine brings live. Canards on the lower deck, driven off the servo and linkage directly beneath the flight computer.",
              portrait: true,
            },
          ],
        },
        {
          heading: "The task set",
          body: [
            "Each task pre-empts and runs the moment its input is ready. The watchdog is gated behind a heartbeat that polls every task, so a stalled estimator resets the board instead of flying it on a frozen state.",
          ],
          table: {
            head: ["Task", "What it does"],
            rows: [
              [
                "readSensor",
                "Reads the IMU, magnetometer and barometer, and low-pass filters them.",
              ],
              [
                "launchDet",
                "Runs the flight state machine and tells everything downstream.",
              ],
              ["oriEst", "Quaternion EKF for roll, pitch, yaw and tilt."],
              [
                "altEst",
                "Kalman filter fusing barometer and accelerometer for altitude and vertical velocity.",
              ],
              ["control", "PID roll controller driving the canard servos."],
              [
                "dataStore",
                "Snapshots telemetry and writes CSV rows to the SD card.",
              ],
              [
                "heartbeat",
                "Refreshes the watchdog, but only once every flight task reports healthy.",
              ],
            ],
          },
        },
        {
          heading: "Estimation and control",
          body: [
            "Attitude comes from a quaternion EKF written in C++ with Eigen. Altitude and vertical velocity come from a separate Kalman filter fusing the barometer with the accelerometer. Roll is rotation about the long axis of the rocket, which is the estimator's yaw, and the units are pinned down across the whole codebase: Pa, mg, m, m/s, degrees.",
            "The roll controller is PID, and it drives the fins through an aerodynamic force-to-deflection model that corrects for airspeed and air density. The same control effort produces the same roll authority on the pad and at altitude, which is what lets one set of gains work across the whole flight.",
          ],
          figures: [
            {
              src: "/projects/rocket-avionics/canard-bay-2.png",
              caption:
                "The deck stack the controller acts through: servo horn and pushrod on the bottom deck, turning a commanded deflection angle into fin rotation.",
              portrait: true,
            },
          ],
        },
        {
          heading: "Bus architecture",
          body: [
            "The IMU gets read every control cycle and feeds the attitude estimator directly. The GPS does long UBX transactions. They sit on separate buses with separate mutexes, so the attitude estimator can never end up blocked behind a navigation transfer and the control path always runs on time.",
          ],
          table: {
            head: ["Bus", "Device", "What it carries"],
            rows: [
              [
                "SPI1",
                "LSM6DSO32 IMU",
                "Gyro and accelerometer. Feeds the EKF; the highest-priority traffic on the board.",
              ],
              [
                "SPI1",
                "RFM69HCW radio",
                "Telemetry downlink. Wired and driven, not switched on yet.",
              ],
              [
                "SPI2",
                "MS5611 barometer",
                "Altitude and vertical velocity for the Kalman filter.",
              ],
              [
                "SPI2",
                "u-blox NEO-M9N GPS",
                "Position and velocity over UBX. Driver written, not enabled in flight builds yet.",
              ],
              [
                "I2C1",
                "MMC5983MA magnetometer",
                "Heading reference and yaw correction.",
              ],
              [
                "SDIO",
                "microSD card, 4-bit",
                "Flight logging through FatFs, on DMA.",
              ],
              [
                "TIM3",
                "Two servo channels",
                "Canard actuation, live only during CANARDS_ACTIVATE.",
              ],
            ],
          },
        },
        {
          heading: "Where it stands",
          body: [
            "The board is built and the firmware flies. Sensor drivers, the attitude EKF, the altitude Kalman filter, launch detection and the flight state machine, PID roll control with the aerodynamic model, and SD logging are all done and exercised. Flight logs have been pulled back off the card and gone through against what the estimator thought was happening at the time.",
            "GPS and radio are wired and driven; turning both on in flight builds is next. A new flight computer is in design for December, carrying these lessons into it — SDIO on a single package edge this time, and controlled-impedance routing planned out from the stackup at the start. The next build cycle covers roll canards, airbrakes and a live video downlink.",
          ],
        },
      ],
    },
  },
  {
    slug: "flight-computer-pcb",
    title: "Flight Computer PCB",
    image: "/projects/flight-computer-pcb/lead.png",
    imageCaption:
      "The rendered KiCad model of the board. MCU in the middle, GPS module and antenna port bottom left, USB-C and servo power along the top. The radio module, an Adafruit RFM69HCW, is not shown here; it sits on the header at the right.",
    stack: ["KiCad", "STM32F446", "u-blox NEO-M9N", "RFM69HCW"],
    when: "2025 — 2026",
    context: "MetRocketry Design Team",
    with: "Ranvir Singh — shared avionics design work",
    blurb:
      "A four-layer flight computer laid out in KiCad, carrying an IMU, barometer, magnetometer and GPS, with a 50 Ω impedance-matched RF feed and a length-matched SDIO bus to microSD.",
    figures: [
      { value: "4", label: "layers" },
      { value: "50 ± 5 Ω", label: "RF feed" },
      { value: "2.5 mm", label: "SDIO length match" },
    ],
    detail: {
      lede: "The board the flight software runs on: four layers on a 1.6 mm stackup, MCU in the middle, GPS module and antenna port bottom left, USB-C and servo power along the top, and the radio on a header at the right.",
      sections: [
        {
          heading: "The schematic",
          body: [
            "Four layers, with dedicated power and ground planes in the middle rather than copper poured between signals. A continuous reference plane under every signal layer keeps return currents short and predictable, which is the cheapest EMI mitigation available on a board this dense.",
            "The sensor set is split across three buses so the fast inertial reads never queue behind a slow transfer, and every exposed connector gets its own protection at the pin.",
          ],
          figures: [
            {
              src: "/projects/flight-computer-pcb/schematic.png",
              caption:
                "The full sheet: MCU and oscillator, the sensor cluster, GPS front end, SD card interface, power input stage and the servo high-side switch.",
            },
          ],
        },
        {
          heading: "Why these parts",
          body: [
            "The STM32F446RE was picked over an Arduino-class board for control and for visibility. Timers, interrupts, the data lines and DMA all get configured directly, and serial-wire debug gives breakpoints and live register inspection rather than print statements — which matters when the bug only shows up under flight timing. The large user base meant there was reference material whenever something did not work.",
            "Four layers rather than two, in a signal / ground / power / signal stackup, so a continuous ground reference sits under every sensor trace. That plane is what keeps EMI and crosstalk off a noise-sensitive IMU and barometer, and the extra fabrication cost is simply the price of having it.",
            "The servos run anywhere from 6 to 8.2 V. An early iteration used a buck-boost converter to reach 8.2 V for the extra torque, but running straight off the 7.4 V a 2S li-ion pack already provides gave adequate torque without the converter, so the converter came out.",
            "An RTOS rather than a bare-metal super-loop, to enforce deterministic timing across concurrent tasks and to make adding or removing a feature a local change instead of a rework of the whole schedule.",
          ],
        },
        {
          heading: "50 Ω to the antenna",
          body: [
            "The u-blox NEO-M9N needs a 50 Ω feed. So does the U.FL connector and the coax running out to the antenna, so the trace between them had to be 50 Ω too.",
            "The geometry was worked out in KiCad's PCB Calculator, under Transmission Lines. The trace has ground poured either side of it and a ground plane underneath, so it was solved as a coplanar waveguide with ground rather than a plain microstrip. These are the values that went in, and where each one came from.",
          ],
          table: {
            head: ["Field", "Value", "Where it came from"],
            rows: [
              [
                "Er",
                "4.4",
                "JLCPCB's prepreg table for the 7628 layer between L1 and L2.",
              ],
              [
                "H",
                "0.2 mm",
                "The L1-to-L2 dielectric height on the four-layer 1.6 mm stackup.",
              ],
              ["T", "0.035 mm", "1 oz outer copper, which is what was ordered."],
              [
                "Frequency",
                "1.575 GHz",
                "GPS L1, so the calculator applies its dispersion correction.",
              ],
              ["Z0", "50 Ω", "What the NEO-M9N's RF input is designed for."],
            ],
          },
          figures: [
            {
              src: "/projects/flight-computer-pcb/sch-gps.png",
              caption:
                "GPS front end, SD card interface, servo high-side switch and the 7.4 V input.",
            },
          ],
        },
        {
          heading: "The result",
          body: [
            "Synthesize gives back the two numbers that were actually needed: how wide to draw the trace, and how far to hold the ground pour off it. Measuring what had really been routed and typing it back in for Analyze solves the other direction, and reports the impedance of the trace as drawn.",
            "A trace roughly 0.30 to 0.33 mm wide with a 0.25 mm gap to the ground pour either side. Running the routed geometry back through in Analyze mode puts it inside 50 ± 5 Ω, within the fabricator's tolerance. The feed has no vias and no stubs, an unbroken ground plane underneath, stitching vias every couple of millimetres along it, and 45° turns instead of square corners.",
          ],
        },
        {
          heading: "SDIO length matching",
          body: [
            "SDIO is the only source-synchronous parallel bus on the board. Clock, command and four data lines all get sampled against the same clock edge, so all six were length matched to within 2.5 mm of each other, on the same layer over the same reference plane, with the clock routed centrally in the group.",
            "The constraint nobody expected came from reading the package pinout instead of the netlist. The SDIO signals do not all leave the chip on the same side: clock, command and two data lines come out the north edge, the other two come out the east. Two of the six matched nets have to go around a corner of the package before they even start heading for the socket, which builds a mismatch in before any routing happens. The socket was placed so both groups converge.",
          ],
          figures: [
            {
              src: "/projects/flight-computer-pcb/routed.png",
              caption:
                "The routed board. Power and servo switching along the top, MCU and SD in the middle, and the GPS module pushed off into the bottom-left corner on its own.",
            },
            {
              src: "/projects/flight-computer-pcb/pinout.png",
              caption:
                "Pin allocation on the LQFP64. Which side of the chip a signal comes out of ended up driving placement more than the schematic did.",
            },
          ],
        },
        {
          heading: "The oscillator and the GPS band",
          body: [
            "The same exercise turned up a second constraint. The oscillator pins come out the west edge — the same side the GPS receiver wants to sit on — and the oscillator's harmonics land in the GPS band.",
            "The oscillator went at the far end of the west edge from the antenna port, with stitched ground poured between them.",
          ],
          figures: [
            {
              src: "/projects/flight-computer-pcb/sch-mcu.png",
              caption:
                "MCU sheet, oscillator, barometer and the LoRa interface.",
            },
          ],
        },
        {
          heading: "Power",
          body: [
            "Two inputs, seamless changeover. USB-C with the CC pull-downs that make a source hand over power, plus a separate battery input taking 3.7 to 7.4 V through a Schottky and a TVS, with a TPS2121 priority mux swapping between them. The second input exists because competition rules require the tracking element to be powered independently.",
            "A low-noise 3.3 V rail, from a TL1963A linear regulator rather than a switcher, so there are no switching harmonics landing in the GPS band. It gets copper area and thermal vias, and sits well away from the barometer.",
            "The servo rail is an island. A TVS clamps the spike from unplugging a loaded servo, and a VN5E160 high-side switch gates the rail under firmware control. It is poured as its own island at one board edge so its return current never crosses the sensor or RF ground. Everything exposed — the GPIO header, the UART header, the USB pair and the SD interface — gets ESD protection placed right at the connector.",
          ],
          figures: [
            {
              src: "/projects/flight-computer-pcb/sch-power.png",
              caption:
                "The input stage: USB-C with ESD protection, the battery OR-ing diode, the power mux and the 3.3 V regulator, with the SWD header alongside.",
            },
          ],
        },
        {
          heading: "What made it hard",
          body: [
            "Mixed-signal noise was the recurring one. The servo rail puts switching noise straight into the IMU if it shares a return path, which is why the ground plane is split at the power entry, the servo driver is ringed with stitching vias, and the sensor lines are routed away from the high-current traces.",
            "The other was fitting everything inside the control-loop deadline. Polling sensors, running the estimator and logging to SD all compete for the same budget, so priority is assigned rather than left to chance: sensor polling and actuator commands sit at the top, and SD logging is deferred to a low-priority task behind a ring buffer so a slow write can never block the loop.",
          ],
        },
        {
          heading: "Bring-up and what's next",
          body: [
            "The board is built and running, brought up over SWD with an ST-Link. A new flight computer is in design for December: SDIO on a single package edge this time, and controlled-impedance routing planned out from the stackup at the start.",
          ],
          figures: [
            {
              src: "/projects/flight-computer-pcb/bringup.jpg",
              caption:
                "The board during bring-up, wired to an ST-Link for SWD programming and debugging. The overlay shows the debug header pinout being wired against.",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "synthetic-grasp-data",
    title: "Synthetic Data Pipeline for Grasp Detection",
    image: "/projects/synthetic-grasp-data/lead.png",
    imageCaption:
      "One generated frame: object pose, surface materials, lighting and camera placement all randomized, with the annotation written out alongside it.",
    stack: ["Isaac Sim", "Omniverse Replicator", "YOLOv8", "Python"],
    when: "2026",
    context:
      "Intelligent Systems & Robotics / Micro Manufacturing (ISRMM) Laboratory, TMU",
    blurb:
      "Nobody has published a dataset of wheelchair push handles shot from a humanoid's point of view, so this generates one — domain-randomized scenes in Isaac Sim, annotated straight into YOLOv8 format.",
    figures: [
      { value: "2,000+", label: "images generated" },
      { value: "2", label: "annotated classes" },
      { value: "0.887 u", label: "handle separation" },
    ],
    detail: {
      lede: "Labelling grasp data by hand does not scale, and no public dataset shows wheelchair push handles from a humanoid's point of view. So the data gets generated instead — randomized scenes in Isaac Sim, rendered and annotated straight into a format a detector can train on.",
      sections: [
        {
          heading: "Randomising the scene",
          body: [
            "Omniverse Replicator inside Isaac Sim does the generating. It randomizes object pose, surface materials, lighting through dome-light HDRI environments and camera placement, shooting from top-down and perspective angles both.",
            "A custom writer dumps annotations straight into YOLOv8 format across two classes, handle and wheelchair, so a generated set is ready to train against with no intermediate conversion and no manual pass. Two thousand plus images so far.",
          ],
        },
        {
          heading: "Camera placement out of the target's geometry",
          body: [
            "Arm's length is the range the robot actually grasps from, and at that distance the handles fill a good chunk of the wrist camera's view. So the close-range half of the pipeline is built around that one viewpoint, pulling camera placement out of the target's geometry instead of eyeballing it.",
            "The wheelchair USD is read directly for the real numbers: two handle prims, 0.185 units apiece, roughly 0.887 units apart. Those figures anchor every close-range camera, not the object's overall bounding box. Cameras aim at the midpoint between the handles — the spot the robot goes for — so handles land centred and full-size in every frame that comes out.",
            "Standoff distance scales off the target too. Camera distances are multiples of that 0.887-unit separation, which turns handle size in the training images into something set deliberately rather than something that just happens. Viewpoints get sampled from a horizontal wedge on the handle side of the chair, matching the way the robot actually walks up to it.",
          ],
        },
        {
          heading: "Checking the data before spending an epoch on it",
          body: [
            "The pipeline is instrumented to report bounding-box scale statistics across the whole generated set. That makes it possible to check training data against the box sizes the deployment camera actually produces before spending a single epoch on it.",
            "Material randomization got wider along the way: a plain white and grey pass alongside the wood and coloured-handle pass already there, closer to the finishes real chairs come in.",
          ],
        },
        {
          heading: "What it feeds",
          body: [
            "The trained detector is exported to ONNX and runs under ONNX Runtime inside a C++ ROS 2 node, with Python kept out of the runtime path entirely.",
            "On the wrist-camera frame the robot deploys from, it picks up both grips at roughly 0.81 confidence apiece and the wheelchair body at 0.85, each with a metric depth attached — two real grasp targets in the robot's own frame, handed straight to the planner.",
          ],
          figures: [
            {
              src: "/projects/humanoid-control-stack/detection.png",
              caption:
                "What the generated data buys: both handles and the wheelchair body detected on the wrist-camera view, each with the depth resolved for it in metres.",
            },
          ],
        },
      ],
    },
  },
];

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
