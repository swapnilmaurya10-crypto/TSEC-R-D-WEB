import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Users, Shield, Cpu, Sparkles, User, Award, Layers } from "lucide-react";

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

  // Smooth rotation spring values (limits tilt to a realistic and aesthetic 15 degrees)
  const rotateX = useSpring(useTransform(y, [0, 1], [15, -15]), { damping: 25, stiffness: 200 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-15, 15]), { damping: 25, stiffness: 200 });

  // Shine/Sheen overlay position springs
  const glossX = useSpring(useTransform(x, [0, 1], [0, 100]), { damping: 25, stiffness: 200 });
  const glossY = useSpring(useTransform(y, [0, 1], [0, 100]), { damping: 25, stiffness: 200 });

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
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, delay }}
        className="w-full h-full bg-white rounded-3xl border border-slate-200/80 overflow-hidden relative group select-none cursor-pointer will-change-transform"
        animate={{
          boxShadow: isHovered
            ? "0 30px 60px -12px rgba(15, 23, 42, 0.15), 0 18px 36px -18px rgba(15, 23, 42, 0.2), 0 0 0 1px rgba(15, 23, 42, 0.05)"
            : "0 10px 30px -10px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.03)",
        }}
      >
        {/* Dynamic Sheen / Light Highlight Overlay */}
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

        {/* Dynamic background lighting glow on hover */}
        <div className="absolute inset-x-0 -bottom-12 h-24 bg-gradient-to-t from-blue-50/40 via-slate-50/10 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* 3D Depth Card Inner Wrapper */}
        <div 
          style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }} 
          className={`h-full w-full relative z-10 ${className}`}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export const Team: React.FC = () => {
  return (
    <div className="space-y-16 py-8 animate-fade-in relative text-left">
      
      {/* Intro section */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <h2 className="text-2xl md:text-4xl font-serif font-black text-blue-950 leading-none">
          Leadership &amp; Team
        </h2>
        <div className="w-12 h-1 bg-blue-600 mx-auto mt-2"></div>
      </section>

      {/* Hierarchical Node Tree Diagram */}
      <section className="relative max-w-5xl mx-auto px-4">
        
        {/* Background connector line */}
        <div className="absolute top-12 bottom-12 left-1/2 w-0.5 bg-gradient-to-b from-neutral-200 to-neutral-400 -translate-x-1/2 hidden md:block"></div>

        {/* Apex Layer (Principal & Incharge) */}
        <div className="space-y-6 relative z-10">
          
          <div className="flex flex-col gap-8 max-w-md mx-auto">
            {/* Dr. S. M. Ganechari */}
            <TeamCard className="p-8 text-center flex flex-col items-center" delay={0.05}>
              <div 
                style={{ transform: "translateZ(45px)", transformStyle: "preserve-3d" }}
                className="w-36 h-36 mx-auto mb-5 relative rounded-full p-[4px] bg-gradient-to-tr from-slate-400 via-white to-slate-250 shadow-[0_16px_32px_rgba(15,23,42,0.22),_0_4px_10px_rgba(15,23,42,0.1),_inset_0_3px_6px_rgba(255,255,255,0.9),_inset_0_-3px_6px_rgba(15,23,42,0.15)] transition-all duration-300"
              >
                <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center font-serif text-4xl font-extrabold text-slate-800 overflow-hidden shadow-[inset_0_4px_10px_rgba(15,23,42,0.22)] border-2 border-white/95">
                  <span className="select-none text-slate-400">SG</span>
                  <img 
                    src={getProxiedImageUrl("https://lh3.googleusercontent.com/d/1q2tm2pyijmbNYhyfPDPIGLkQ08SDZz1E")} 
                    alt="Dr. S. M. Ganechari" 
                    className="absolute inset-0 w-full h-full object-cover rounded-full scale-100 group-hover:scale-115 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </div>
              
              <div style={{ transform: "translateZ(20px)" }} className="transition-transform duration-300">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Dr. S. M. Ganechari</h3>
                <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mt-1.5">Principal</p>
              </div>
            </TeamCard>

            {/* Dr. Nirmala Kamble */}
            <TeamCard className="p-8 text-center flex flex-col items-center" delay={0.1}>
              <div 
                style={{ transform: "translateZ(45px)", transformStyle: "preserve-3d" }}
                className="w-36 h-36 mx-auto mb-5 relative rounded-full p-[4px] bg-gradient-to-tr from-slate-400 via-white to-slate-250 shadow-[0_16px_32px_rgba(15,23,42,0.22),_0_4px_10px_rgba(15,23,42,0.1),_inset_0_3px_6px_rgba(255,255,255,0.9),_inset_0_-3px_6px_rgba(15,23,42,0.15)] transition-all duration-300"
              >
                <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center font-serif text-4xl font-extrabold text-slate-800 overflow-hidden shadow-[inset_0_4px_10px_rgba(15,23,42,0.22)] border-2 border-white/95">
                  <span className="select-none text-slate-400">NK</span>
                  <img 
                    src={getProxiedImageUrl("https://lh3.googleusercontent.com/d/1sF99cwp4zv-LhGmmYWT9SpuR0l23ZEXf")} 
                    alt="Dr. Nirmala Kamble" 
                    className="absolute inset-0 w-full h-full object-cover rounded-full scale-100 group-hover:scale-115 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </div>
              
              <div style={{ transform: "translateZ(20px)" }} className="transition-transform duration-300">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Dr. Nirmala Kamble</h3>
                <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mt-1.5">R&amp;D Incharge</p>
              </div>
            </TeamCard>
          </div>

        </div>

        {/* Mid-tier Divider Node (Hierarchical aesthetic) */}
        <div className="flex justify-center my-12 relative z-10">
          <div className="w-8 h-8 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
          </div>
        </div>

        {/* Faculty Executive Committee Layer */}
        <div className="space-y-8 relative z-10">
          
          <div className="text-center">
            <span className="text-[10px] font-bold text-neutral-800 bg-neutral-100 border border-neutral-300 px-3 py-1 rounded-full uppercase tracking-wider">
              Faculty Executive Committee
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {(
              [
                { 
                  init: "SD", 
                  title: "Asst. Prof. Smita Dandge", 
                  dept: "Dept. of CO Coordinator",
                  img: "https://lh3.googleusercontent.com/d/1BIc98lIqFgq_klI2X1c-cwo_krQoWRRw"
                },
                { 
                  init: "KS", 
                  title: "Asst. Prof. Kavita Singh", 
                  dept: "Dept. of ECE Coordinator",
                  img: "https://lh3.googleusercontent.com/d/1KEVrtdj4OJ7KlXM7QoDLavABEnEtUPXV"
                },
                { 
                  init: "SR", 
                  title: "Asst. Prof. S. B. Rajpurohit", 
                  dept: "Dept. of CSE (AIML) Coordinator",
                  img: "https://lh3.googleusercontent.com/d/1Tsnf3S7OgaRO0GdyhSncHAaMxoOX28w6"
                },
                { 
                  init: "VK", 
                  title: "Asst. Prof. V. K. Shah", 
                  dept: "Dept. of ES&H Coordinator",
                  img: "https://lh3.googleusercontent.com/d/1cfthID1AE8z3ephUXqC1SRIguZeHb1Zg"
                },
                { 
                  init: "IM", 
                  title: "Asst. Prof. Indrajeet Mahto", 
                  dept: "Dept. of CSE (AIML) Coordinator",
                  img: "https://lh3.googleusercontent.com/d/1DwS_n8UdzGb7eC1yu4llSHX3CKh1ZQUw"
                }
              ] as { init: string; title: string; dept: string; img?: string }[]
            ).map((f, i) => (
              <TeamCard key={f.title} className="p-6 md:p-8 flex flex-row items-center justify-start gap-5 md:gap-6 text-left" delay={i * 0.05}>
                <div 
                  style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
                  className="w-28 h-28 md:w-32 md:h-32 flex-shrink-0 relative rounded-full shadow-md transition-all duration-300 overflow-hidden bg-slate-100"
                >
                  <div className="w-full h-full rounded-full flex items-center justify-center font-bold text-lg md:text-xl relative">
                    <span className="absolute inset-0 flex items-center justify-center text-slate-400 select-none font-serif">{f.init}</span>
                    {f.img && (
                      <img 
                        src={getProxiedImageUrl(f.img)} 
                        alt={f.title} 
                        className="absolute inset-0 w-full h-full object-cover rounded-full z-10 scale-100 group-hover:scale-115 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    )}
                  </div>
                </div>
                
                <div style={{ transform: "translateZ(15px)" }} className="space-y-1 text-left transition-all duration-300">
                  <h4 className="text-base md:text-lg font-extrabold text-slate-900 leading-tight">{f.title}</h4>
                  <p className="text-xs md:text-sm text-slate-500 font-semibold tracking-wide">{f.dept}</p>
                </div>
              </TeamCard>
            ))}
          </div>

        </div>

        {/* Bottom divider node */}
        <div className="flex justify-center my-12 relative z-10">
          <div className="w-8 h-8 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
          </div>
        </div>

        {/* Student Executive Committee Layer */}
        <div className="space-y-8 relative z-10 font-sans">
          
          <div className="text-center">
            <span className="text-[10px] font-bold text-neutral-800 bg-neutral-100 border border-neutral-300 px-3 py-1 rounded-full uppercase tracking-wider">
              Student Executive Committee
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {(
              [
                { 
                  init: "SM", 
                  title: "SWAPNIL MAURYA", 
                  role: "President",
                  img: "https://tsecmumbai.in/img/faculty/Swapnil%20Maurya.webp"
                },
                { 
                  init: "LS", 
                  title: "LAVITRA SATAM", 
                  role: "Vice President",
                  img: "https://tsecmumbai.in/img/faculty/Lavitra%20Satam.webp"
                }
              ] as { init: string; title: string; role: string; img?: string }[]
            ).map((s, i) => (
              <TeamCard key={s.title} className="p-6 flex flex-row items-center justify-start gap-5 text-left" delay={0.1 + i * 0.05}>
                <div 
                  style={{ transform: "translateZ(35px)", transformStyle: "preserve-3d" }}
                  className="w-16 h-16 flex-shrink-0 relative rounded-full p-[2px] bg-gradient-to-tr from-slate-400 via-white to-slate-250 shadow-[0_8px_16px_rgba(15,23,42,0.12),_0_1.5px_4px_rgba(15,23,42,0.06),_inset_0_1.5px_3px_rgba(255,255,255,0.9),_inset_0_-1.5px_3px_rgba(15,23,42,0.1)] transition-all duration-300"
                >
                  <div className="w-full h-full rounded-full bg-slate-100 text-slate-800 flex items-center justify-center font-mono text-base font-bold overflow-hidden relative shadow-[inset_0_2px_5px_rgba(15,23,42,0.15)] border border-white/95">
                    <span className="absolute inset-0 flex items-center justify-center text-slate-400 select-none">{s.init}</span>
                    {s.img && (
                      <img 
                        src={getProxiedImageUrl(s.img)} 
                        alt={s.title} 
                        className="absolute inset-0 w-full h-full object-cover z-10 scale-100 group-hover:scale-115 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    )}
                  </div>
                </div>
                <div style={{ transform: "translateZ(15px)" }} className="space-y-1 text-left transition-all duration-300">
                  <h4 className="text-sm font-bold text-slate-900 tracking-tight text-left">{s.title}</h4>
                  <div className="text-[10px] font-black text-amber-700 uppercase tracking-widest bg-amber-50 rounded border border-amber-200 px-2.5 py-0.5 inline-block">
                    {s.role}
                  </div>
                </div>
              </TeamCard>
            ))}
          </div>

        </div>

      </section>

    </div>
  );
};
