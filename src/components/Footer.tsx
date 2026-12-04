import React from "react";
import { Link } from "react-router-dom";
import { 
  Mail, Phone, MapPin, Clock, ArrowUpRight, ChevronRight 
} from "lucide-react";
import { TsecLogo, RdLogo } from "../logos";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#240307] text-rose-100/90 border-t border-[#6b071a]/50 relative overflow-hidden z-10">
      {/* Right-Side Ambient Background Fill */}
      <div 
        className="absolute right-0 top-0 bottom-0 w-full sm:w-2/3 lg:w-1/2 pointer-events-none select-none overflow-hidden z-0"
        aria-hidden="true"
      >
        {/* Soft Radial Warm Gold & Deep Wine Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_50%,rgba(200,146,42,0.18),rgba(107,7,26,0.35)_45%,transparent_75%)]" />

        {/* Fine Research Tech Dot Matrix Pattern */}
        <svg 
          className="absolute inset-0 w-full h-full text-amber-400 opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="footer-tech-dots" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="currentColor" />
            </pattern>
            <linearGradient id="footer-dot-fade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fff" stopOpacity="0" />
              <stop offset="40%" stopColor="#fff" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#fff" stopOpacity="1" />
            </linearGradient>
            <mask id="footer-dot-mask">
              <rect width="100%" height="100%" fill="url(#footer-dot-fade)" />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-tech-dots)" mask="url(#footer-dot-mask)" />
        </svg>

        {/* Large Decorative Research Emblem / Orbit Watermark */}
        <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-[420px] h-[420px] lg:w-[500px] lg:h-[500px] opacity-[0.08] text-amber-300">
          <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" className="w-full h-full">
            {/* Concentric Coordinate Rings */}
            <circle cx="200" cy="200" r="190" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="200" cy="200" r="160" strokeWidth="1.5" />
            <circle cx="200" cy="200" r="130" strokeWidth="1" strokeDasharray="2 4" />
            <circle cx="200" cy="200" r="95" strokeWidth="1.5" />
            <circle cx="200" cy="200" r="55" strokeWidth="1" strokeDasharray="6 6" />
            <circle cx="200" cy="200" r="20" strokeWidth="2" />

            {/* Crosshairs & Calibration Axes */}
            <line x1="200" y1="5" x2="200" y2="395" strokeWidth="1" strokeDasharray="4 8" />
            <line x1="5" y1="200" x2="395" y2="200" strokeWidth="1" strokeDasharray="4 8" />
            <line x1="60" y1="60" x2="340" y2="340" strokeWidth="0.75" strokeDasharray="2 6" />
            <line x1="60" y1="340" x2="340" y2="60" strokeWidth="0.75" strokeDasharray="2 6" />

            {/* Elliptical Atomic Orbits */}
            <ellipse cx="200" cy="200" rx="175" ry="60" strokeWidth="1.2" transform="rotate(30 200 200)" />
            <ellipse cx="200" cy="200" rx="175" ry="60" strokeWidth="1.2" transform="rotate(-30 200 200)" />
            <ellipse cx="200" cy="200" rx="175" ry="60" strokeWidth="1.2" transform="rotate(90 200 200)" />

            {/* Orbiting Nodes */}
            <circle cx="350" cy="285" r="5" fill="currentColor" />
            <circle cx="50" cy="115" r="4" fill="currentColor" />
            <circle cx="200" cy="25" r="4.5" fill="currentColor" />
            <circle cx="285" cy="150" r="3.5" fill="currentColor" />
            <circle cx="115" cy="250" r="3.5" fill="currentColor" />

            {/* Compass / Gear Star Accents */}
            <polygon points="200,40 205,190 360,200 205,210 200,360 195,210 40,200 195,190" fill="currentColor" fillOpacity="0.1" strokeWidth="1" />
          </svg>
        </div>

        {/* Diagonal Light Streak */}
        <div className="absolute right-0 top-0 w-80 h-full bg-gradient-to-l from-amber-500/[0.04] via-rose-500/[0.03] to-transparent transform -skew-x-12" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Institutional Core Title & Slogan */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white rounded-xl shadow-md flex-shrink-0 flex items-center justify-center">
                <TsecLogo className="h-14 md:h-16 w-auto object-contain" />
              </div>
              <div className="w-px h-12 bg-rose-400/20 flex-shrink-0" />
              <div className="p-1.5 bg-white rounded-xl shadow-md flex-shrink-0 flex items-center justify-center">
                <RdLogo hideText={true} className="h-14 md:h-16 w-auto object-contain" />
              </div>
              <div>
                <h4 className="text-white text-sm md:text-base font-black tracking-tight uppercase leading-tight whitespace-nowrap">
                  TSEC R&amp;D Cell
                </h4>
                <p className="text-[7.5px] md:text-[8.5px] text-amber-400 font-bold tracking-widest uppercase mt-1 whitespace-nowrap">
                  RESEARCH • INNOVATION • EXCELLENCE
                </p>
              </div>
            </div>

            <p className="text-xs text-rose-200/90 leading-relaxed max-w-md">
              Cultivating a premier ecosystem of interdisciplinary technological exploration, scientific publication, and dynamic industrial synergy.
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="px-2.5 py-1 bg-white/5 border border-rose-300/20 rounded-lg text-[10px] font-bold text-amber-300">
                AICTE Approved
              </span>
              <span className="px-2.5 py-1 bg-white/5 border border-rose-300/20 rounded-lg text-[10px] font-bold text-rose-200">
                Univ. of Mumbai
              </span>
              <span className="px-2.5 py-1 bg-white/5 border border-rose-300/20 rounded-lg text-[10px] font-bold text-amber-300">
                DTE: 3475
              </span>
            </div>
          </div>

          {/* Column 2: Direct Quick Navigation Portals */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-xs font-extrabold tracking-wider uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c8922a]"></span>
              Direct Portals
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs font-semibold">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                { to: "/team", label: "Team" },
                { to: "/explore-research", label: "Research Areas" },
                { to: "/facilities", label: "Facilities" },
                { to: "/ecosystem", label: "MoUs" },
                { to: "/activity-calendar", label: "Activity Calendar" },
                { to: "/patents-publications", label: "Patents & Pubs" },
                { to: "/events", label: "Events" },
                { to: "/contact", label: "Contact Us" }
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-left text-rose-200 hover:text-amber-300 hover:translate-x-0.5 transition-all duration-200 cursor-pointer flex items-center gap-1 group"
                >
                  <ChevronRight className="w-2.5 h-2.5 text-amber-400/60 group-hover:text-amber-300 transition-colors" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Contact & Geographical Precision */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-white text-xs font-extrabold tracking-wider uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c8922a]"></span>
              Direct Office Inquiries
            </h4>
            <div className="space-y-3 text-xs text-rose-200">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#c8922a] flex-shrink-0" />
                <a 
                  href="mailto:res.devp@tsecmumbai.in" 
                  className="font-mono text-rose-200 hover:text-amber-300 hover:underline transition-colors"
                >
                  res.devp@tsecmumbai.in
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#c8922a] flex-shrink-0" />
                <a 
                  href="tel:+919820688441" 
                  className="font-mono text-rose-200 hover:text-amber-300 hover:underline transition-colors"
                >
                  +91 9820 688441
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c8922a] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed text-rose-200/90">
                  ZCT's Thakur Shyamnarayan Engineering College, Thakur Complex, Kandivali (E), Mumbai - 400 101.
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-rose-200/80">
                <Clock className="w-4 h-4 text-[#c8922a] flex-shrink-0" />
                <span>Mon – Sat: 9:00 AM – 5:00 PM</span>
              </div>
              <div className="pt-1">
                <a
                  href="https://maps.google.com/?q=Thakur+Shyamnarayan+Engineering+College+Kandivali+East+Mumbai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-300 hover:text-amber-200 hover:underline transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Campus Directions on Google Maps</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright bar */}
      <div className="border-t border-[#4a040d] bg-[#180205] py-5 px-6 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-rose-300/80 font-extrabold uppercase tracking-widest">
          <span>© {new Date().getFullYear()} Thakur Shyamnarayan Engineering College R&amp;D. All Rights Reserved.</span>
          <div className="flex items-center gap-3">
            <span className="text-amber-400 font-serif normal-case font-bold">Kandivali East, Mumbai</span>
            <span className="text-rose-500">•</span>
            <span className="text-rose-300/70">ISO 9001:2015</span>
            <span className="text-rose-500">•</span>
            <span className="text-rose-300/70">NAAC Accredited</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
