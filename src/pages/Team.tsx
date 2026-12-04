import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import {
  Users,
  Award,
  Code2,
  FileText,
  Wallet,
  Calendar,
  Crown,
} from "lucide-react";

// Helper function to proxy external images via weserv.nl to bypass CORS/hotlinking locks
const getProxiedImageUrl = (url: string): string => {
  if (!url) return "";
  if (url.startsWith("http")) {
    return `https://images.weserv.nl/?url=${encodeURIComponent(url)}`;
  }
  return url;
};

// Reusable Elegant 3D Tilt Card for Team members
const TeamCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = "", delay = 0 }) => {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [12, -12]), {
    damping: 25,
    stiffness: 200,
  });
  const rotateY = useSpring(useTransform(x, [0, 1], [-12, 12]), {
    damping: 25,
    stiffness: 200,
  });

  const glossX = useSpring(useTransform(x, [0, 1], [0, 100]), {
    damping: 25,
    stiffness: 200,
  });
  const glossY = useSpring(useTransform(y, [0, 1], [0, 100]), {
    damping: 25,
    stiffness: 200,
  });

  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    x.set(mouseX / rect.width);
    y.set(mouseY / rect.height);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div style={{ perspective: "1200px" }} className="w-full h-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.45, delay }}
        className="w-full h-full bg-white rounded-3xl border border-slate-200/80 overflow-hidden relative group select-none cursor-pointer will-change-transform"
        animate={{
          boxShadow: isHovered
            ? "0 28px 55px -12px rgba(15, 23, 42, 0.14), 0 16px 32px -16px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(15, 23, 42, 0.05)"
            : "0 10px 28px -10px rgba(15, 23, 42, 0.07), 0 1px 3px rgba(15, 23, 42, 0.03)",
        }}
      >
        <motion.div
          className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-300 opacity-0 group-hover:opacity-100 mix-blend-screen"
          style={{
            background: useTransform(
              [glossX, glossY],
              ([gx, gy]) =>
                `radial-gradient(circle 240px at ${gx}% ${gy}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0) 80%)`
            ),
          }}
        />
        <div className="absolute inset-x-0 -bottom-12 h-24 bg-gradient-to-t from-rose-50/40 via-slate-50/10 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div
          style={{ transform: "translateZ(26px)", transformStyle: "preserve-3d" }}
          className={`h-full w-full relative z-10 ${className}`}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
};

interface FacultyMember {
  init: string;
  title: string;
  dept: string;
  img?: string;
}

const seniorFaculty: FacultyMember[] = [
  {
    init: "PG",
    title: "Dr. Prachi Gurav",
    dept: "Faculty Executive Member",
  },
  {
    init: "PN",
    title: "Dr. Pranoti Nage",
    dept: "Faculty Executive Member",
  },
  {
    init: "MK",
    title: "Dr. Milanpreet Kaur",
    dept: "Faculty Executive Member",
  },
  {
    init: "SS",
    title: "Dr. Saumya Singh",
    dept: "Faculty Executive Member",
  },
];

const coordinatorFaculty: FacultyMember[] = [
  {
    init: "KS",
    title: "Mrs. Kavita Singh",
    dept: "Dept. of ECE Coordinator",
    img: "https://lh3.googleusercontent.com/d/1KEVrtdj4OJ7KlXM7QoDLavABEnEtUPXV",
  },
  {
    init: "VS",
    title: "Mr. Vighnesh Shah",
    dept: "Dept. of ES&H Coordinator",
    img: "https://lh3.googleusercontent.com/d/1cfthID1AE8z3ephUXqC1SRIguZeHb1Zg",
  },
  {
    init: "IM",
    title: "Mr. Indrajeet Mahto",
    dept: "Dept. of CSE (AIML) Coordinator",
    img: "https://lh3.googleusercontent.com/d/1DwS_n8UdzGb7eC1yu4llSHX3CKh1ZQUw",
  },
];

type StudentTeamKey =
  | "all"
  | "executive"
  | "tech"
  | "documentation"
  | "finance"
  | "events";

interface StudentMember {
  sr: number;
  name: string;
  position: string;
  branch: string;
  init: string;
  isLead?: boolean;
  img?: string;
}

interface StudentTeamGroup {
  key: Exclude<StudentTeamKey, "all">;
  name: string;
  icon: React.FC<{ className?: string }>;
  members: StudentMember[];
}

