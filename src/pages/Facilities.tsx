import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Download, Cpu, HardDrive, Settings, Layers, Minimize2, Eye, ShieldCheck, Microscope } from "lucide-react";

interface LabPhoto {
  title: string;
  photo: string;
}

const labPhotos: LabPhoto[] = [
  { 
    title: "Physics Lab", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/physics-lab.png"
  },
  { 
    title: "Chemistry Lab", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/chemistry-lab.png"
  },
  { 
    title: "CNC Lab", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/cnc-lab.png"
  },
  { 
    title: "Z-space", 
    photo: "https://tsecmumbai.in/img/infrastructure/arvr%20(1).jpg"
  },
  { 
    title: "AR/VR Simulation Lab", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/ar-vr-lab.png"
  },
  { 
    title: "AR/VR Spatial Computing Lab", 
    photo: "https://tsecmumbai.in/img/infrastructure/arvr%20(3).jpg"
  },
  { 
    title: "Immersive CAVE Room", 
    photo: "https://tsecmumbai.in/img/infrastructure/arvr%20(4).jpg"
  },
  { 
    title: "RAC Lab", 
    photo: "https://tsecmumbai.in/img/infrastructure/RAC%20lab.jpg"
  },
  { 
    title: "Engineering Drawing Hall", 
    photo: "https://tsecmumbai.in/img/infrastructure/Drawing%20hall.jpg"
  },
  { 
    title: "Electronics & Telecommunication Lab", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/electronics-lab.png"
  },
  { 
    title: "Electrical Engineering & Power Lab", 
    photo: "https://tsecmumbai.in/img/infrastructure/Elelctrical%20lab.jpg"
  },
  { 
    title: "First Year Engineering Workshop", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/first-year-workshop.png"
  },
  { 
    title: "Central Machine Shop", 
    photo: "https://tsecmumbai.in/img/infrastructure/Machine%20Shop.jpg"
  },
  { 
    title: "Mechanical Engineering & Fluid Mechanics Lab", 
    photo: "https://tsecmumbai.in/img/infrastructure/Mechanical%20Lab.jpg"
  },
  { 
    title: "Computer Lab 1", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/computer-lab-1.png"
  },
  { 
    title: "Computer Lab 2", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/computer-lab-2.png"
  },
  { 
    title: "Computer Lab 3", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/computer-lab-3.png"
  },
  { 
    title: "Computer Lab 4", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/computer-lab-4.png"
  },
  { 
    title: "Computer Lab 5", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/computer-lab-5.png"
  },
  { 
    title: "Computer Lab 6", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/computer-lab-6.png"
  },
  { 
    title: "Computer Lab 7", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/computer-lab-7.png"
  },
  { 
    title: "Computer Lab 8", 
    photo: "https://tsecmumbai.in/img/infrastructure/new/computer-lab-8.png"
  }
];

const fallbackImages: { [key: string]: string } = {
  "Physics Lab": "https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&auto=format&fit=crop&q=80",
  "Chemistry Lab": "https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?w=800&auto=format&fit=crop&q=80",
  "CNC Lab": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80",
  "Z-space": "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=800&auto=format&fit=crop&q=80",
  "AR/VR Simulation Lab": "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&auto=format&fit=crop&q=80",
  "AR/VR Spatial Computing Lab": "https://images.unsplash.com/photo-1478416272538-5f7e51dc5400?w=800&auto=format&fit=crop&q=80",
  "Immersive CAVE Room": "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80",
  "RAC Lab": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=80",
  "Engineering Drawing Hall": "https://images.unsplash.com/photo-1622737133809-d95047b9e673?w=800&auto=format&fit=crop&q=80",
  "Electronics & Telecommunication Lab": "https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?w=800&auto=format&fit=crop&q=80",
  "Electrical Engineering & Power Lab": "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800&auto=format&fit=crop&q=80",
  "First Year Engineering Workshop": "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&auto=format&fit=crop&q=80",
  "Central Machine Shop": "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&auto=format&fit=crop&q=80",
  "Mechanical Engineering & Fluid Mechanics Lab": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&auto=format&fit=crop&q=85",
  "Computer Lab 1": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop&q=80",
  "Computer Lab 2": "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=800&auto=format&fit=crop&q=80",
  "Computer Lab 3": "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&auto=format&fit=crop&q=80",
  "Computer Lab 4": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
  "Computer Lab 5": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80",
  "Computer Lab 6": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop&q=80",
  "Computer Lab 7": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80",
  "Computer Lab 8": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80"
};

