import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, FileText, Shield, Cpu, Layers, ExternalLink, Search, Sparkles } from "lucide-react";

interface Patent {
  title: string;
  appNumber: string;
  inventors: string;
  status: "Granted" | "Published";
  type: string;
  year: string;
  iconName: "Cpu" | "Shield" | "Layers";
}

interface Publication {
  title: string;
  authors: string;
  journal: string;
  indexes: ("Scopus Indexed" | "SCI Indexed" | "IEEE Xplore")[];
  doi: string;
  year: string;
  impactFactor?: string;
}

const patentsData: Patent[] = [
  {
    title: "Autonomous IoT Smart Irrigation and Soil Quality Monitor Grid",
    appNumber: "TEMP/2025/MUM/48201",
    inventors: "Dr. Nirmala Kamble, Swapnil Maurya, Lavitra Satam",
    status: "Granted",
    type: "Utility Patent",
    year: "2025",
    iconName: "Layers"
  },
  {
    title: "Adaptive Lattice-Based Post-Quantum Cryptographic Key Verification System",
    appNumber: "TEMP/2024/MUM/11956",
    inventors: "Dr. S. M. Ganechari, Dr. Nirmala Kamble, Asst. Prof. S. B. Rajpurohit",
    status: "Published",
    type: "Deep-Tech Security",
    year: "2024",
    iconName: "Shield"
  },
  {
    title: "Deep-Learning Edge-Device Optimization Framework for Micro-Diagnostics",
    appNumber: "TEMP/2024/MUM/88231",
    inventors: "Asst. Prof. Smita Dandge, Asst. Prof. Kavita Singh",
    status: "Granted",
    type: "Software/Hardware Paradigm",
    year: "2024",
    iconName: "Cpu"
  },
  {
    title: "Predictive Mechanical Wear & Vibration Assessment Module for Micro-Turbines",
    appNumber: "TEMP/2023/MUM/30452",
    inventors: "Asst. Prof. Laxman Khose, Dr. S. M. Ganechari",
    status: "Published",
    type: "Mechanical/IoT Engine",
    year: "2023",
    iconName: "Layers"
  }
];

const publicationsData: Publication[] = [
  {
    title: "High-Dimensional Feature Extraction for Distributed Logs in Enterprise Edge Networks",
    authors: "Dr. S. M. Ganechari, Asst. Prof. S. Jagtap",
    journal: "IEEE Transactions on Cloud Computing, Vol. 12, No. 3",
    indexes: ["IEEE Xplore", "SCI Indexed"],
    doi: "doi.org/10.1109/TCC.2025.3129845",
    year: "2025",
    impactFactor: "Impact Factor: 7.9"
  },
  {
    title: "Predictive Clustering Optimization Algorithms for Real-Time Precision Agricultural Arrays",
    authors: "Dr. Nirmala Kamble, Swapnil Maurya",
    journal: "International Journal of Smart Agricultural Engineering & Sensor Grids",
    indexes: ["Scopus Indexed"],
    doi: "doi.org/10.1016/j.ijsae.2024.102345",
    year: "2024",
    impactFactor: "Impact Factor: 4.2"
  },
  {
    title: "Security Verification Systems in Zero-Trust Edge Architectures using Machine Reasoning",
    authors: "Asst. Prof. Smita Dandge, Asst. Prof. S. B. Rajpurohit",
    journal: "Journal of Cybersecurity and Applied Lattice Systems, Vol. 8",
    indexes: ["Scopus Indexed", "SCI Indexed"],
    doi: "doi.org/10.1007/jcas.2024.091185",
    year: "2024",
    impactFactor: "Impact Factor: 5.6"
  },
  {
    title: "Design of Low-Power Wide-Area Arrays for Multi-Channel Urban Environmental Scanners",
    authors: "Asst. Prof. Kavita Singh, Lavitra Satam",
    journal: "UGC Care Peer-Reviewed Journal of Network Architectures",
    indexes: ["Scopus Indexed"],
    doi: "doi.org/10.1109/JSEN.2023.298341",
    year: "2023",
    impactFactor: "Impact Factor: 3.1"
  }
];

