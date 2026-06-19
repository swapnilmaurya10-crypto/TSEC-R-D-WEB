import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ChevronRight, Clock } from "lucide-react";
import { Canvas3DNodes } from "../components/Canvas3DNodes";
import { RdLogo } from "../logos";

export const Home: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="space-y-16 py-4 animate-fade-in">
      
      {/* Hero Canvas with Interactive 3D Nodes background and rotating 3D R&D Cell Logo */}
      <section className="relative rounded-3xl bg-indigo-950 text-white min-h-[500px] flex items-center p-8 md:p-16 overflow-hidden shadow-2xl border border-blue-900/50">
        <Canvas3DNodes />
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950 via-indigo-950/80 to-transparent pointer-events-none z-1"></div>
        
        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Strategic Title & Catchphrases */}
          <div className="lg:col-span-7 space-y-5">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-black font-serif leading-tight tracking-tight uppercase md:whitespace-nowrap"
            >
              WELCOME TO R&D CELL
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-blue-100 text-sm md:text-base font-medium tracking-wide uppercase max-w-xl md:whitespace-nowrap pb-0 pr-0 pl-4"
            >
              of Thakur Shyamnarayan Engineering College
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link
                id="cta_explore_research_hero"
                to="/explore-research"
                className="bg-[#c8922a] hover:bg-[#e8b04a] text-slate-950 font-extrabold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-amber-500/10 hover:-translate-y-0.5 inline-flex items-center gap-1.5 text-xs md:text-sm uppercase tracking-wider whitespace-nowrap relative overflow-hidden group"
              >
                Explore Research Areas
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                id="cta_about_us_hero"
                to="/about"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-205 border border-white/15 hover:border-white/30 text-xs md:text-sm whitespace-nowrap"
              >
                About Us
              </Link>
              <Link
                id="cta_register_event"
                to="/events"
                className="bg-[#c8922a] hover:bg-[#b07e20] text-slate-950 font-extrabold px-6 py-3.5 rounded-xl transition-all duration-200 text-xs md:text-sm uppercase tracking-wider shadow-lg hover:shadow-amber-500/20 hover:-translate-y-0.5 whitespace-nowrap"
              >
                Register for an Event
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Rotating 3D Logo Block */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative group cursor-pointer" style={{ perspective: "1000px" }}>
              {/* Back ambient organic glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-blue-500/10 rounded-full blur-[80px] group-hover:blur-[100px] transition-all duration-700"></div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  rotateY: [0, 360],
                }}
                transition={{
                  opacity: { duration: 0.8 },
                  scale: { duration: 0.8 },
                  rotateY: {
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear"
                  }
                }}
                style={{
                  transformStyle: "preserve-3d"
                }}
                className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center filter drop-shadow-[0_15px_30px_rgba(200,146,42,0.25)]"
              >
                {/* Embedded Glassmorphism Disc */}
                <div className="absolute inset-0 bg-indigo-900/30 backdrop-blur-[2px] rounded-full border border-white/10 -z-10"></div>
                
                {/* 3D Orbiting Rings */}
                <div className="absolute -inset-2.5 rounded-full border border-dashed border-amber-500/20 animate-spin" style={{ animationDuration: "25s" }}></div>
                <div className="absolute -inset-1 rounded-full border-2 border-amber-500/30 border-t-amber-500 border-b-amber-500/10 animate-spin" style={{ animationDuration: "12s" }}></div>

                {/* Main Logo from logos.tsx */}
                <RdLogo className="w-[85%] h-[85%] select-none pointer-events-none" />

                {/* Shimmer flare effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* VERTICAL CORE STACK: ABOUT, VISION, MISSION, OBJECTIVES, QUALITY POLICY, KEY ACTIVITIES */}
      <section className="space-y-8">
        
        {/* Introduction Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-blue-900/5 border border-slate-200/60 hover:border-blue-300 transition-all duration-300 relative overflow-hidden animate-fade-in"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <h3 className="text-lg md:text-xl font-bold font-serif text-blue-950 tracking-tight uppercase whitespace-nowrap">INTRODUCTION</h3>
            </div>
            <p className="text-slate-700 text-xs md:text-sm leading-relaxed pl-1">
              The Research &amp; Development Cell at TSEC, established in 2024, plays a crucial role in fostering innovation, developing new knowledge, and building industry-academic partnerships. It provides students with a platform to develop, test, and commercialize innovative projects.
            </p>
          </div>
        </motion.div>

        {/* Vision Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-blue-900/5 border border-slate-200/60 hover:border-blue-300 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <h3 className="text-lg md:text-xl font-bold font-serif text-blue-950 tracking-tight uppercase whitespace-nowrap">OUR VISION</h3>
            </div>
            <div className="pl-1">
              <p className="text-slate-700 text-xs md:text-sm leading-relaxed italic font-serif pl-4 border-l-4 border-blue-700 font-medium">
                "To lead through pioneering research and strategic collaboration, creating transformative solutions that elevate industry and serve society."
              </p>
            </div>
          </div>
        </motion.div>

        {/* Mission Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-blue-900/5 border border-slate-200/60 hover:border-blue-300 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <h3 className="text-lg md:text-xl font-bold font-serif text-blue-950 tracking-tight uppercase whitespace-nowrap">OUR MISSION</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pl-1">
              {[
                { icon: "💡", title: "Culture of Innovation", text: "Foster innovation through cutting-edge research and interdisciplinary exploration." },
                { icon: "🤝", title: "Strategic Synergy", text: "Build collaborations with academia, industry, and government to address challenge matrices." },
                { icon: "🚀", title: "Tech Evolution", text: "Develop transformative technologies and sustainable eco-solutions for industry." },
                { icon: "🎓", title: "Empowerment", text: "Empower students and researchers with resources, mentorship, and translation pathways." }
              ].map((m) => (
                <div key={m.title} className="bg-slate-50 p-4 rounded-2xl border border-slate-205 flex flex-col justify-between hover:bg-white hover:border-blue-300 hover:shadow-md hover:shadow-blue-900/5 transition-all duration-300 group">
                  <div>
                    <span className="text-lg inline-block mb-1.5 p-1 bg-blue-50 rounded-xl border border-blue-100">{m.icon}</span>
                    <h4 className="text-xs font-bold text-blue-950 uppercase mb-0.5">{m.title}</h4>
                    <p className="text-slate-600 text-[11px] leading-relaxed">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Objectives Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-blue-900/5 border border-slate-200/60 hover:border-blue-300 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <h3 className="text-lg md:text-xl font-bold font-serif text-blue-950 tracking-tight uppercase whitespace-nowrap">OBJECTIVES</h3>
            </div>
            <div className="space-y-3 pl-2">
              {[
                "Foster a culture of research and innovation.",
                "Facilitate funding and collaboration with external organizations.",
                "Organize workshops, seminars, and conferences to encourage research dissemination.",
                "Ensure the publication of research findings in reputed journals and conferences."
              ].map((obj, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0 animate-pulse"></span>
                  <p className="text-slate-700 text-xs md:text-sm leading-relaxed">{obj}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Quality Policy Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-blue-900/5 border border-slate-200/60 hover:border-blue-300 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <h3 className="text-lg md:text-xl font-bold font-serif text-blue-950 tracking-tight uppercase whitespace-nowrap">QUALITY POLICY</h3>
            </div>
            <div className="space-y-3 pl-2">
              {[
                "To promote a culture of high-quality, ethical, and impactful research aligned with institutional goals and national priorities.",
                "To encourage interdisciplinary innovation and meaningful collaboration with academia, industry, and government bodies.",
                "To ensure continuous improvement in research processes, outcomes, and governance through regular review and evaluation.",
                "To empower students and faculty with mentorship, resources, and opportunities to translate research into practical and sustainable solutions.",
                "To deliver research outcomes that contribute to technological advancement and societal well-being."
              ].map((policy, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0 animate-pulse"></span>
                  <p className="text-slate-700 text-xs md:text-sm leading-relaxed">{policy}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Key Activities Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-blue-900/5 border border-slate-200/60 hover:border-blue-300 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <h3 className="text-lg md:text-xl font-bold font-serif text-blue-950 tracking-tight uppercase whitespace-nowrap">KEY ACTIVITIES</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-1">
              {[
                { num: "01", title: "Project Evaluation", text: "Evaluate student projects at department and institutional levels." },
                { num: "02", title: "Commercialization & IP", text: "Facilitate commercialization and intellectual property (IP) rights for innovative projects." },
                { num: "03", title: "Skill & Tech Workshops", text: "Organize skill-enhancing workshops, seminars, and hackathons at institutional, state, and AICTE levels." },
                { num: "04", title: "Start-ups & Venturing", text: "Promote start-ups, innovation, and entrepreneurship." }
              ].map((act) => (
                <div key={act.num} className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 hover:bg-white hover:border-blue-300 hover:shadow-md hover:shadow-blue-900/5 transition-all duration-300 flex gap-4 items-start">
                  <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg border border-blue-100 flex-shrink-0">{act.num}</span>
                  <div>
                    <h4 className="text-xs font-bold text-blue-950 uppercase mb-1">{act.title}</h4>
                    <p className="text-slate-600 text-[11px] leading-relaxed">{act.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </section>

      {/* RECENT EVENTS GRID: CARD DESIGNS MATCHING EXACT PROMPT EVENTS */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 whitespace-nowrap">Chronicles of Activities</span>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-blue-950 mt-1 whitespace-nowrap">Recent R&amp;D Events</h3>
          </div>
          <Link
            id="view_all_calendar_timeline"
            to="/events"
            className="text-[10px] font-black text-blue-700 uppercase tracking-widest bg-blue-50 hover:bg-blue-100 border border-blue-250 px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors"
          >
            Open Events Hub &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: "fdp-design-thinking", tag: "Academic", title: "FDP on “Innovating Teaching Pedagogy using Design Thinking”", date: "Dec 2025 – Jan 2026", color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
            { id: "fdp-research-methodology", tag: "Campus", title: "FDP on Insights into Research Methodology and Publication Ethics", date: "August 2025", color: "bg-blue-550/10 text-blue-600 border-blue-500/20" },
            { id: "fdp-ai-future", tag: "Campus", title: "FDP on AI FOR ALL: THE FUTURE BEGINS HERE.", date: "January 2025", color: "bg-amber-500/10 text-amber-700 border-amber-500/20" }
          ].map((ev, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              onClick={() => navigate("/events", { state: { openBrochureId: ev.id } })}
              className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-lg shadow-blue-900/5 hover:border-blue-300 transition-all duration-300 flex flex-col justify-between min-h-[170px] group cursor-pointer"
            >
              <div>
                <span className={`inline-block border text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${ev.color}`}>
                  {ev.tag}
                </span>
                <h4 className="mt-3 text-sm md:text-base font-bold text-blue-950 leading-snug group-hover:text-blue-700 transition-colors font-serif">
                  {ev.title}
                </h4>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-mono text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-blue-600" /> {ev.date}
                </span>
                <span className="text-[10px] font-extrabold uppercase text-blue-600 group-hover:underline">
                  Read More &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PARTNER WITH US CTA */}
      <section className="relative bg-gradient-to-br from-indigo-950 via-blue-950 to-indigo-900 rounded-3xl p-8 md:p-12 border border-blue-900/50 text-center overflow-hidden">
        <Canvas3DNodes />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-blue-500/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-5">
          <span className="inline-block bg-[#c8922a] text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded uppercase tracking-widest">
            partner with us
          </span>
          <h3 className="text-lg md:text-2xl font-serif font-black text-white leading-snug">
            We actively seek partnerships with industries, academic institutions, government bodies, and startups. Let's build something impactful together.
          </h3>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              id="cta_partner_bottom"
              to="/partner"
              className="bg-[#c8922a] hover:bg-[#e8b04a] text-slate-950 font-extrabold px-8 py-4 rounded-xl transition-all duration-200 inline-block text-xs uppercase tracking-widest shadow-lg shadow-amber-500/10"
            >
              partner with us
            </Link>
            <Link
              id="cta_view_mous"
              to="/ecosystem"
              className="bg-white/10 hover:bg-white/20 text-white font-extrabold px-8 py-4 rounded-xl transition-all duration-200 border border-white/10 hover:border-white/20 inline-block text-xs uppercase tracking-widest"
            >
              View Our MoUs &rarr;
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
