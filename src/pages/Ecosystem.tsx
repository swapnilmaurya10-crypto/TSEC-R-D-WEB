import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Handshake,
  ShieldCheck,
  Building2,
  Calendar,
  MapPin,
  Award,
  CheckCircle2,
  Layers,
  BatteryCharging,
  Zap,
  Users,
  Camera,
  Eye,
  X,
  Factory,
} from "lucide-react";
import { TsecLogo } from "../logos";

interface CentrePhoto {
  src: string;
  title: string;
  caption: string;
  spanClass: string;
}

const centrePhotos: CentrePhoto[] = [
  {
    src: "/assets/aistudio/IMG_20261025_172640.jpg_5d13bfc2.jpeg",
    title: "TSEC – Nordische Advance Research & Technology Development Centre",
    caption:
      "Main facade featuring the joint TSEC × NES emblem and five core research pillars.",
    spanClass: "lg:col-span-5",
  },
  {
    src: "/assets/aistudio/IMG_20261026_170202.jpg_b93a7b14.jpeg",
    title: "Inside the NES Research & Development Centre",
    caption:
      "Dedicated 1,200+ sq. ft. workspace, equipment cabinets, and research stations at TSEC.",
    spanClass: "lg:col-span-7",
  },
];

interface ResearchProgram {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  items: { name: string; detail: string }[];
}

const researchPrograms: ResearchProgram[] = [
  {
    id: "light-materials",
    title: "Advanced Light Materials",
    subtitle: "Next-generation cellular foams for energy, aerospace, and thermal systems",
    icon: Layers,
    items: [
      {
        name: "Carbon Foam Technology",
        detail:
          "Lightweight, open-pore 3D cellular networks for supercapacitors, EMI shielding, thermal insulation, sensors, and wastewater absorption.",
      },
      {
        name: "Graphene Foam Technology",
        detail:
          "In-situ graphene-impregnated matrix offering high electrical conductivity (200 S/cm) for energy storage and high-sensitivity sensors.",
      },
      {
        name: "Graphite Foam Technology",
        detail:
          "High thermal and electrical conductivity structures engineered for electronic package cooling, vehicle cooling, and heat sinks.",
      },
      {
        name: "Open & Closed Cell Aluminium Foams",
        detail:
          "High strength-to-weight metallic foams for aerospace structures, automotive passive safety, vibration damping, and heat exchangers.",
      },
    ],
  },
  {
    id: "primary-batteries",
    title: "New-Age Primary Batteries",
    subtitle: "High-efficiency primary cell chemistries and precision coin-cell engineering",
    icon: BatteryCharging,
    items: [
      {
        name: "Advanced Lithium-Based Coin Cells",
        detail:
          "High electrochemical potential systems focusing on SEI stability, electrolyte optimization, advanced cathodes, and miniaturization.",
      },
      {
        name: "Advanced Zinc-Carbon Cells",
        detail:
          "Next-generation Leclanché systems using gel electrolytes, nanostructured MnO₂ cathodes, and corrosion inhibitors for longer shelf life.",
      },
      {
        name: "Advanced Zinc-Carbon Alkaline Cells",
        detail:
          "KOH-medium cell research focused on zinc powder morphology, dendrite prevention, and MnO₂ structural stabilization.",
      },
      {
        name: "Advanced Metal-Air Batteries & Silver Oxide Coin Cells",
        detail:
          "ORR/OER catalyst engineering (Pt, MnO₂, perovskites) alongside Mumbai-based Silver Oxide coin cell manufacturing coordination.",
      },
    ],
  },
  {
    id: "grid-climate-tech",
    title: "Secondary Grid Storage & Clean Energy",
    subtitle: "Scalable energy storage architectures and sustainable climate technologies",
    icon: Zap,
    items: [
      {
        name: "Secondary Grid Storage (Lead-Carbon Chemistry)",
        detail:
          "Modular, scalable grid-connected and autonomous storage designed for industrial, commercial, and remote energy infrastructures.",
      },
      {
        name: "Smart Energy Management System (EMS)",
        detail:
          "Real-time monitoring, predictive analytics, black-start & islanding reliability, and multi-source integration (Solar, Wind, Hydro, Diesel & Grid).",
      },
      {
        name: "Clean Energy & Non-Lithium Technologies",
        detail:
          "Deep-tech research in non-lithium, non-cobalt batteries, fuel cells, carbon nanoscience, and active energy materials.",
      },
      {
        name: "Water & Climate Sustainability",
        detail:
          "Metal extraction from seawater, desalination and clean drinking water, wastewater treatment, and carbon capture & sequestration.",
      },
    ],
  },
];