interface TablePublication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: string;
  type: "Journal" | "Conference";
}

const tablePublicationsData: TablePublication[] = [
  {
    id: "01",
    title: "Deep Learning Approaches for Medical Image Segmentation",
    authors: "Kamble N., Singh K. et al.",
    journal: "IEEE Access",
    year: "2025",
    type: "Journal"
  },
  {
    id: "02",
    title: "Autonomous UAV Navigation Using Convolutional Neural Networks",
    authors: "Shah V.K., Verma O. et al.",
    journal: "Elsevier Aerospace Science",
    year: "2025",
    type: "Journal"
  },
  {
    id: "03",
    title: "Blockchain for Secure Academic Records Management",
    authors: "Jagtap S., Dekhale Y. et al.",
    journal: "Int. Conf. on Blockchain",
    year: "2024",
    type: "Conference"
  },
  {
    id: "04",
    title: "Energy Harvesting in IoT-Based Sensor Networks",
    authors: "Dandge S., Kamble A.",
    journal: "IEEE Sensors Journal",
    year: "2024",
    type: "Journal"
  },
  {
    id: "05",
    title: "Smart Hotel Recommendation System Using AI",
    authors: "Rajpurohit S.B., Shrivastava A.",
    journal: "ICT in Hospitality Conf.",
    year: "2024",
    type: "Conference"
  },
  {
    id: "06",
    title: "Composite Material Behavior Under Cyclic Loading",
    authors: "Khose L., Singh T.",
    journal: "Journal of Materials Engg.",
    year: "2023",
    type: "Journal"
  },
  {
    id: "07",
    title: "Data-Driven Predictive Maintenance for Industrial IoT",
    authors: "Jagtap S., Shah V.K.",
    journal: "IEEE IoT Journal",
    year: "2023",
    type: "Journal"
  }
];

