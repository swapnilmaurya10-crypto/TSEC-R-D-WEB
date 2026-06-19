import React, { useEffect, useState } from "react";
import { HashRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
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
import { PartnerWithUs } from "./pages/PartnerWithUs";
import { Events } from "./pages/Events";
import { PatentsPublications } from "./pages/PatentsPublications";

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
}

const NavLink: React.FC<NavLinkProps> = ({ to, children, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex-shrink-0 px-1 py-1.5 lg:px-1 lg:py-2 rounded-xl text-[7.8px] lg:text-[8.5px] xl:text-[9.5px] font-extrabold uppercase tracking-wider whitespace-nowrap transition-all duration-300 relative ${
        isActive 
          ? "bg-[#c8922a] text-slate-950 shadow-md shadow-amber-500/10 scale-[1.02]" 
          : "text-blue-100 hover:bg-white/10 hover:text-white"
      }`}
    >
      {children}
    </Link>
  );
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans transition-colors duration-200">
        
        {/* 1) TOP ALERT BANNER - SINGLE ELEMENT EXCLUSIVELY */}
        <div className="bg-blue-950/95 backdrop-blur-md text-white py-3.5 px-6 shadow-md overflow-hidden relative z-50 border-b border-[#c8922a]/30">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex-shrink-0 bg-[#c8922a] text-slate-950 px-3.5 py-1.5 text-xs font-black uppercase tracking-widest rounded-lg">
              Important Updates
            </div>
            <div className="flex-grow overflow-hidden relative h-6">
              <div className="absolute whitespace-nowrap animate-marquee font-black uppercase text-xs md:text-sm tracking-widest flex items-center gap-3">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
                UPCOMING STUDENT DEVELOPMENT PROGRAM ON RESEARCH ATTITUDE BUILDING
              </div>
            </div>
          </div>
        </div>
 
        {/* 2) SPACOIUS HEADER & SCALED HERO LOGOS */}
        <header className="bg-white border-b border-slate-200 shadow-md relative z-40">
          <div className="max-w-7xl mx-auto px-6 py-6 md:py-8 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Logo Left - TSEC Symbol */}
            <a href="https://tsecmumbai.in/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group cursor-pointer" id="header_logo_tsec">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 shadow-md group-hover:scale-105 transition-transform duration-300">
                <TsecLogo className="h-16 md:h-20 w-auto object-contain" />
              </div>
            </a>
 
            {/* Central Strategic Title Block */}
            <div className="text-center flex-1 max-w-xl">
              <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl font-black tracking-tight text-blue-950 font-serif leading-none whitespace-normal md:whitespace-nowrap">
                RESEARCH AND DEVELOPMENT CELL
              </h1>
              <p className="mt-2 text-[10px] md:text-xs font-extrabold text-[#c8922a] uppercase tracking-widest">
                "Pioneering Research. Empowering Innovation. Enabling Future."
              </p>
            </div>
 
            {/* Logo Right - R&D Badge */}
            <Link to="/explore-research" className="flex items-center gap-4 group cursor-pointer" id="header_logo_rd">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 shadow-md group-hover:scale-105 transition-transform duration-300">
                <RdLogo hideText={true} className="h-16 md:h-20 w-auto object-contain" />
              </div>
            </Link>
 
          </div>
 
          {/* GLOBAL NAVIGATION RAIL */}
          <nav className="bg-blue-900 border-t border-b border-blue-800/50">
            <div className="max-w-full lg:max-w-[1400px] mx-auto px-2 lg:px-4 flex items-center justify-between">
              
              {/* Desktop Scrollable Links */}
              <div className="hidden lg:flex items-center py-2 gap-0.5 lg:gap-1 xl:gap-1.5 w-full justify-between">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About Us</NavLink>
                <NavLink to="/team">Team</NavLink>
                <NavLink to="/explore-research">Research Areas</NavLink>
                <NavLink to="/facilities">Facilities &amp; Resources</NavLink>
                <NavLink to="/ecosystem">MoUs &amp; Collaborations</NavLink>
                <NavLink to="/academic-calendar">Academic Calendar</NavLink>
                <NavLink to="/patents-publications">Patents &amp; Publications</NavLink>
                <NavLink to="/events">Events</NavLink>
                <NavLink to="/partner">Partner With Us</NavLink>
                <NavLink to="/contact">Contact Us</NavLink>
              </div>
 
              {/* Mobile links toggle header */}
              <div className="lg:hidden flex items-center justify-between w-full py-3">
                <span className="text-xs font-black uppercase text-amber-500 tracking-widest">
                  Explore R&amp;D Navigation
                </span>
                <button 
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors"
                  id="mobile_menu_trigger"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
 
            </div>
          </nav>
          
          {/* Mobile responsive sidebar */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden border-t border-blue-900/50 bg-indigo-950/95 relative z-30"
              >
                <div className="px-6 py-4 flex flex-col gap-2 shadow-inner">
                  {[
                    { to: "/", label: "Home" },
                    { to: "/about", label: "About Us" },
                    { to: "/team", label: "Team" },
                    { to: "/explore-research", label: "Research Areas" },
                    { to: "/facilities", label: "Facilities & Resources" },
                    { to: "/ecosystem", label: "MoUs & Collaborations" },
                    { to: "/academic-calendar", label: "Academic Calendar" },
                    { to: "/patents-publications", label: "Patents & Publications" },
                    { to: "/events", label: "Events & Registration" },
                    { to: "/partner", label: "Partner With Us" },
                    { to: "/contact", label: "Contact Us" }
                  ].map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs font-black uppercase tracking-widest text-blue-100 hover:text-amber-400 block py-2 border-b border-white/5 last:border-none"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
 
        </header>

        {/* 3) ROUTING WRAPPERS & MAIN CONTENT VIEWS */}
        <main className="flex-grow max-w-7xl w-full mx-auto px-6 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/explore-research" element={<ExploreResearch />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/ecosystem" element={<Ecosystem />} />
            <Route path="/academic-calendar" element={<CalendarPage />} />
            <Route path="/patents-publications" element={<PatentsPublications />} />
            <Route path="/events" element={<Events />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/partner" element={<PartnerWithUs />} />
          </Routes>
        </main>

        {/* 4) UNIFIED STATED CONTACT FOOTER (REAL ADDRESS LOCKDOWN | NO ADMINISTRATIVE CLUTTER) */}
        <footer className="bg-indigo-950 text-blue-100/85 border-t border-blue-900/40 relative z-10">
          <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            
            {/* Column 1: Institutional Core Title & Slogan */}
            <div className="space-y-4 ml-[-24px]">
              <div className="flex items-center gap-4">
                <TsecLogo className="h-20 md:h-24 w-auto object-contain flex-shrink-0" />
                <div className="w-px h-12 bg-white/20 flex-shrink-0" />
                <RdLogo hideText={true} className="h-20 md:h-24 w-auto object-contain flex-shrink-0" />
                <div>
                  <h4 className="text-white text-sm md:text-base font-black tracking-tight uppercase leading-tight whitespace-nowrap ml-[-15px]">TSEC R&amp;D Cell</h4>
                  <p className="text-[6.5px] xs:text-[7.5px] md:text-[8.5px] text-blue-300 font-medium tracking-widest uppercase mt-1 whitespace-nowrap ml-[-14px]">RESEARCH • INNOVATION • EXCELLENCE</p>
                </div>
              </div>
              <p className="text-xs text-blue-200/90 leading-relaxed max-w-sm ml-[13px]">
                Cultivating a premier ecosystem of interdisciplinary technological exploration, scientific publication, and dynamic industrial synergy.
              </p>
            </div>

            {/* Column 2: Explicit Quick Navigation Links */}
            <div className="space-y-4">
              <h4 className="text-white text-xs font-extrabold tracking-wider uppercase">Direct Portals</h4>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                {[
                  { to: "/", label: "Home" },
                  { to: "/about", label: "About Us" },
                  { to: "/team", label: "Team" },
                  { to: "/explore-research", label: "Research Areas" },
                  { to: "/facilities", label: "Facilities" },
                  { to: "/ecosystem", label: "MoUs" },
                  { to: "/academic-calendar", label: "Calendar" },
                  { to: "/patents-publications", label: "Patents & Pubs" },
                  { to: "/events", label: "Events & Registration" },
                  { to: "/partner", label: "Partner" },
                  { to: "/contact", label: "Contact Us" }
                ].map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="text-left text-blue-300 hover:text-white transition-colors duration-250 cursor-pointer"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 3: Contact & Geographical Precision (Strict authorized details exclusively) */}
            <div className="space-y-4">
              <h4 className="text-white text-xs font-extrabold tracking-wider uppercase">Direct Office Inquiries</h4>
              <div className="space-y-2.5 text-xs text-blue-200">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#c8922a] flex-shrink-0" />
                  <a href="mailto:res.devp@tsecmumbai.in" className="font-mono text-blue-300 hover:text-white hover:underline transition-colors animate-fade-in">
                    res.devp@tsecmumbai.in
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#c8922a] flex-shrink-0" />
                  <a href="tel:+919820688441" className="font-mono text-blue-200 hover:text-white hover:underline transition-colors">
                    +91 9820 688441
                  </a>
                </div>
                <div className="flex items-start gap-2 max-w-sm">
                  <MapPin className="w-3.5 h-3.5 text-[#c8922a] flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed text-blue-200/90">
                    ZCT's Thakur Shyamnarayan Engineering College, Thakur Complex, West to Western Express Highway, Kandivali (E), Mumbai - 400 101.
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Copyright bar */}
          <div className="border-t border-blue-900/40 bg-blue-950 py-6 px-6">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-blue-400 font-extrabold uppercase tracking-widest">
              <span>© {new Date().getFullYear()} Thakur Shyamnarayan Engineering College R&amp;D. All Rights Reserved.</span>
              <div className="flex items-center gap-4">
                <span className="text-blue-300 font-serif normal-case font-bold">Kandivali East, Mumbai</span>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </Router>
  );
}
