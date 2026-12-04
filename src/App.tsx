import React, { useEffect, useState } from "react";
import { HashRouter as Router, Routes, Route, Link, Navigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, X, BookOpen, Clock, Calendar, Mail, Phone, MapPin, 
  ChevronRight, ArrowUpRight, HelpCircle, GraduationCap, Globe 
} from "lucide-react";
import { TsecLogo, RdLogo } from "./logos";

// Import Modular Pages
import { Home } from "./pages/Home";
import { ExploreResearch } from "./pages/ExploreResearch";
import { About } from "./pages/About";
import { Team } from "./pages/Team";
import { Facilities } from "./pages/Facilities";
import { Ecosystem } from "./pages/Ecosystem";
import { CalendarPage } from "./pages/CalendarPage";
import { Contact } from "./pages/Contact";
import { Events } from "./pages/Events";
import { PatentsPublications } from "./pages/PatentsPublications";
import { Footer } from "./components/Footer";

// Scroll Restoration Utility
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Navigation Link Helper for active states
interface NavLinkProps {
  to: string;
  children: React.ReactNode;
  onClick?: () => void;
  isScrolled?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ to, children, onClick, isScrolled }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex-shrink-0 px-1.5 py-1.5 lg:px-2 lg:py-2 rounded-xl text-[7.8px] lg:text-[8.5px] xl:text-[9.5px] font-extrabold uppercase tracking-wider whitespace-nowrap transition-all duration-300 relative ${
        isActive 
          ? "bg-[#c8922a] text-slate-950 shadow-md shadow-amber-500/20 scale-[1.03]" 
          : isScrolled
            ? "text-rose-100 hover:bg-white/15 hover:text-amber-300"
            : "text-rose-100 hover:bg-white/10 hover:text-white"
      }`}
    >
      {children}
    </Link>
  );
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 60);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((currentScrollY / totalHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans transition-colors duration-200">
        
        {/* 1) TOP ALERT BANNER - ROYAL RED & GOLD */}
        <div className="bg-[#3b030b]/95 backdrop-blur-md text-white py-3.5 px-6 shadow-md overflow-hidden relative z-40 border-b border-[#c8922a]/30">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex-shrink-0 bg-[#c8922a] text-slate-950 px-3.5 py-1.5 text-xs font-black uppercase tracking-widest rounded-lg shadow-sm">
              Important Updates
            </div>
            <div className="flex-grow overflow-hidden relative h-6">
              <div className="absolute whitespace-nowrap animate-marquee font-black uppercase text-xs md:text-sm tracking-widest flex items-center gap-3 text-rose-100">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
                UPCOMING STUDENT DEVELOPMENT PROGRAM ON RESEARCH ATTITUDE BUILDING
              </div>
            </div>
          </div>
        </div>
 
        {/* 2) SPACIOUS HEADER & SCALED HERO LOGOS */}
        <header className="bg-white border-b border-slate-200 shadow-sm relative z-30">
          <div className="max-w-7xl mx-auto px-6 py-6 md:py-8 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Logo Left - TSEC Symbol */}
            <a href="https://tsecmumbai.in/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group cursor-pointer" id="header_logo_tsec">
              <div className="p-2.5 bg-white rounded-2xl border border-slate-200 shadow-sm group-hover:scale-105 group-hover:border-red-200 transition-all duration-300 flex items-center justify-center">
                <TsecLogo className="h-16 md:h-20 w-auto object-contain" />
              </div>
            </a>
 
            {/* Central Strategic Title Block */}
            <div className="text-center flex-1 max-w-xl">
              <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl font-black tracking-tight text-[#4a040d] font-serif leading-none whitespace-normal md:whitespace-nowrap">
                RESEARCH AND DEVELOPMENT CELL
              </h1>
              <p className="mt-2 text-[10px] md:text-xs font-extrabold text-[#c8922a] uppercase tracking-widest">
                "Pioneering Research. Empowering Innovation. Enabling Future."
              </p>
            </div>
 
            {/* Logo Right - R&D Badge */}
            <Link to="/explore-research" className="flex items-center gap-4 group cursor-pointer" id="header_logo_rd">
              <div className="p-2.5 bg-white rounded-2xl border border-slate-200 shadow-sm group-hover:scale-105 group-hover:border-amber-200 transition-all duration-300 flex items-center justify-center">
                <RdLogo hideText={true} className="h-16 md:h-20 w-auto object-contain" />
              </div>
            </Link>
 
          </div>
        </header>

        {/* 3) DYNAMIC MOVABLE NAVIGATION TASKBAR (FLOATS AND FOLLOWS SMOOTHLY ON SCROLL UP/DOWN) */}
        <div className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "py-2 px-2 sm:px-4 max-w-[1440px] w-full mx-auto" 
            : "w-full"
        }`}>
          <nav className={`transition-all duration-300 relative overflow-hidden ${
            isScrolled
              ? "bg-[#6b071a]/95 backdrop-blur-md rounded-2xl shadow-2xl shadow-red-950/30 border border-[#c8922a]/50"
              : "bg-[#7a0c1a] border-t border-b border-[#5e0716]"
          }`}>
            <div className="max-w-full lg:max-w-[1400px] mx-auto px-2 lg:px-4 flex items-center justify-between">
              {/* Desktop Nav Links */}
              <div className="hidden lg:flex items-center py-2 gap-0.5 lg:gap-1 xl:gap-1.5 w-full justify-between">
                <NavLink to="/" isScrolled={isScrolled}>Home</NavLink>
                <NavLink to="/about" isScrolled={isScrolled}>About Us</NavLink>
                <NavLink to="/team" isScrolled={isScrolled}>Team</NavLink>
                <NavLink to="/explore-research" isScrolled={isScrolled}>Research Areas</NavLink>
                <NavLink to="/facilities" isScrolled={isScrolled}>Facilities &amp; Resources</NavLink>
                <NavLink to="/ecosystem" isScrolled={isScrolled}>MoUs &amp; Collaborations</NavLink>
                <NavLink to="/activity-calendar" isScrolled={isScrolled}>Activity Calendar</NavLink>
                <NavLink to="/patents-publications" isScrolled={isScrolled}>Patents &amp; Publications</NavLink>
                <NavLink to="/events" isScrolled={isScrolled}>Events</NavLink>
                <NavLink to="/contact" isScrolled={isScrolled}>Contact Us</NavLink>
              </div>

              {/* Mobile links toggle header */}
              <div className="lg:hidden flex items-center justify-between w-full py-2.5 px-2">
                <span className="text-xs font-black uppercase text-amber-400 tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                  Navigation Menu
                </span>
                <button 
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors border border-white/10"
                  id="mobile_menu_trigger"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>

            </div>

            {/* Dynamic Scroll Progress Bar under taskbar */}
            <div className="w-full bg-black/30 h-[2px]">
              <div 
                className="h-[2px] bg-gradient-to-r from-amber-400 via-amber-300 to-rose-300 transition-all duration-150 ease-out"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
          </nav>
          
          {/* Mobile responsive dropdown menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden mt-1.5 border border-[#c8922a]/40 bg-[#4a040d]/98 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden"
              >
                <div className="px-6 py-4 flex flex-col gap-2 shadow-inner">
                  {[
                    { to: "/", label: "Home" },
                    { to: "/about", label: "About Us" },
                    { to: "/team", label: "Team" },
                    { to: "/explore-research", label: "Research Areas" },
                    { to: "/facilities", label: "Facilities & Resources" },
                    { to: "/ecosystem", label: "MoUs & Collaborations" },
                    { to: "/activity-calendar", label: "Activity Calendar" },
                    { to: "/patents-publications", label: "Patents & Publications" },
                    { to: "/events", label: "Events" },
                    { to: "/contact", label: "Contact Us" }
                  ].map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs font-black uppercase tracking-widest text-rose-100 hover:text-amber-400 block py-2.5 border-b border-white/10 last:border-none"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 4) ROUTING WRAPPERS & MAIN CONTENT VIEWS */}
        <main className="flex-grow max-w-7xl w-full mx-auto px-6 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/explore-research" element={<ExploreResearch />} />
            <Route path="/blogs/*" element={<Navigate to="/events?section=blogs" replace />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/ecosystem" element={<Ecosystem />} />
            <Route path="/activity-calendar" element={<CalendarPage />} />
            <Route path="/academic-calendar" element={<CalendarPage />} />
            <Route path="/patents-publications" element={<PatentsPublications />} />
            <Route path="/events" element={<Events />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/partner" element={<Navigate to="/contact" replace />} />
          </Routes>
        </main>

        {/* 5) UNIFIED ROYAL RED & GOLD FOOTER */}
        <Footer />

      </div>
    </Router>
  );
}