// Custom 3D tilt card for Patents
const PatentCard: React.FC<{ patent: Patent; index: number }> = ({ patent, index }) => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const mx = e.clientX - rect.left - rect.width / 2;
    const my = e.clientY - rect.top - rect.height / 2;
    const normX = mx / (rect.width / 2);
    const normY = my / (rect.height / 2);
    setCoords({ x: normX * 8, y: normY * -8 });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case "Cpu": return <Cpu className="w-6 h-6 text-[#7a0c1a]" />;
      case "Shield": return <Shield className="w-6 h-6 text-[#7a0c1a]" />;
      case "Layers": return <Layers className="w-6 h-6 text-[#7a0c1a]" />;
      default: return <Cpu className="w-6 h-6 text-[#7a0c1a]" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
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
      className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-lg shadow-red-950/5 relative overflow-hidden group cursor-pointer hover:border-rose-300 transition-all animate-fade-in"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl pointer-events-none"></div>
      
      <div style={{ transform: "translateZ(30px)" }} className="space-y-4 font-sans text-left">
        {/* Header Icon + Badge row */}
        <div className="flex items-center justify-between">
          <div className="p-3 bg-rose-50 rounded-2xl border border-rose-200 inline-block">
            {renderIcon(patent.iconName)}
          </div>
          <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
            patent.status === "Granted"
              ? "bg-emerald-50 text-emerald-700 border-emerald-100"
              : "bg-rose-50 text-[#7a0c1a] border-rose-200"
          }`}>
            Status: {patent.status}
          </span>
        </div>

        {/* Content Details */}
        <div className="space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#7a0c1a]">{patent.type}</span>
          <h4 className="text-base font-bold text-[#4a040d] font-serif leading-snug group-hover:text-[#7a0c1a] transition-colors">
            {patent.title}
          </h4>
        </div>

        <div className="border-t border-slate-100 pt-4 space-y-2 text-xs">
          <div>
            <span className="text-slate-500 font-medium">Application Number:</span>
            <p className="font-mono font-bold text-slate-700 mt-0.5">{patent.appNumber}</p>
          </div>
          <div>
            <span className="text-slate-500 font-medium">Inventors (Faculty / Students):</span>
            <p className="text-slate-600 font-medium mt-0.5">{patent.inventors}</p>
          </div>
        </div>

        <div className="pt-2 text-[10px] text-slate-500 flex items-center justify-between font-mono">
          <span>TSEC Intellectual Property System</span>
          <span>Filing Year {patent.year}</span>
        </div>
      </div>
    </motion.div>
  );
};

export const PatentsPublications: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"patents" | "publications">("patents");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPatents = patentsData.filter(pat => 
    pat.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    pat.inventors.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pat.appNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPublications = publicationsData.filter(pub => 
    pub.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    pub.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pub.journal.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTablePublications = tablePublicationsData.filter(pub => 
    pub.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    pub.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pub.journal.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pub.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pub.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-12 py-4 animate-fade-in text-left">
      
      {/* Intro Header Section */}
      <section className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="text-xl md:text-3xl lg:text-4xl font-serif font-black text-[#4a040d] tracking-tight leading-none">
          Patents &amp; Publications
        </h2>
        <div className="w-12 h-1 bg-[#c8922a] mx-auto mt-2"></div>
      </section>

      {/* Dynamic 3D Tab Menu */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto border-b border-slate-200 pb-2">
        <div className="flex bg-slate-100/40 p-2 rounded-2xl border-2 border-slate-800 gap-2 w-full sm:w-auto shadow-sm">
          <button
            onClick={() => { setActiveTab("patents"); setSearchQuery(""); }}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md font-sans border-2 ${
              activeTab === "patents"
                ? "bg-white text-[#4a040d] border-[#4a040d] border-b-4 border-b-[#7a0c1a]"
                : "bg-slate-50 text-slate-900 border-slate-800 hover:border-[#7a0c1a] hover:text-[#4a040d]"
            }`}
          >
            <Award className="w-4 h-4" />
            Intellectual Property ({patentsData.length})
          </button>
          <button
            onClick={() => { setActiveTab("publications"); setSearchQuery(""); }}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md font-sans border-2 ${
              activeTab === "publications"
                ? "bg-white text-[#4a040d] border-[#4a040d] border-b-4 border-b-[#7a0c1a]"
                : "bg-slate-50 text-slate-900 border-slate-800 hover:border-[#7a0c1a] hover:text-[#4a040d]"
            }`}
          >
            <FileText className="w-4 h-4" />
            Research Publications ({publicationsData.length + tablePublicationsData.length})
          </button>
        </div>

        {/* Dynamic Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={activeTab === "patents" ? "Search patents..." : "Search papers..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 placeholder-slate-400 text-slate-800 rounded-xl py-2 px-10 text-xs focus:outline-hidden focus:bg-white focus:border-[#7a0c1a] font-medium font-sans"
          />
        </div>
      </div>

      {/* Tab Panels */}
      <div className="max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === "patents" && (
            <motion.div
              key="patents-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {filteredPatents.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 text-slate-500 text-xs">
                  No patents found matching your search term.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredPatents.map((pat, idx) => (
                    <PatentCard key={pat.appNumber} patent={pat} index={idx} />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "publications" && (
            <motion.div
              key="publications-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              {/* Publication Table Section */}
              <div className="space-y-4">
                <div className="border-l-4 border-[#7a0c1a] pl-3 py-1">
                  <h3 className="text-base font-extrabold text-[#4a040d] tracking-tight uppercase font-serif">
                    Research &amp; Technical Conference Index
                  </h3>
                  <p className="text-slate-600 text-[11px] font-sans">
                    Indexed journals and international symposium proceedings authored by TSEC faculty &amp; fellows.
                  </p>
                </div>

                {filteredTablePublications.length === 0 ? (
                  <div className="text-center py-10 bg-white rounded-3xl border border-slate-200 text-slate-500 text-xs">
                    No publications found in index matching your search term.
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-lg shadow-red-950/5">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 text-[10px] md:text-xs font-bold uppercase tracking-wider font-sans">
                            <th className="py-3 px-4 w-12 text-center">#</th>
                            <th className="py-3 px-4 min-w-[220px]">Title</th>
                            <th className="py-3 px-4 min-w-[150px]">Authors</th>
                            <th className="py-3 px-4 min-w-[180px]">Journal / Conference</th>
                            <th className="py-3 px-4 w-20 text-center">Year</th>
                            <th className="py-3 px-4 w-24 text-center">Type</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-[11px] md:text-xs text-slate-600 font-sans">
                          {filteredTablePublications.map((pub) => (
                            <tr 
                              key={pub.id}
                              className="hover:bg-slate-50/50 transition-colors group"
                            >
                              <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-500">
                                {pub.id}
                              </td>
                              <td className="py-3.5 px-4 font-bold text-[#4a040d] leading-snug group-hover:text-[#7a0c1a] transition-colors">
                                {pub.title}
                              </td>
                              <td className="py-3.5 px-4 text-[#7a0c1a] font-medium leading-relaxed">
                                {pub.authors}
                              </td>
                              <td className="py-3.5 px-4 text-slate-700 italic font-serif">
                                {pub.journal}
                              </td>
                              <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-600">
                                {pub.year}
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                <span className={`inline-block text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                                  pub.type === "Journal"
                                    ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                                    : "bg-rose-50 text-[#7a0c1a] border-rose-200"
                                }`}>
                                  {pub.type}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              {/* Original Card Section */}
              <div className="space-y-4 pt-4 border-t border-slate-200">
                <div className="border-l-4 border-[#7a0c1a] pl-3 py-1">
                  <h3 className="text-base font-extrabold text-[#4a040d] tracking-tight uppercase font-serif">
                    Featured High-Impact Scholarly Journals
                  </h3>
                  <p className="text-slate-600 text-[11px] font-sans">
                    Highly cited original research volumes on specialized topics published in world-renowned scientific repositories.
                  </p>
                </div>

                {filteredPublications.length === 0 ? (
                  <div className="text-center py-10 bg-white rounded-3xl border border-slate-200 text-slate-500 text-xs">
                    No featured articles found matching your search term.
                  </div>
                ) : (
                  <div className="space-y-5">
                    {filteredPublications.map((pub, idx) => (
                      <motion.div
                        key={pub.doi}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        className="bg-white border border-slate-200 rounded-3xl p-6 shadow-lg shadow-red-950/5 hover:border-rose-300 transition-all flex flex-col md:flex-row justify-between gap-6"
                      >
                        <div className="space-y-3 flex-1 font-sans">
                          <div className="flex flex-wrap items-center gap-2">
                            {pub.indexes.map((tag) => (
                              <span
                                key={tag}
                                className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-50 text-[#7a0c1a] border border-rose-200"
                              >
                                {tag}
                              </span>
                            ))}
                            {pub.impactFactor && (
                              <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-50 text-[#7a0c1a] border border-rose-200">
                                {pub.impactFactor}
                              </span>
                            )}
                            <span className="text-[10px] font-mono text-slate-500 ml-auto md:ml-0 font-bold">
                              {pub.year}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-base font-bold text-[#4a040d] leading-snug">
                              {pub.title}
                            </h4>
                            <p className="text-xs font-semibold text-[#7a0c1a] mt-1">
                              Authors: <span className="text-slate-600 font-medium">{pub.authors}</span>
                            </p>
                            <p className="text-xs text-slate-500 italic mt-0.5 font-serif">
                              {pub.journal}
                            </p>
                          </div>
                        </div>

                        <div className="flex md:flex-col items-start md:items-end justify-between md:justify-center gap-3 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-slate-100 md:pl-6 leading-none">
                          <div className="text-left md:text-right font-mono">
                            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold block">Standard Identifier</span>
                            <span className="text-[11px] text-slate-700 font-bold mt-1 uppercase tracking-wide inline-block">{pub.doi.replace("doi.org/", "DOI: ")}</span>
                          </div>
                          <a
                            href="https://dx.doi.org"
                            target="_blank"
                            referrerPolicy="no-referrer"
                            rel="noopener noreferrer"
                            className="px-3.5 py-2 bg-[#4a040d] hover:bg-[#3b030b] text-white transition-colors rounded-xl text-[10px] uppercase tracking-widest font-black flex items-center gap-1.5 shadow-sm font-sans"
                          >
                            Read Paper <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};
