import carbonFoamImg from "../assets/images/blog_carbon_foam_1794598545679.jpg";
import edgeAiImg from "../assets/images/blog_edge_ai_1794598535242.jpg";
import waterTechImg from "../assets/images/blog_water_tech_1794598536344.jpg";
import metalFoamImg from "../assets/images/blog_metal_foam_1794598535039.jpg";
import autonomousRoverImg from "../assets/images/blog_autonomous_rover_1794598535438.jpg";

export type BlogDepartment = "CSE (AIML)" | "CO" | "ECE" | "ME" | "ES&H";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  callout?: string;
}

export interface BlogArticle {
  slug: string;
  issueMonth: string;
  theme: string;
  isBestSubmission?: boolean;
  title: string;
  subtitle: string;
  department: BlogDepartment;
  publishedDate: string;
  readTime: string;
  authorName: string;
  authorInitials: string;
  authorBranchSem: string;
  authorBio: string;
  authorLink?: string;
  coverImage: string;
  coverCaption: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  references: string[];
  tags: string[];
}

export interface StudentSubmission {
  id: string;
  authorName: string;
  branchSem: string;
  email: string;
  profileUrl?: string;
  title: string;
  subtitle: string;
  abstract: string;
  body: string;
  visualNotes: string;
  submittedAt: string;
  targetTheme: string;
}

export interface CyclePhaseInfo {
  currentTheme: string;
  issueTarget: string;
  phaseLabel: string;
  phaseDetail: string;
  activeStep: 1 | 2 | 3;
  themeAnnounceDate: string;
  submissionCloseDate: string;
  publishDate: string;
}

export function getCycleInfo(date: Date = new Date()): CyclePhaseInfo {
  const day = date.getDate();
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const monthIdx = date.getMonth();
  const year = date.getFullYear();
  const nextMonthIdx = (monthIdx + 1) % 12;
  const nextMonthYear = monthIdx === 11 ? year + 1 : year;
  const lastDayOfMonth = new Date(year, monthIdx + 1, 0).getDate();

  const currentMonth = monthNames[monthIdx];
  const nextMonth = monthNames[nextMonthIdx];

  if (day >= 15) {
    const daysLeft = lastDayOfMonth - day;
    return {
      currentTheme: "Edge AI & Sustainable Smart Systems",
      issueTarget: `${nextMonth} ${nextMonthYear} Issue`,
      phaseLabel:
        daysLeft === 0
          ? `Final Day · Closes Tonight (${lastDayOfMonth} ${currentMonth})`
          : `Submissions Open · ${daysLeft} Day${daysLeft === 1 ? "" : "s"} Left`,
      phaseDetail: `Submit your manuscript aligned with this month's theme before midnight on ${lastDayOfMonth} ${currentMonth}.`,
      activeStep: 2,
      themeAnnounceDate: `15 ${currentMonth}`,
      submissionCloseDate: `${lastDayOfMonth} ${currentMonth}`,
      publishDate: `05 ${nextMonth}`,
    };
  }

  if (day >= 1 && day <= 4) {
    return {
      currentTheme: "Edge AI & Sustainable Smart Systems",
      issueTarget: `${currentMonth} ${year} Issue`,
      phaseLabel: `Under Editorial Review · Publishing 05 ${currentMonth}`,
      phaseDetail: `Our faculty and student editorial panel is finalizing peer reviews for the 05 ${currentMonth} release.`,
      activeStep: 3,
      themeAnnounceDate: `15 Previous Month`,
      submissionCloseDate: `Month End`,
      publishDate: `05 ${currentMonth}`,
    };
  }

  return {
    currentTheme: "Advanced Light Materials & Green Energy",
    issueTarget: `${currentMonth} ${year} Issue`,
    phaseLabel: `Issue Live · Next Theme Drops 15 ${currentMonth}`,
    phaseDetail: `Explore the 05 ${currentMonth} issue below while preparing ideas for the next theme announcement on 15 ${currentMonth}.`,
    activeStep: 1,
    themeAnnounceDate: `15 ${currentMonth}`,
    submissionCloseDate: `${lastDayOfMonth} ${currentMonth}`,
    publishDate: `05 ${nextMonth}`,
  };
}

