import React from "react";
import { motion } from "motion/react";
import { Handshake, ShieldCheck, HelpCircle, Activity, ExternalLink, Briefcase, Award } from "lucide-react";

interface MoUItem {
  org: string;
  scope: string;
  dept: string;
  date: string;
  impact: string;
}

const activeMoUs: MoUItem[] = [
  { 
    org: "National Aerospace & Defence Partner Corporation", 
    scope: "Joint research focusing on Unmanned Aerial Vehicles (UAVs) telemetry tracking, aerodynamic mechanical controls, and custom navigational scripts.", 
    dept: "Electronics & Communication / Mechanical Engineering", 
    date: "Year-Round Active",
    impact: "3 Joint Patents filed, 15 student internships authorized annually."
  },
  { 
    org: "HealthTech Diagnoses Solutions Pvt. Ltd.", 
    scope: "Fostering artificial intelligence algorithms to process medical data features, image segmentation models, and high-dimensional diagnostic datasets.", 
    dept: "Computer Science – AI & ML", 
    date: "Established Jan 2025",
    impact: "Seed grant of ₹5,00,000 received, 2 UGC-approved journal paper publications."
  },
  { 
    org: "GreenGrid Ecological Solar Systems", 
    scope: "Photovoltaic storage loss assessment matrices, EV battery charging systems validation, and localized solar microgrid testing.", 
    dept: "Engineering Sciences / Humanities", 
    date: "Established Sept 2025",
    impact: "Active testing sandbox deployed at TSEC campus infrastructure."
  },
  { 
    org: "SecureNet Information Threat Management Solutions", 
    scope: "Development of post-quantum lattice-based encryption algorithms, logic sandboxes, and cloud storage multi-factor setups protection.", 
    dept: "Information Technology Coordinator", 
    date: "Established Nov 2025",
    impact: "1 state-sponsored cybersecurity project proposal submitted."
  }
];

export const Ecosystem: React.FC = () => {
  return (
    <div className="space-y-16 py-8 animate-fade-in relative overflow-hidden text-left">
      
      {/* Intro section */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <h2 className="text-2xl md:text-4xl font-serif font-black text-blue-950 leading-none">
          MoUs &amp; Collaborations
        </h2>
        <div className="w-12 h-1 bg-blue-600 mx-auto mt-2"></div>
      </section>

      {/* 1) 3D Continuous Auto-Scrolling Logo Track */}
      <section className="bg-slate-50 border-y border-slate-200 py-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-550 text-center md:text-left mb-2">
            Dynamic Partner Network (Auto-Scroll)
          </h4>
        </div>
        
        {/* Continuous Marquee Track */}
        <div className="flex w-full overflow-x-hidden relative select-none">
          <div className="flex gap-12 pr-12 whitespace-nowrap animate-marquee items-center flex-shrink-0">
            {[
              "GreenGrid Solar Solutions",
              "HealthTech Pvt Ltd",
              "National Defence Consortium",
              "SecureNet Cybersecurity",
              "Vortex Aeronautical",
              "Indo-American Biotech Institute",
              "Apex Materials Ltd",
              "Alpha Robotics Cell",
              "Symmetric Cloud Lab",
            ].map((logoName, idx) => (
              <div 
                key={idx} 
                className="inline-flex items-center gap-3 bg-white border border-slate-200 px-6 py-4 rounded-2xl shadow-md text-blue-950 font-extrabold font-serif text-sm cursor-default hover:border-blue-400 hover:scale-105 transition-all"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></div>
                {logoName}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2) Interactive Collaboration Cards (MoU Grid) */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3 flex items-center gap-2">
          <Handshake className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-bold text-blue-950 uppercase tracking-tight">
            Active Memorandums of Understanding (MoUs)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activeMoUs.map((mou, i) => (
            <motion.div
              key={mou.org}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl border border-slate-200 p-5 md:p-6 shadow-lg shadow-blue-500/5 relative overflow-hidden flex flex-col justify-between"
            >
              <div className="space-y-3">
                
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 bg-blue-50 rounded-2xl text-blue-600 border border-blue-100">
                      <Handshake className="w-4 h-4" />
                    </span>
                    <h4 className="text-sm font-extrabold text-blue-950 font-serif leading-tight">
                      {mou.org}
                    </h4>
                  </div>
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 font-mono text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                    ACTIVE CONSORTIUM
                  </span>
                </div>

                {/* Scope */}
                <p className="text-slate-600 text-xs leading-relaxed">
                  {mou.scope}
                </p>

                {/* Technical Coordinates */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-4 text-[10px] font-mono text-slate-500 font-semibold uppercase">
                  <span>🏢 DEPT: {mou.dept}</span>
                  <span>📅 EST: {mou.date}</span>
                </div>

              </div>

              {/* Impact assessment banner */}
              <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-3.5 mt-5">
                <div className="text-[9px] uppercase font-bold text-blue-700 tracking-wider flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-blue-600" /> Tangible Project Impact
                </div>
                <div className="text-slate-600 text-[11px] mt-1 pr-1 pl-4">
                  {mou.impact}
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </section>

      {/* Advisory section */}
      <section className="bg-blue-50/30 text-blue-950 rounded-3xl p-6 md:p-8 border border-blue-100 text-center max-w-3xl mx-auto space-y-3">
        <h4 className="text-lg font-bold font-serif text-blue-950">
          Become a Strategic Industry Partner
        </h4>
        <p className="text-slate-600 text-xs leading-relaxed max-w-md mx-auto">
          We encourage industrial leaders to engage directly with TSEC mentors to establish sandboxes and project labs tailored to their manufacturing specifications.
        </p>
      </section>

    </div>
  );
};