export const Ecosystem: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<CentrePhoto | null>(null);

  return (
    <div className="space-y-12 py-8 animate-fade-in relative overflow-hidden max-w-6xl mx-auto text-left">
      {/* Page Header */}
      <section className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-[#7a0c1a]">
          Industry–Academia Partnership
        </p>
        <h2
          className="text-xl md:text-3xl lg:text-4xl font-serif font-black text-[#4a040d] tracking-tight leading-none"
          style={{ textWrap: "balance" }}
        >
          MoUs &amp; Collaborations
        </h2>
        <div className="w-12 h-1 bg-[#c8922a] mx-auto mt-2"></div>
        <p className="text-xs md:text-sm text-slate-600 leading-relaxed pt-1">
          Strategic industry-academia Memorandum of Understanding advancing deep-tech
          research, joint intellectual property, and commercialization at TSEC.
        </p>
      </section>

      {/* Unified MoU Hero Card */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-3xl border border-slate-200 shadow-lg shadow-red-950/5 overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#4a040d] via-[#7a0c1a] to-[#5e0716] p-6 md:p-8 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-300">
              <Handshake className="w-4 h-4" />
              Memorandum of Understanding
            </div>
            <span className="text-xs font-mono font-semibold text-emerald-200 tracking-wide">
              Active Partnership · 4-Year Term
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex-1 space-y-3">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-serif font-black leading-tight text-white">
                TSEC – Nordische Advanced Research and Technology Development Centre
              </h3>
              <p className="text-rose-100 text-xs md:text-sm leading-relaxed max-w-3xl">
                A joint R&amp;D collaboration between{" "}
                <strong className="text-white">
                  Thakur Shyamnarayan Engineering College (TSEC), Mumbai
                </strong>{" "}
                and{" "}
                <strong className="text-amber-300">
                  Nordische Energy Systems Private Limited (NES), Bengaluru
                </strong>
                , supported by implementation partner{" "}
                <strong className="text-white">
                  Nordische Cellnova Private Limited (NCPL), Mumbai
                </strong>
                , dedicated to pioneering research and commercialization in advanced
                light materials, next-generation primary batteries, secondary grid
                energy storage, and clean climate technologies.
              </p>
            </div>

            {/* Official Partner Logos */}
            <div className="flex items-center gap-3 self-start lg:self-center flex-shrink-0 bg-white/95 px-4 py-3 rounded-2xl border border-white/40 shadow-md">
              <TsecLogo className="h-12 w-auto object-contain" />
              <span className="text-[#7a0c1a] font-black text-sm px-1">×</span>
              <img
                src="/assets/aistudio/nordischeenergy-logo_c6f53fd7.png"
                alt="Nordische Energy Systems Pvt. Ltd. Logo"
                className="h-10 md:h-11 w-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* Clean 4-Metric Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-slate-50/70">
          <div className="p-5 space-y-1">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#7a0c1a]">
              <Calendar className="w-3.5 h-3.5" /> Duration
            </div>
            <p className="text-sm font-bold text-[#4a040d]">4-Year Active Term</p>
            <p className="text-xs text-slate-600">
              Renewable on mutual consent
            </p>
          </div>

          <div className="p-5 space-y-1">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#7a0c1a]">
              <Building2 className="w-3.5 h-3.5" /> Exclusive Facility
            </div>
            <p className="text-sm font-bold text-[#4a040d]">
              1,200+ Sq. Ft. R&amp;D Centre
            </p>
            <p className="text-xs text-slate-600">
              Dedicated non-shared lab at TSEC
            </p>
          </div>

          <div className="p-5 space-y-1">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#7a0c1a]">
              <Layers className="w-3.5 h-3.5" /> Research Scope
            </div>
            <p className="text-sm font-bold text-[#4a040d]">
              Materials, Batteries &amp; Grid
            </p>
            <p className="text-xs text-slate-600">
              Foams, primary cells &amp; lead-carbon storage
            </p>
          </div>

          <div className="p-5 space-y-1">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#7a0c1a]">
              <Award className="w-3.5 h-3.5" /> Joint IP &amp; Revenue
            </div>
            <p className="text-sm font-bold text-[#4a040d]">
              40% TSEC · 60% NES
            </p>
            <p className="text-xs text-slate-600">
              Shared patents, licensing &amp; royalties
            </p>
          </div>
        </div>
      </motion.section>

      {/* Participating Partners */}
      <section className="space-y-5">
        <div className="border-b border-slate-200 pb-3">
          <h3 className="text-lg md:text-xl font-serif font-black text-[#4a040d]">
            Collaborating Organizations
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* TSEC */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-200 flex-shrink-0">
                  <TsecLogo className="h-9 w-auto object-contain" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#c8922a]">
                    Principal Academic Partner
                  </span>
                  <h4 className="text-sm font-bold font-serif text-[#4a040d] leading-snug">
                    Thakur Shyamnarayan Engineering College (TSEC)
                  </h4>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Hosts the exclusive 1,200+ sq. ft. R&amp;D Centre, provides lab
                infrastructure, chemicals, equipment, a nominated Lead Project
                Investigator (LPI), and student/faculty research teams.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-[11px] text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-[#7a0c1a] flex-shrink-0 mt-0.5" />
              <span>Thakur Complex, Kandivali (E), Mumbai – 400101</span>
            </div>
          </div>

          {/* NES */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-200 flex-shrink-0">
                  <img
                    src="/assets/aistudio/nordischeenergy-logo_c6f53fd7.png"
                    alt="Nordische Energy Systems Pvt. Ltd."
                    className="h-8 w-auto object-contain"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#c8922a]">
                    Principal Industry Partner
                  </span>
                  <h4 className="text-sm font-bold font-serif text-[#4a040d] leading-snug">
                    Nordische Energy Systems Pvt. Ltd. (NES)
                  </h4>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Deep-tech R&amp;D company specializing in green energy, battery
                systems, and advanced materials. Deputes scientists, directs
                project roadmaps, and leads IP commercialization and global
                research linkages.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-[11px] text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-[#7a0c1a] flex-shrink-0 mt-0.5" />
              <span>91 Springboard, Residency Road, Bengaluru – 560025</span>
            </div>
          </div>

          {/* NCPL */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-rose-50 text-[#7a0c1a] rounded-xl border border-rose-100 flex-shrink-0">
                  <Factory className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#c8922a]">
                    Implementation Partner
                  </span>
                  <h4 className="text-sm font-bold font-serif text-[#4a040d] leading-snug">
                    Nordische Cellnova Pvt. Ltd. (NCPL)
                  </h4>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                An NES Joint Venture established in 2026 acting as confirming
                and implementation entity to coordinate an NES Silver Oxide Coin
                Cell battery manufacturing unit in Mumbai under NES direction.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-[11px] text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-[#7a0c1a] flex-shrink-0 mt-0.5" />
              <span>Rimsan Estate, Near Evershine Mall, Malad (W), Mumbai – 400064</span>
            </div>
          </div>
        </div>
      </section>

      {/* Research Centre Photos */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-rose-50 text-[#7a0c1a] rounded-xl border border-rose-100">
              <Camera className="w-4 h-4" />
            </span>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#c8922a] block">
                Dedicated On-Campus Facility
              </span>
              <h3 className="text-base md:text-lg font-bold font-serif text-[#4a040d]">
                Inside the TSEC – Nordische Research Centre
              </h3>
            </div>
          </div>
          <span className="text-xs text-slate-500">
            Click any photo to enlarge
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {centrePhotos.map((photo) => (
            <motion.div
              key={photo.src}
              whileHover={{ y: -2 }}
              onClick={() => setSelectedPhoto(photo)}
              className={`${photo.spanClass} group relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 cursor-pointer shadow-sm hover:shadow-lg hover:border-rose-300 transition-all`}
            >
              <div className="h-72 sm:h-80 md:h-[360px] relative overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-90" />
                <span className="absolute top-3 right-3 p-2 bg-white/15 backdrop-blur-md rounded-xl text-white border border-white/25 group-hover:bg-white/25 transition-colors">
                  <Eye className="w-4 h-4" />
                </span>
                <div className="absolute bottom-0 inset-x-0 p-4 text-white space-y-1">
                  <h4 className="text-sm font-bold font-serif leading-snug text-white">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-rose-100/90 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Research & Technology Focus Areas */}
      <section className="space-y-5">
        <div className="border-b border-slate-200 pb-3 space-y-1">
          <h3 className="text-lg md:text-xl font-serif font-black text-[#4a040d]">
            Core Research &amp; Technology Focus Areas
          </h3>
          <p className="text-xs md:text-sm text-slate-600">
            Unified research tracks executed at the TSEC–Nordische Advanced
            Research and Technology Development Centre.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {researchPrograms.map((program) => {
            const Icon = program.icon;
            return (
              <div
                key={program.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col space-y-4"
              >
                <div className="space-y-2 border-b border-slate-100 pb-4">
                  <div className="inline-flex p-2.5 rounded-xl bg-rose-50 text-[#7a0c1a] border border-rose-100">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-serif font-bold text-[#4a040d]">
                    {program.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {program.subtitle}
                  </p>
                </div>

                <ul className="space-y-3.5 text-xs text-slate-700 leading-relaxed">
                  {program.items.map((item) => (
                    <li key={item.name} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#7a0c1a] flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#4a040d] block">
                          {item.name}
                        </strong>
                        <span className="text-slate-600">{item.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Collaboration Framework, Governance & IP */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Shared Responsibilities & Academic Impact */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <Users className="w-5 h-5 text-[#7a0c1a]" />
            <h3 className="text-base font-serif font-bold text-[#4a040d]">
              Collaboration Framework &amp; Outcomes
            </h3>
          </div>
          <ul className="space-y-3 text-xs text-slate-700 leading-relaxed">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#7a0c1a] flex-shrink-0 mt-0.5" />
              <span>
                <strong>Dedicated Research Teams:</strong> TSEC assigns a Lead
                Project Investigator (LPI) and at least two students or research
                scholars per project team, working alongside dedicated NES
                scientists.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#7a0c1a] flex-shrink-0 mt-0.5" />
              <span>
                <strong>Publications, Grants &amp; Global Ties:</strong> Joint
                publishing in scholarly journals, patent filings, funded grant
                applications, and international university/research linkages.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#7a0c1a] flex-shrink-0 mt-0.5" />
              <span>
                <strong>Women in STEM Empowerment:</strong> Active initiative
                to engage young women researchers and scientists in science,
                engineering, and technology internships.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#7a0c1a] flex-shrink-0 mt-0.5" />
              <span>
                <strong>Industry Commercialization:</strong> Joint market
                translation of developed materials, primary cells, and grid
                storage technologies through licensing, royalties, and offtake
                partnerships.
              </span>
            </li>
          </ul>
        </div>

        {/* Governance, IP & Institutional Safeguards */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <ShieldCheck className="w-5 h-5 text-[#7a0c1a]" />
            <h3 className="text-base font-serif font-bold text-[#4a040d]">
              Governance, IP &amp; Institutional Safeguards
            </h3>
          </div>
          <ul className="space-y-3 text-xs text-slate-700 leading-relaxed">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#c8922a] flex-shrink-0 mt-0.5" />
              <span>
                <strong>Joint Steering Committee (JSC):</strong> Equal TSEC and
                NES representation to approve research roadmaps, evaluate future
                projects, oversee commercialization, and protect mutual veto
                rights on IP licensing.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#c8922a] flex-shrink-0 mt-0.5" />
              <span>
                <strong>Joint IP &amp; Revenue Sharing:</strong> Jointly
                developed patents, designs, and commercialization revenues are
                shared{" "}
                <strong className="text-[#4a040d]">40% TSEC / 60% NES</strong>,
                with rights surviving post-termination while each party retains
                its pre-existing Background IP.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#c8922a] flex-shrink-0 mt-0.5" />
              <span>
                <strong>Equipment &amp; Startup Autonomy:</strong> All equipment
                acquired by TSEC remains TSEC property. TSEC's incubation
                centre, startups, and faculty remain free to independently
                pursue research and patents with no implied exclusivity.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#c8922a] flex-shrink-0 mt-0.5" />
              <span>
                <strong>Accreditation &amp; Confidentiality:</strong> Mutual NDA
                protection with full cooperation during national and
                international accreditation reviews including NAAC, UGC, and
                AICTE.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Leadership & Signatories */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-base font-serif font-bold text-[#4a040d]">
            Authorized Signatories &amp; Leadership
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#c8922a]">
              TSEC · Mumbai
            </span>
            <p className="text-sm font-bold text-[#4a040d]">
              Dr. S. M. Ganechari
            </p>
            <p className="text-xs text-slate-600">
              Principal, Thakur Shyamnarayan Engineering College
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#c8922a]">
              NES · Bengaluru
            </span>
            <p className="text-sm font-bold text-[#4a040d]">Prithwijit Roy</p>
            <p className="text-xs text-slate-600">
              Director, Nordische Energy Systems Pvt. Ltd.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#c8922a]">
              NES · Technical Witness
            </span>
            <p className="text-sm font-bold text-[#4a040d]">Sabyasachi Das</p>
            <p className="text-xs text-slate-600">
              Chief Technology Officer, Nordische Energy Systems Pvt. Ltd.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#c8922a]">
              NCPL · Mumbai
            </span>
            <p className="text-sm font-bold text-[#4a040d]">
              Nordische Cellnova Pvt. Ltd.
            </p>
            <p className="text-xs text-slate-600">
              Confirming &amp; Implementation Partner (Director)
            </p>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Research Centre Photos */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full border border-slate-200 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 p-2 bg-white/95 hover:bg-slate-100 text-slate-900 rounded-full border border-slate-200 shadow-lg z-20 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="bg-slate-950 flex items-center justify-center max-h-[75vh] overflow-hidden">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>
              <div className="p-5 bg-white border-t border-slate-100 space-y-1">
                <h4 className="text-base font-bold font-serif text-[#4a040d]">
                  {selectedPhoto.title}
                </h4>
                <p className="text-xs text-slate-600">{selectedPhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