export const publishedBlogs: BlogArticle[] = [
  {
    slug: "porous-carbon-graphene-foams-supercapacitors",
    issueMonth: "November 2026",
    theme: "Advanced Light Materials & Green Energy",
    isBestSubmission: true,
    title:
      "Porous Carbon & Graphene Foams: Unlocking Next-Gen Supercapacitors",
    subtitle:
      "How 3D interconnected cellular scaffolds bridge the energy-density gap between conventional capacitors and lithium batteries.",
    department: "ECE",
    publishedDate: "05 November 2026",
    readTime: "6 min read",
    authorName: "Lavitra Satam",
    authorInitials: "LS",
    authorBranchSem: "TE-ECE · Sem V",
    authorBio:
      "Third-year Electronics & Communication Engineering scholar exploring energy storage materials, embedded telemetry, and solid-state power systems.",
    coverImage: carbonFoamImg,
    coverCaption:
      "Fig. 1 — Interconnected three-dimensional cellular struts inside a high-porosity carbon-graphene foam scaffold.",
    keyTakeaways: [
      "Open-pore carbon foams achieve 72–90% porosity with bulk electrical conductivity up to 40 S/cm, rising to 200 S/cm when impregnated with 10% graphene.",
      "Three-dimensional interconnected pores shorten ion-diffusion paths, enabling rapid charge-discharge cycles without structural degradation.",
      "In-situ graphene impregnation inside polymer-templated carbon frames provides a scalable pathway for lightweight EV and grid-buffering supercapacitors.",
    ],
    sections: [
      {
        heading: "Why Conventional Electrodes Hit a Bottleneck",
        paragraphs: [
          "Modern electric mobility and renewable microgrids require energy buffers that deliver high power surges within seconds while surviving hundreds of thousands of cycles. Traditional activated-carbon slurry electrodes rely on binders that block micro-pores and increase internal equivalent series resistance (ESR).",
          "Three-dimensional porous carbon foams eliminate binder dead-weight by forming a continuous, monolithic conductive skeleton. Synthesized from polymer foam templates infused with thermosetting resin precursors, these structures combine extreme lightness (0.2–0.6 g/cc) with thermal stability across harsh operating environments.",
        ],
      },
      {
        heading: "The Graphene Impregnation Advantage",
        paragraphs: [
          "Pure carbon foam already delivers balanced mechanical stiffness (2–6 MPa compressive strength) and high permeability. However, introducing high-purity graphene in-situ within the carbon matrix transforms charge transport across the cell walls.",
          "At 10% graphene loading, bulk electrical conductivity jumps to 200 S/cm while maintaining over 81% porosity. Because electrolyte ions move freely through macropores into graphene-lined mesopores, electrode capacitance remains stable even at high scan rates.",
        ],
        callout:
          "By unifying structural integrity and 200 S/cm conductivity in a 0.32 g/cc scaffold, graphene-impregnated carbon foams act simultaneously as current collector and active electrode.",
      },
      {
        heading: "Campus Lab Perspectives at TSEC",
        paragraphs: [
          "With the establishment of the TSEC–Nordische Advanced Research and Technology Development Centre, undergraduate teams can now study porosity control, BET surface area characterization, and cyclic voltammetry directly on campus.",
          "Upcoming student projects will focus on pairing these lightweight carbon scaffolds with non-lithium, cobalt-free electrolytes—bringing sustainable, locally manufacturable energy storage closer to industrial deployment.",
        ],
      },
    ],
    references: [
      "TSEC–Nordische Advance Light Material Lab Technical Dossier (Annexure 1: Carbon & Graphene Foam Specifications).",
      "Wang, Y. et al., Three-dimensional graphene-carbon foam composites for high-rate electrochemical capacitors, Journal of Materials Chemistry A.",
      "Chmiola, J. et al., Monolithic carbide-derived carbon films for micro-supercapacitors, Science.",
    ],
    tags: ["Carbon Foam", "Graphene", "Supercapacitors", "Energy Storage"],
  },
  {
    slug: "quantized-vision-transformers-edge-microcontrollers",
    issueMonth: "November 2026",
    theme: "Edge AI & Sustainable Smart Systems",
    isBestSubmission: true,
    title:
      "Deploying Quantized Vision Transformers on Edge Microcontrollers",
    subtitle:
      "Practical INT8 quantization and attention-head pruning techniques to run real-time defect inspection under a 512 KB SRAM ceiling.",
    department: "CSE (AIML)",
    publishedDate: "05 November 2026",
    readTime: "7 min read",
    authorName: "Manthan Singh",
    authorInitials: "MS",
    authorBranchSem: "SE-AIML B · Sem III",
    authorBio:
      "Second-year CSE (AI & ML) student researching TinyML model compression, real-time computer vision, and low-power edge inference.",
    coverImage: edgeAiImg,
    coverCaption:
      "Fig. 1 — Embedded vision microcontroller test bench instrumented with logic probing for inference latency profiling.",
    keyTakeaways: [
      "Post-training static INT8 quantization shrinks transformer weight footprints by nearly 4x with less than 1.4% top-1 accuracy drop on industrial defect datasets.",
      "Replacing quadratic softmax self-attention with linear token-mixing blocks reduces peak activation RAM enough to fit within Cortex-M7 SRAM.",
      "Benchmarking real wall-clock latency with hardware timers uncovers memory-transfer stalls that FLOP counts alone miss.",
    ],
    sections: [
      {
        heading: "Moving Vision Inference Out of the Cloud",
        paragraphs: [
          "Streaming raw 1080p video feeds to remote GPU servers wastes bandwidth, introduces unpredictable latency, and raises privacy concerns. For campus smart-grid monitoring and automated PCB inspection, inference belongs directly on the sensor node.",
          "While lightweight Convolutional Neural Networks (MobileNetV2, MCUNet) have long dominated TinyML, Vision Transformers (ViTs) offer superior global context modeling—provided we tame their quadratic memory appetite.",
        ],
      },
      {
        heading: "Compression Strategy: Pruning + INT8 Calibration",
        paragraphs: [
          "Starting from a compact hybrid stem (two depthwise-separable convolutional layers followed by four shallow transformer blocks), we pruned low-saliency attention heads using magnitude-aware sensitivity scoring across a 200-image calibration split.",
          "Quantizing weights and activations symmetrically to INT8 allowed CMSIS-NN SIMD intrinsics to execute four multiply-accumulate operations per cycle, dropping single-frame latency from 410 ms to 78 ms.",
        ],
        callout:
          "Measuring SRAM arena fragmentation matters just as much as parameter count: fusing LayerNorm scales directly into preceding linear projections shaved 64 KB off peak tensor memory.",
      },
      {
        heading: "Next Steps for Undergraduate TinyML Teams",
        paragraphs: [
          "Students looking to experiment can start by exporting ONNX graphs from PyTorch, running representative-dataset calibration in TFLite Micro, and logging cycle counters over UART.",
        ],
      },
    ],
    references: [
      "Lin, J. et al., MCUNet: Tiny Deep Learning on IoT Devices, NeurIPS.",
      "Mehta, S. & Rastegari, M., MobileViT: Light-weight, General-purpose, and Mobile-friendly Vision Transformer.",
      "ARM CMSIS-NN Software Library Documentation for Cortex-M Processors.",
    ],
    tags: ["TinyML", "Quantization", "Vision Transformers", "Edge AI"],
  },
  {
    slug: "closed-cell-aluminium-foam-ev-impact-safety",
    issueMonth: "November 2026",
    theme: "Advanced Light Materials & Green Energy",
    title:
      "Impact Energy Absorption in Closed-Cell Aluminium Metal Foams",
    subtitle:
      "Evaluating plateau stress behavior and lightweight crashworthiness for electric vehicle battery enclosures.",
    department: "ME",
    publishedDate: "05 November 2026",
    readTime: "5 min read",
    authorName: "Yash Verma",
    authorInitials: "YV",
    authorBranchSem: "TE-ME · Sem V",
    authorBio:
      "Third-year Mechanical Engineering student focused on lightweight structural alloys, crashworthiness simulation, and thermal management.",
    coverImage: metalFoamImg,
    coverCaption:
      "Fig. 1 — Cellular aluminium foam block exhibiting uniform pore wall geometry ideal for isotropic load dissipation.",
    keyTakeaways: [
      "Closed-cell aluminium foams trap 70–92% void volume while maintaining compressive strengths between 2 and 20 MPa.",
      "A long, flat stress-strain plateau converts sudden impact kinetic energy into controlled plastic cell-wall buckling.",
      "Dual structural-thermal performance protects EV battery packs from both mechanical puncture and thermal runaway propagation.",
    ],
    sections: [
      {
        heading: "Protecting Heavy EV Battery Packs Without Weight Penalties",
        paragraphs: [
          "Electric vehicles carry high-energy-density battery modules beneath the cabin floor, making underbody side-pole and debris impact protection critical. Solid steel armor adds mass that directly cuts driving range.",
          "Closed-cell aluminium foams manufactured via molten-metal foaming agents or powder metallurgy sintering provide an extraordinary stiffness-to-weight ratio alongside 1.8–14 MJ/mm³ energy absorption.",
        ],
      },
      {
        heading: "The Mechanics of Plateau Compression",
        paragraphs: [
          "Unlike brittle ceramics that shatter or solid metals that transmit shock waves straight into passenger frames, metallic foams deform progressively row by row at nearly constant plateau stress up to 60–70% strain.",
          "Simultaneously, their low thermal conductivity (2.2–15 W/m·K) creates an insulating barrier around battery cells, delaying heat spread during fault events.",
        ],
      },
    ],
    references: [
      "Gibson, L. J. & Ashby, M. F., Cellular Solids: Structure and Properties, Cambridge University Press.",
      "TSEC–Nordische Advance Light Material Lab Specifications (Closed Cell Aluminium Metal Foam).",
    ],
    tags: ["Aluminium Foam", "EV Safety", "Crashworthiness", "Mechanical"],
  },
  {
    slug: "solar-membrane-desalination-heavy-metal-filtration",
    issueMonth: "October 2026",
    theme: "Clean Water & Environmental Engineering",
    isBestSubmission: true,
    title:
      "Solar-Driven Membrane Desalination & Heavy-Metal Absorption",
    subtitle:
      "Combining porous carbon absorbents with low-pressure thermal membrane distillation for decentralized clean drinking water.",
    department: "ES&H",
    publishedDate: "05 October 2026",
    readTime: "6 min read",
    authorName: "Ashish Lakhani",
    authorInitials: "AL",
    authorBranchSem: "SE-AIML A · Sem III",
    authorBio:
      "Second-year student passionate about environmental sustainability, materials modeling, and applied clean-water engineering.",
    coverImage: waterTechImg,
    coverCaption:
      "Fig. 1 — Benchtop membrane filtration and desalination column configured for flux and rejection testing.",
    keyTakeaways: [
      "Coupling solar thermal pre-heating with hydrophobic membranes enables brine separation without grid-scale high-pressure pumps.",
      "Open-pore carbon absorbents effectively trap dissolved heavy metals in industrial wastewater pre-treatment stages.",
      "Modular decentralized units offer practical resilience for coastal and semi-arid communities.",
    ],
    sections: [
      {
        heading: "Beyond Reverse Osmosis: Low-Pressure Separation",
        paragraphs: [
          "Conventional reverse osmosis (RO) plants demand 50–70 bar operating pressures and frequent membrane replacement when treating high-salinity or heavy-metal-laden industrial effluents.",
          "Membrane distillation driven by low-grade solar heat uses a vapor-pressure gradient rather than hydraulic force, allowing compact units to operate cleanly off-grid.",
        ],
      },
      {
        heading: "Pre-Treatment Using Porous Carbon Scaffolds",
        paragraphs: [
          "Before water enters the membrane module, passing effluent through chemically inert, high-permeability carbon foam cartridges adsorbs trace heavy metals and organic particulates—doubling membrane lifespan between cleanings.",
        ],
        callout:
          "Decentralized clean-water hardware succeeds when materials resist biofouling and operate on ambient renewable heat.",
      },
    ],
    references: [
      "Alkhudhiri, A. et al., Membrane distillation: A comprehensive review, Desalination.",
      "Nordische Energy Systems Technical Brief: Carbon Foam Liquid Absorbents for Wastewater Treatment.",
    ],
    tags: ["Desalination", "Clean Water", "Carbon Absorbents", "Sustainability"],
  },
  {
    slug: "sensor-fusion-low-latency-telemetry-campus-rovers",
    issueMonth: "October 2026",
    theme: "Robotics & Autonomous Systems",
    title:
      "Sensor Fusion & Low-Latency Telemetry for Inspection Rovers",
    subtitle:
      "Integrating 2D LiDAR, wheel odometry, and IMU data inside an Extended Kalman Filter for GPS-denied indoor navigation.",
    department: "CO",
    publishedDate: "05 October 2026",
    readTime: "5 min read",
    authorName: "Swapnil Maurya",
    authorInitials: "SM",
    authorBranchSem: "TE-CO · Sem V",
    authorBio:
      "President of the TSEC R&D Cell Student Committee and third-year Computer Engineering student working on robotics middleware and full-stack telemetry.",
    coverImage: autonomousRoverImg,
    coverCaption:
      "Fig. 1 — Student-built autonomous inspection rover platform equipped with LiDAR and multi-channel sensor bus.",
    keyTakeaways: [
      "Fusing high-frequency IMU orientation with wheel encoder ticks eliminates slip-induced drift during sharp corridor turns.",
      "Downsampling 2D LiDAR point clouds before scan matching keeps ROS 2 localization CPU utilization below 30%.",
      "Structured telemetry packets over WebSockets allow live operator override without saturating campus Wi-Fi.",
    ],
    sections: [
      {
        heading: "Why Single-Sensor Odometry Fails Indoors",
        paragraphs: [
          "Wheel encoders alone accumulate fatal heading errors the moment a rover hits tiled corridor seams or dusty workshop floors. Conversely, raw LiDAR scan matching struggles in long, featureless hallways.",
          "An Extended Kalman Filter (EKF) running at 50 Hz blends short-term IMU angular velocity with wheel displacement, giving scan-matching algorithms an accurate prior pose every frame.",
        ],
      },
      {
        heading: "Designing Deterministic Operator Telemetry",
        paragraphs: [
          "Rather than streaming raw camera bitmaps continuously, sending compressed occupancy diffs alongside battery voltage, motor current, and EKF covariance ensures operators retain situational awareness at sub-100 ms latency.",
        ],
      },
    ],
    references: [
      "Thrun, S., Burgard, W., & Fox, D., Probabilistic Robotics, MIT Press.",
      "ROS 2 Navigation2 (Nav2) & robot_localization EKF Architecture Guide.",
    ],
    tags: ["Robotics", "Sensor Fusion", "ROS 2", "Telemetry"],
  },
];