const studentCommitteeTeams: StudentTeamGroup[] = [
  {
    key: "executive",
    name: "Executive Heads Team",
    icon: Crown,
    members: [
      {
        sr: 1,
        name: "Swapnil Maurya",
        position: "President",
        branch: "TE-CO",
        init: "SM",
        isLead: true,
        img: "https://tsecmumbai.in/img/faculty/Swapnil%20Maurya.webp",
      },
      {
        sr: 2,
        name: "Lavitra Satam",
        position: "Vice President",
        branch: "TE-ECE",
        init: "LS",
        isLead: true,
        img: "https://tsecmumbai.in/img/faculty/Lavitra%20Satam.webp",
      },
    ],
  },
  {
    key: "tech",
    name: "Tech & Social Media Team",
    icon: Code2,
    members: [
      {
        sr: 3,
        name: "Manthan Singh",
        position: "Social Media Lead",
        branch: "SE-AIML B",
        init: "MS",
        isLead: true,
      },
      {
        sr: 4,
        name: "Hrushikesh Sangale",
        position: "Design Lead",
        branch: "SE-AIML B",
        init: "HS",
        isLead: true,
      },
      {
        sr: 5,
        name: "Atul Yadav",
        position: "Tech Lead",
        branch: "SE-ECE",
        init: "AY",
        isLead: true,
      },
      {
        sr: 6,
        name: "Asavari Gade",
        position: "Tech Team Member",
        branch: "SE-ECE",
        init: "AG",
      },
      {
        sr: 7,
        name: "Sarvesh Sahani",
        position: "Tech Team Member",
        branch: "SE-AIML B",
        init: "SS",
      },
      {
        sr: 8,
        name: "Yash Verma",
        position: "Tech Team Member",
        branch: "TE-ME",
        init: "YV",
      },
      {
        sr: 9,
        name: "Harsh Vishwakarma",
        position: "Tech Team Member",
        branch: "SE-AIML A",
        init: "HV",
      },
    ],
  },
  {
    key: "documentation",
    name: "Documentation Team",
    icon: FileText,
    members: [
      {
        sr: 10,
        name: "Ashish Lakhani",
        position: "Documentation Head",
        branch: "SE-AIML A",
        init: "AL",
        isLead: true,
      },
      {
        sr: 11,
        name: "Palak Gupta",
        position: "Documentation Team Member",
        branch: "SE-AIML A",
        init: "PG",
      },
      {
        sr: 12,
        name: "Ashwin Yadav",
        position: "Documentation Team Member",
        branch: "SE-CO B",
        init: "AY",
      },
      {
        sr: 13,
        name: "Prasad Panigrahy",
        position: "Documentation Team Member",
        branch: "TE-ME",
        init: "PP",
      },
    ],
  },
  {
    key: "finance",
    name: "Finance Team",
    icon: Wallet,
    members: [
      {
        sr: 14,
        name: "Nirvit Solanki",
        position: "Finance Head",
        branch: "SE-ECE",
        init: "NS",
        isLead: true,
      },
      {
        sr: 15,
        name: "Bhumi Thakur",
        position: "Finance Team Member",
        branch: "TE-ECE",
        init: "BT",
      },
      {
        sr: 16,
        name: "Shreya Chaturvedi",
        position: "Finance Team Member",
        branch: "TE-ECE",
        init: "SC",
      },
    ],
  },
  {
    key: "events",
    name: "Events Team",
    icon: Calendar,
    members: [
      {
        sr: 17,
        name: "Riya Sharma",
        position: "Events Manager",
        branch: "SE-AIML B",
        init: "RS",
        isLead: true,
      },
      {
        sr: 18,
        name: "Krish Vishwakarma",
        position: "Events Crew",
        branch: "SE-AIML A",
        init: "KV",
      },
      {
        sr: 19,
        name: "Sundaram Pandey",
        position: "Events Crew",
        branch: "TE-ME",
        init: "SP",
      },
      {
        sr: 20,
        name: "Tirth Sharma",
        position: "Events Crew",
        branch: "TE-ME",
        init: "TS",
      },
      {
        sr: 21,
        name: "Mohammad Taha Kazi",
        position: "Events Crew",
        branch: "SE-AIML A",
        init: "MK",
      },
      {
        sr: 22,
        name: "Nitesh Gupta",
        position: "Events Crew",
        branch: "TE-ME",
        init: "NG",
      },
    ],
  },
];