export const Facilities: React.FC = () => {
  const [selectedLab, setSelectedLab] = useState<LabPhoto | null>(null);

  return (
    <div className="space-y-16 py-8 animate-fade-in relative text-left">
      
      {/* Page header */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <h2 className="text-xl md:text-3xl lg:text-4xl font-serif font-black text-[#4a040d] tracking-tight leading-none">
          Facilities &amp; Resources
        </h2>
        <div className="w-12 h-1 bg-[#c8922a] mx-auto mt-2"></div>
      </section>

      {/* Photo Gallery "Lab Photos" */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3 flex items-center gap-2">
          <Microscope className="w-5 h-5 text-[#7a0c1a]" />
          <h3 className="text-lg font-bold text-[#4a040d] uppercase tracking-tight font-serif">
            LABS PROVIDED BY US
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {labPhotos.map((lab, i) => (
            <motion.div
              key={lab.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedLab(lab)}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg shadow-red-950/5 relative group cursor-pointer flex flex-col justify-between"
            >
              <div className="relative overflow-hidden h-52">
                <img 
                  src={lab.photo} 
                  alt={lab.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    const fallback = fallbackImages[lab.title];
                    if (fallback) {
                      e.currentTarget.src = fallback;
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-80 z-10"></div>
                <span className="absolute bottom-4 right-4 p-2 bg-white/10 backdrop-blur-md rounded-xl text-white border border-white/20 hover:bg-white/20 transition-all z-20">
                  <Eye className="w-4 h-4" />
                </span>
              </div>
              <div className="p-5 flex-grow flex items-center justify-start">
                <h4 className="text-base font-bold text-[#4a040d] font-serif group-hover:text-[#7a0c1a] transition-colors leading-tight text-left">
                  {lab.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Downloadable Institutional Templates Column */}
      <section className="space-y-6 bg-white text-slate-800 rounded-3xl p-6 md:p-8 border border-slate-205 shadow-lg shadow-red-950/5">
        <div className="space-y-1.5 border-b border-slate-100 pb-4">
          <span className="text-[#7a0c1a] text-[10px] font-black uppercase tracking-widest block">Governance Forms</span>
          <h3 className="text-lg md:text-xl font-serif font-black text-[#4a040d] animate-fade-in">
            Intellectual &amp; Administrative Resources
          </h3>
          <p className="text-slate-600 text-[11px] max-w-sm">
            Download formal files and application dossiers required to secure lab access or file official patent queries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {[
            { name: "Patent Application Template", info: "DOCX · 2.4 MB", type: "form" },
            { name: "Research Publication Policy Guideline", info: "PDF · 1.1 MB", type: "pdf" },
            { name: "Seed Grant Request Form", info: "DOCX · 840 KB", type: "form" },
            { name: "Lab Usage Safety & Ethics Manual", info: "PDF · 1.5 MB", type: "pdf" },
            { name: "External Institutional MoU Template", info: "PDF · 1.9 MB", type: "pdf" },
            { name: "AICTE-RPS Proposal Blueprint Guide", info: "DOCX · 2.8 MB", type: "form" }
          ].map((res) => (
            <motion.div
              key={res.name}
              whileHover={{ scale: 1.02 }}
              className="bg-slate-50 rounded-2xl border border-slate-100 p-5 flex items-center justify-between gap-4 hover:border-rose-300 transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <div className="text-[9px] font-mono font-black uppercase text-[#7a0c1a] tracking-wider font-extrabold">{res.type}</div>
                <h4 className="text-xs font-bold text-[#4a040d] leading-tight">{res.name}</h4>
                <p className="text-[10px] text-slate-500">{res.info}</p>
              </div>
              <div className="p-2 bg-white border border-slate-200 hover:bg-rose-50 rounded-xl text-[#7a0c1a] transition-all">
                <Download className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox / Lab Detailed Modal */}
      <AnimatePresence>
        {selectedLab && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full border border-slate-200 shadow-2xl flex flex-col relative text-left"
            >
              <button 
                onClick={() => setSelectedLab(null)}
                className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-slate-200 text-slate-800 rounded-full border border-slate-100 transition-colors z-20 shadow-lg"
              >
                <Minimize2 className="w-4 h-4" />
              </button>

              <div className="h-96 relative">
                <img 
                  src={selectedLab.photo} 
                  alt={selectedLab.title} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const fallback = fallbackImages[selectedLab.title];
                    if (fallback) {
                      e.currentTarget.src = fallback;
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white space-y-1">
                  <h3 className="text-2xl font-bold font-serif text-white">{selectedLab.title}</h3>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
