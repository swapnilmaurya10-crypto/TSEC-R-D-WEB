import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Cpu, Database, Zap, ArrowRight, CheckCircle, Brain, Settings } from "lucide-react";
import { researchDomains, ResearchDomain } from "../data/researchData";

// Individual Tilting Card Component for rich interactive 3D effect
interface TiltCardProps {
  domain: ResearchDomain;
  index: number;
}

const TiltCard: React.FC<TiltCardProps> = ({ domain, index }) => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Map icon strings to Lucide elements
  const renderIcon = (name: string) => {
    switch (name) {
      case "Brain": return <Brain className="w-6 h-6 text-[#7a0c1a]" />;
      case "Cpu": return <Cpu className="w-6 h-6 text-[#7a0c1a]" />;
      case "Database": return <Database className="w-6 h-6 text-[#7a0c1a]" />;
      case "Zap": return <Zap className="w-6 h-6 text-[#7a0c1a]" />;
      case "Settings": return <Settings className="w-6 h-6 text-[#7a0c1a]" />;
      default: return <Cpu className="w-6 h-6 text-[#7a0c1a]" />;
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    
    // Relative mouse vector centered on card
    const mx = e.clientX - rect.left - rect.width / 2;
    const my = e.clientY - rect.top - rect.height / 2;

    // Normalize values
    const normX = mx / (rect.width / 2);
    const normY = my / (rect.height / 2);

    // Limit maximum tilts
    setCoords({ x: normX * 8, y: normY * -8 });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovered 
          ? `perspective(1000px) rotateX(${coords.y}deg) rotateY(${coords.x}deg) scale3d(1.02, 1.02, 1.02)`
          : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
        transition: isHovered ? "none" : "transform 0.4s ease",
        transformStyle: "preserve-3d"
      }}
      className="bg-white border border-slate-100 hover:border-rose-300 rounded-3xl p-6 shadow-lg shadow-red-950/5 relative overflow-hidden group cursor-pointer transition-all font-sans"
    >
      {/* Visual background gloss elements */}
      <div className="absolute -right-16 -top-16 w-32 h-32 rounded-full bg-rose-500/5 pointer-events-none"></div>

      {/* Foreground contents */}
      <div style={{ transform: "translateZ(40px)" }} className="space-y-6">
        
        {/* Top Header Row */}
        <div className="flex items-center justify-between gap-4">
          <div className="p-3 bg-rose-50 rounded-2xl border border-rose-200 inline-block shadow-2xs group-hover:scale-105 transition-transform duration-350">
            {renderIcon(domain.iconName)}
          </div>
          <span className="font-mono text-[10px] font-bold text-slate-400 group-hover:text-[#7a0c1a] transition-colors">
            ACADEMIC DEPT {domain.deptNumber || `0${index + 1}`}
          </span>
        </div>

        {/* Text Details */}
        <div className="space-y-2 text-left">
          <h3 className="text-sm font-bold font-serif text-[#4a040d] group-hover:text-[#7a0c1a] transition-colors leading-snug">
            {domain.title}
          </h3>
          <p className="text-slate-600 text-xs leading-relaxed">
            {domain.desc}
          </p>
        </div>

        {/* Technical points */}
        <div className="space-y-2 border-t border-slate-100 pt-4 text-left font-sans" style={{ transform: "translateZ(30px)" }}>
          {domain.detailedPoints.map((point, idx) => (
            <div key={idx} className="flex gap-2 items-start text-[11px] text-slate-655 font-medium">
              <CheckCircle className="w-3.5 h-3.5 text-[#7a0c1a] flex-shrink-0 mt-0.5" />
              <span>{point}</span>
            </div>
          ))}
        </div>

        {/* CTA link details */}
        <div className="flex items-center gap-2 text-xs font-bold text-[#7a0c1a] uppercase tracking-widest pt-4 font-sans group-hover:text-[#4a040d] transition-colors">
          Initiate Inquiries <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
        </div>

      </div>
    </motion.div>
  );
};

export const ExploreResearch: React.FC = () => {
  return (
    <div className="space-y-12 py-4 animate-fade-in text-center font-sans">
      
      {/* Intro Header Section */}
      <section className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="text-xl md:text-3xl lg:text-4xl font-serif font-black text-[#4a040d] tracking-tight leading-none">
          Research Areas
        </h2>
        <div className="w-12 h-1 bg-[#c8922a] mx-auto mt-2"></div>
      </section>

      {/* Grid of TILTING 3D Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {researchDomains.map((domain, i) => (
          <div key={domain.title} className={i === 4 ? "md:col-span-2 lg:col-span-1 flex justify-center lg:block" : "w-full"}>
            <div className="w-full max-w-md lg:max-w-none">
              <TiltCard domain={domain} index={i} />
            </div>
          </div>
        ))}
      </section>

      {/* Collaborative proposal focus */}
      <section className="bg-slate-50 text-slate-800 p-6 md:p-8 rounded-3xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-8 mt-12 relative overflow-hidden shadow-lg shadow-red-950/5 text-left">
        <div className="space-y-2 max-w-xl">
          <h4 className="text-lg font-bold font-serif text-[#4a040d]">Have a custom multidisciplinary proposal?</h4>
          <p className="text-slate-600 text-xs md:text-sm font-sans">
            We regularly formulate advisory consortiums mapping diverse skills across different departments to draft comprehensive project statements.
          </p>
        </div>
        <Link
          id="cta_explore_mou"
          to="/contact"
          className="bg-[#4a040d] hover:bg-[#3b030b] text-white font-bold px-6 py-3.5 rounded-xl transition-all duration-200 text-xs uppercase tracking-widest shrink-0 shadow-lg"
        >
          Draft Advisory Proposal &rarr;
        </Link>
      </section>

    </div>
  );
};