const renderFacultyCard = (f: FacultyMember, i: number) => (
  <TeamCard
    key={f.title}
    className="p-7 md:p-8 flex flex-row items-center justify-start gap-5 md:gap-6 text-left border-slate-200/80 hover:border-rose-300"
    delay={i * 0.05}
  >
    <div
      style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
      className="w-28 h-28 md:w-32 md:h-32 flex-shrink-0 relative rounded-full p-[3px] bg-gradient-to-tr from-[#7a0c1a]/80 via-[#c8922a]/80 to-[#7a0c1a]/80 shadow-lg transition-all duration-300"
    >
      <div className="w-full h-full rounded-full bg-gradient-to-br from-rose-50 to-amber-50/70 flex items-center justify-center font-bold text-2xl relative overflow-hidden border-2 border-white">
        <span className="absolute inset-0 flex items-center justify-center text-[#7a0c1a]/80 select-none font-serif">
          {f.init}
        </span>
        {f.img && (
          <img
            src={getProxiedImageUrl(f.img)}
            alt={f.title}
            className="absolute inset-0 w-full h-full object-cover rounded-full z-10 scale-100 group-hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}
      </div>
    </div>

    <div
      style={{ transform: "translateZ(15px)" }}
      className="space-y-1.5 text-left transition-all duration-300 min-w-0"
    >
      <h4 className="text-base md:text-lg font-extrabold text-[#4a040d] font-serif leading-snug">
        {f.title}
      </h4>
      <p className="text-xs md:text-sm text-slate-600 font-semibold tracking-wide leading-snug">
        {f.dept}
      </p>
    </div>
  </TeamCard>
);

export const Team: React.FC = () => {
  const [selectedStudentTeam, setSelectedStudentTeam] =
    useState<StudentTeamKey>("all");

  const visibleTeams =
    selectedStudentTeam === "all"
      ? studentCommitteeTeams
      : studentCommitteeTeams.filter((t) => t.key === selectedStudentTeam);

  return (
    <div className="space-y-16 py-8 animate-fade-in relative text-left">
      {/* Intro section */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <h2 className="text-xl md:text-3xl lg:text-4xl font-serif font-black text-[#4a040d] tracking-tight leading-none">
          Leadership &amp; Team
        </h2>
        <div className="w-12 h-1 bg-[#c8922a] mx-auto mt-2"></div>
      </section>

      {/* Hierarchical Node Tree Diagram */}
      <section className="relative max-w-6xl mx-auto px-4">
        {/* Background connector line */}
        <div className="absolute top-12 bottom-12 left-1/2 w-0.5 bg-gradient-to-b from-[#7a0c1a]/20 to-[#c8922a]/40 -translate-x-1/2 hidden md:block"></div>

        {/* Apex Layer (Principal & Incharge) */}
        <div className="space-y-6 relative z-10">
          <div className="flex flex-col gap-8 max-w-md mx-auto">
            {/* Dr. S. M. Ganechari */}
            <TeamCard
              className="p-8 text-center flex flex-col items-center border-slate-200/80 hover:border-rose-300"
              delay={0.05}
            >
              <div
                style={{
                  transform: "translateZ(45px)",
                  transformStyle: "preserve-3d",
                }}
                className="w-36 h-36 mx-auto mb-5 relative rounded-full p-[4px] bg-gradient-to-tr from-[#7a0c1a] via-[#c8922a] to-[#7a0c1a] shadow-[0_16px_32px_rgba(74,4,13,0.22),_0_4px_10px_rgba(74,4,13,0.1),_inset_0_3px_6px_rgba(255,255,255,0.9),_inset_0_-3px_6px_rgba(74,4,13,0.15)] transition-all duration-300"
              >
                <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center font-serif text-4xl font-extrabold text-[#4a040d] overflow-hidden shadow-[inset_0_4px_10px_rgba(74,4,13,0.22)] border-2 border-white/95">
                  <span className="select-none text-slate-400">SG</span>
                  <img
                    src={getProxiedImageUrl(
                      "https://lh3.googleusercontent.com/d/1q2tm2pyijmbNYhyfPDPIGLkQ08SDZz1E"
                    )}
                    alt="Dr. S. M. Ganechari"
                    className="absolute inset-0 w-full h-full object-cover rounded-full scale-100 group-hover:scale-115 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              </div>

              <div
                style={{ transform: "translateZ(20px)" }}
                className="transition-transform duration-300"
              >
                <h3 className="text-xl font-bold text-[#4a040d] tracking-tight">
                  Dr. S. M. Ganechari
                </h3>
                <p className="text-xs font-bold text-[#c8922a] uppercase tracking-widest mt-1.5">
                  Principal
                </p>
              </div>
            </TeamCard>

            {/* Dr. Nirmala Kamble */}
            <TeamCard
              className="p-8 text-center flex flex-col items-center border-slate-200/80 hover:border-rose-300"
              delay={0.1}
            >
              <div
                style={{
                  transform: "translateZ(45px)",
                  transformStyle: "preserve-3d",
                }}
                className="w-36 h-36 mx-auto mb-5 relative rounded-full p-[4px] bg-gradient-to-tr from-[#7a0c1a] via-[#c8922a] to-[#7a0c1a] shadow-[0_16px_32px_rgba(74,4,13,0.22),_0_4px_10px_rgba(74,4,13,0.1),_inset_0_3px_6px_rgba(255,255,255,0.9),_inset_0_-3px_6px_rgba(74,4,13,0.15)] transition-all duration-300"
              >
                <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center font-serif text-4xl font-extrabold text-[#4a040d] overflow-hidden shadow-[inset_0_4px_10px_rgba(74,4,13,0.22)] border-2 border-white/95">
                  <span className="select-none text-slate-400">NK</span>
                  <img
                    src={getProxiedImageUrl(
                      "https://lh3.googleusercontent.com/d/1sF99cwp4zv-LhGmmYWT9SpuR0l23ZEXf"
                    )}
                    alt="Dr. Nirmala Kamble"
                    className="absolute inset-0 w-full h-full object-cover rounded-full scale-100 group-hover:scale-115 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              </div>

              <div
                style={{ transform: "translateZ(20px)" }}
                className="transition-transform duration-300"
              >
                <h3 className="text-xl font-bold text-[#4a040d] tracking-tight">
                  Dr. Nirmala Kamble
                </h3>
                <p className="text-xs font-bold text-[#c8922a] uppercase tracking-widest mt-1.5">
                  R&amp;D Incharge
                </p>
              </div>
            </TeamCard>
          </div>
        </div>

        {/* Mid-tier Divider Node */}
        <div className="flex justify-center my-12 relative z-10">
          <div className="w-8 h-8 rounded-full bg-white border-2 border-rose-200 flex items-center justify-center shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7a0c1a]"></span>
          </div>
        </div>

        {/* Faculty Executive Committee Layer (Enlarged & Properly Organized) */}
        <div className="space-y-8 relative z-10">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-black text-[#4a040d] bg-rose-50 border border-rose-200 px-5 py-2 rounded-xl uppercase tracking-widest shadow-sm">
              <Award className="w-4 h-4 text-[#7a0c1a]" />
              Faculty Executive Committee
            </div>
          </div>

          <div className="space-y-6">
            {/* Row 1: 4 Senior Faculty Members in clean 2x2 balanced grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {seniorFaculty.map((f, i) => renderFacultyCard(f, i))}
            </div>

            {/* Row 2: 3 Department Coordinators with identical large card size, centered */}
            <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
              {coordinatorFaculty.map((f, i) => (
                <div key={f.title} className="w-full md:w-[calc(50%-0.75rem)]">
                  {renderFacultyCard(f, seniorFaculty.length + i)}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom divider node */}
        <div className="flex justify-center my-12 relative z-10">
          <div className="w-8 h-8 rounded-full bg-white border-2 border-rose-200 flex items-center justify-center shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7a0c1a]"></span>
          </div>
        </div>

        {/* R&D Cell Student Committee 2026-2027 */}
        <div className="space-y-8 relative z-10 font-sans">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-black text-[#4a040d] bg-rose-50 border border-rose-200 px-5 py-2 rounded-xl uppercase tracking-widest shadow-sm">
              <Users className="w-4 h-4 text-[#7a0c1a]" />
              R&amp;D Cell Student Committee 2026–2027
            </div>
          </div>

          {/* Filter Tabs for Student Teams */}
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { key: "all", label: "All Teams (22)" },
              { key: "executive", label: "Executive Heads (2)" },
              { key: "tech", label: "Tech & Social Media (7)" },
              { key: "documentation", label: "Documentation (4)" },
              { key: "finance", label: "Finance (3)" },
              { key: "events", label: "Events (6)" },
            ].map((tab) => {
              const active = selectedStudentTeam === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() =>
                    setSelectedStudentTeam(tab.key as StudentTeamKey)
                  }
                  className={`px-3.5 py-2 rounded-xl text-[11px] font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? "bg-[#7a0c1a] text-white shadow-md shadow-red-950/15"
                      : "bg-white text-slate-700 border border-slate-200 hover:border-rose-300 hover:text-[#4a040d]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Grouped Student Teams */}
          <div className="space-y-10">
            {visibleTeams.map((team) => {
              const TeamIcon = team.icon;
              const isExecutive = team.key === "executive";

              return (
                <div
                  key={team.key}
                  className="bg-white/80 rounded-3xl border border-slate-200/80 p-6 md:p-7 shadow-sm space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="p-2 bg-rose-50 rounded-xl text-[#7a0c1a] border border-rose-100">
                        <TeamIcon className="w-4 h-4" />
                      </span>
                      <h3 className="text-base md:text-lg font-serif font-black text-[#4a040d]">
                        {team.name}
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                      {team.members.length}{" "}
                      {team.members.length === 1 ? "Member" : "Members"}
                    </span>
                  </div>

                  <div
                    className={
                      isExecutive
                        ? "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
                        : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                    }
                  >
                    {team.members.map((member, idx) =>
                      isExecutive ? (
                        <TeamCard
                          key={member.sr}
                          className="p-6 flex flex-row items-center justify-start gap-5 text-left border-slate-200/80 hover:border-rose-300"
                          delay={idx * 0.05}
                        >
                          <div
                            style={{
                              transform: "translateZ(35px)",
                              transformStyle: "preserve-3d",
                            }}
                            className="w-20 h-20 flex-shrink-0 relative rounded-full p-[2.5px] bg-gradient-to-tr from-[#7a0c1a] via-[#c8922a] to-[#7a0c1a] shadow-md transition-all duration-300"
                          >
                            <div className="w-full h-full rounded-full bg-slate-100 text-slate-800 flex items-center justify-center font-serif text-lg font-bold overflow-hidden relative border border-white/95">
                              <span className="absolute inset-0 flex items-center justify-center text-[#7a0c1a]/70 select-none">
                                {member.init}
                              </span>
                              {member.img && (
                                <img
                                  src={getProxiedImageUrl(member.img)}
                                  alt={member.name}
                                  className="absolute inset-0 w-full h-full object-cover z-10 scale-100 group-hover:scale-110 transition-transform duration-500"
                                  referrerPolicy="no-referrer"
                                  onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                  }}
                                />
                              )}
                            </div>
                          </div>
                          <div
                            style={{ transform: "translateZ(15px)" }}
                            className="space-y-1.5 text-left transition-all duration-300"
                          >
                            <h4 className="text-base font-extrabold text-[#4a040d] font-serif leading-tight">
                              {member.name}
                            </h4>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-black text-[#c8922a] uppercase tracking-widest bg-amber-50 rounded border border-amber-200 px-2.5 py-0.5">
                                {member.position}
                              </span>
                              <span className="text-[10px] font-mono font-bold text-slate-600 bg-slate-100 rounded px-2 py-0.5">
                                {member.branch}
                              </span>
                            </div>
                          </div>
                        </TeamCard>
                      ) : (
                        <div
                          key={member.sr}
                          className={`p-4 rounded-2xl border transition-all duration-200 flex items-center gap-3.5 ${
                            member.isLead
                              ? "bg-gradient-to-r from-rose-50/60 to-amber-50/40 border-rose-200 hover:border-rose-300 shadow-sm"
                              : "bg-slate-50/80 border-slate-200/80 hover:bg-white hover:border-rose-200"
                          }`}
                        >
                          <div
                            className={`w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center font-serif font-extrabold text-sm border ${
                              member.isLead
                                ? "bg-[#7a0c1a] text-white border-[#c8922a]"
                                : "bg-white text-[#4a040d] border-slate-200"
                            }`}
                          >
                            {member.init}
                          </div>
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-sm font-bold text-[#4a040d] truncate">
                                {member.name}
                              </h4>
                              <span className="text-[10px] font-mono font-bold text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded flex-shrink-0">
                                {member.branch}
                              </span>
                            </div>
                            <p
                              className={`text-[11px] font-bold uppercase tracking-wider ${
                                member.isLead
                                  ? "text-[#7a0c1a]"
                                  : "text-slate-500"
                              }`}
                            >
                              {member.position}
                            </p>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
