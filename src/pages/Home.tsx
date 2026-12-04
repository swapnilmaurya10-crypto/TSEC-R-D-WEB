import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ChevronRight, Clock, Lightbulb, Handshake, Rocket, GraduationCap } from "lucide-react";
import { Canvas3DNodes } from "../components/Canvas3DNodes";
import { RdLogo, TsecLogo } from "../logos";

export const Home: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="space-y-16 py-4 animate-fade-in">
      
      {/* Hero Canvas with Interactive 3D Nodes background and rotating 3D R&D Cell Logo */}
      <section className="relative rounded-3xl bg-gradient-to-r from-[#3f030c] via-[#5e0716] to-[#3f030c] text-white min-h-[500px] flex items-center p-8 md:p-16 overflow-hidden shadow-2xl border border-[#c8922a]/40">
        <Canvas3DNodes />
        <div className="absolute inset-0 bg-gradient-to-r from-[#3f030c] via-[#3f030c]/80 to-transparent pointer-events-none z-1"></div>
        
        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Strategic Title & Catchphrases */}
          <div className="lg:col-span-7 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-inner"
            >
              <div className="w-6 h-6 rounded-full bg-white p-0.5 flex items-center justify-center overflow-hidden flex-shrink-0">
                <TsecLogo className="w-full h-full object-contain" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Thakur Shyamnarayan Engineering College
              </span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-black font-serif leading-tight tracking-tight uppercase md:whitespace-nowrap"
            >
              WELCOME TO R&D CELL
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link
                id="cta_explore_research_hero"
                to="/explore-research"
                className="bg-[#c8922a] hover:bg-[#e8b04a] text-slate-950 font-extrabold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-amber-500/20 hover:-translate-y-0.5 inline-flex items-center gap-1.5 text-xs md:text-sm uppercase tracking-wider whitespace-nowrap relative overflow-hidden group"
              >
                Explore Research Areas
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                id="cta_about_us_hero"
                to="/about"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 border border-white/15 hover:border-white/30 text-xs md:text-sm whitespace-nowrap"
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

          {/* Right Column: Rotating 3D Logo Block with Non-Mirrored Dual-Sided 3D Coin */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative group cursor-pointer" style={{ perspective: "1000px" }}>
              {/* Back ambient organic glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-rose-500/20 rounded-full blur-[80px] group-hover:blur-[100px] transition-all duration-700 pointer-events-none"></div>
              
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
                className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center filter drop-shadow-[0_15px_30px_rgba(200,146,42,0.35)]"
              >
                {/* 3D Coin - Front Face (Visible 0-90deg and 270-360deg) */}
                <div
                  className="absolute inset-0 flex items-center justify-center rounded-full bg-white shadow-2xl border-4 border-[#c8922a]/70 overflow-hidden"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "translateZ(3px)",
                  }}
                >
                  <RdLogo className="w-[85%] h-[85%] select-none pointer-events-none" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/0 via-white/10 to-white/0 pointer-events-none" />
                </div>

                {/* 3D Coin - Back Face (Pre-rotated 180deg so logo is unmirrored & upright during the back-half of the spin) */}
                <div
                  className="absolute inset-0 flex items-center justify-center rounded-full bg-white shadow-2xl border-4 border-[#c8922a]/70 overflow-hidden"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg) translateZ(3px)",
                  }}
                >
                  <RdLogo className="w-[85%] h-[85%] select-none pointer-events-none" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/0 via-white/10 to-white/0 pointer-events-none" />
                </div>

                {/* 3D Coin Center Rim */}
                <div
                  className="absolute inset-0 rounded-full bg-gradient-to-b from-[#e5ad35] via-[#a8741a] to-[#784e0e] -z-10 shadow-lg"
                  style={{
                    transform: "translateZ(0px)",
                  }}
                />

                {/* 3D Orbiting Rings */}
                <div
                  className="absolute -inset-2.5 rounded-full border border-dashed border-amber-500/30 animate-spin pointer-events-none"
                  style={{ animationDuration: "25s", transform: "translateZ(4px)" }}
                />
                <div
                  className="absolute -inset-1 rounded-full border-2 border-amber-500/40 border-t-amber-400 border-b-amber-500/20 animate-spin pointer-events-none"
                  style={{ animationDuration: "12s", transform: "translateZ(5px)" }}
                />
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
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-red-950/5 border border-slate-200/70 hover:border-rose-300 transition-all duration-300 relative overflow-hidden animate-fade-in"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <h3 className="text-lg md:text-xl font-bold font-serif text-[#4a040d] tracking-tight uppercase whitespace-nowrap">INTRODUCTION</h3>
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
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-red-950/5 border border-slate-200/70 hover:border-rose-300 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <h3 className="text-lg md:text-xl font-bold font-serif text-[#4a040d] tracking-tight uppercase whitespace-nowrap">OUR VISION</h3>
            </div>
            <div className="pl-1">
              <p className="text-slate-700 text-xs md:text-sm leading-relaxed italic font-serif pl-4 border-l-4 border-[#7a0c1a] font-medium">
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
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-red-950/5 border border-slate-200/70 hover:border-rose-300 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <h3 className="text-lg md:text-xl font-bold font-serif text-[#4a040d] tracking-tight uppercase whitespace-nowrap">OUR MISSION</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pl-1">
              {[
                { 
                  icon: Lightbulb, 
                  title: "Culture of Innovation", 
                  text: "Foster innovation through cutting-edge research and interdisciplinary exploration." 
                },
                { 
                  icon: Handshake, 
                  title: "Strategic Synergy", 
                  text: "Build collaborations with academia, industry, and government to address challenge matrices." 
                },
                { 
                  icon: Rocket, 
                  title: "Tech Evolution", 
                  text: "Develop transformative technologies and sustainable eco-solutions for industry." 
                },
                { 
                  icon: GraduationCap, 
                  title: "Empowerment", 
                  text: "Empower students and researchers with resources, mentorship, and translation pathways." 
                }
              ].map((m) => {
                const IconComponent = m.icon;
                return (
                  <div key={m.title} className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 flex flex-col justify-between hover:bg-white hover:border-rose-300 hover:shadow-md hover:shadow-red-950/5 transition-all duration-300 group">
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200/70 flex items-center justify-center mb-2.5 group-hover:bg-[#7a0c1a] group-hover:border-[#7a0c1a] transition-all duration-300 shadow-xs">
                        <IconComponent className="w-4 h-4 text-[#7a0c1a] group-hover:text-amber-300 transition-colors duration-300" strokeWidth={2.2} />
                      </div>
                      <h4 className="text-xs font-bold text-[#4a040d] uppercase mb-0.5">{m.title}</h4>
                      <p className="text-slate-600 text-[11px] leading-relaxed">{m.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Objectives Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-red-950/5 border border-slate-200/70 hover:border-rose-300 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <h3 className="text-lg md:text-xl font-bold font-serif text-[#4a040d] tracking-tight uppercase whitespace-nowrap">OBJECTIVES</h3>
            </div>
            <div className="space-y-3 pl-2">
              {[
                "Foster a culture of research and innovation.",
                "Facilitate funding and collaboration with external organizations.",
                "Organize workshops, seminars, and conferences to encourage research dissemination.",
                "Ensure the publication of research findings in reputed journals and conferences."
              ].map((obj, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7a0c1a] mt-2 flex-shrink-0 animate-pulse"></span>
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
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-red-950/5 border border-slate-200/70 hover:border-rose-300 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <h3 className="text-lg md:text-xl font-bold font-serif text-[#4a040d] tracking-tight uppercase whitespace-nowrap">QUALITY POLICY</h3>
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
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7a0c1a] mt-2 flex-shrink-0 animate-pulse"></span>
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
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-red-950/5 border border-slate-200/70 hover:border-rose-300 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <h3 className="text-lg md:text-xl font-bold font-serif text-[#4a040d] tracking-tight uppercase whitespace-nowrap">KEY ACTIVITIES</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-1">
              {[
                { 
                  num: "01", 
                  title: "National & International Conferences", 
                  text: "Organize National and International Conferences to facilitate scholarly exchange, academic dialogue, and knowledge dissemination." 
                },
                { 
                  num: "02", 
                  title: "STTPs, Workshops & Training", 
                  text: "Organize Short Term Training Programs (STTP), faculty development programs, and hands-on skill-enhancing workshops across emerging technologies." 
                },
                { 
                  num: "03", 
                  title: "Institutional & Laboratory Linkages", 
                  text: "Establish active linkages, MoUs, and collaborative research frameworks with other premier Institutes, Research Laboratories, and Industrial Organizations." 
                },
                { 
                  num: "04", 
                  title: "Paper Presentation Masterclasses", 
                  text: "Arrange seminars on research paper presentation techniques for faculty and students, rigorously designed to meet international standards." 
                },
                { 
                  num: "05", 
                  title: "Research Competitions & Student Inculcation", 
                  text: "Inculcate the concept and spirit of research among students and staff by organizing institutional and inter-collegiate paper presentation competitions." 
                },
                { 
                  num: "06", 
                  title: "Journal Publications & Scrutiny", 
                  text: "Encourage publication of research articles by identifying, screening, and sending deserving manuscript entries to reputed peer-reviewed journals." 
                },
                { 
                  num: "07", 
                  title: "Faculty Research Orientation", 
                  text: "Identify members of the faculty who have an orientation towards research activities and empower them with focused resources and mentoring." 
                },
                { 
                  num: "08", 
                  title: "Student Project Guidance & Incubation", 
                  text: "Scrutinize and guide student projects at department levels, suggesting strategic measures to develop and convert them into viable Research Projects." 
                },
                { 
                  num: "09", 
                  title: "AICTE Funding & Grant Proposals", 
                  text: "Facilitate the submission of research project reports and grant applications to AICTE and government bodies to secure funding and sponsorships." 
                },
                { 
                  num: "10", 
                  title: "IP Rights, Patents & Start-ups", 
                  text: "Facilitate intellectual property (IP) protection, patent filings, entrepreneurship, and commercialization pathways for innovative projects." 
                }
              ].map((act) => (
                <div key={act.num} className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 hover:bg-white hover:border-rose-300 hover:shadow-md hover:shadow-red-950/5 transition-all duration-300 flex gap-4 items-start">
                  <span className="text-xs font-mono font-bold text-[#7a0c1a] bg-rose-50 px-2 py-1 rounded-lg border border-rose-100 flex-shrink-0">{act.num}</span>
                  <div>
                    <h4 className="text-xs font-bold text-[#4a040d] uppercase mb-1">{act.title}</h4>
                    <p className="text-slate-600 text-[11px] leading-relaxed">{act.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </section>

      {/* RECENT EVENTS GRID */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#7a0c1a] whitespace-nowrap">Chronicles of Activities</span>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-[#4a040d] mt-1 whitespace-nowrap">Recent R&amp;D Events</h3>
          </div>
          <Link
            id="view_all_calendar_timeline"
            to="/events"
            className="text-[10px] font-black text-[#7a0c1a] uppercase tracking-widest bg-rose-50 hover:bg-rose-100 border border-rose-200 px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors"
          >
            Open Events Hub &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: "fdp-design-thinking", tag: "Academic", title: "FDP on “Innovating Teaching Pedagogy using Design Thinking”", date: "Dec 2025 – Jan 2026", color: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20" },
            { id: "fdp-research-methodology", tag: "Campus", title: "FDP on Insights into Research Methodology and Publication Ethics", date: "August 2025", color: "bg-rose-500/10 text-[#7a0c1a] border-rose-500/20" },
            { id: "fdp-ai-future", tag: "Campus", title: "FDP on AI FOR ALL: THE FUTURE BEGINS HERE.", date: "January 2025", color: "bg-amber-500/10 text-amber-800 border-amber-500/20" }
          ].map((ev, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              onClick={() => navigate("/events", { state: { openBrochureId: ev.id } })}
              className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-lg shadow-red-950/5 hover:border-rose-300 transition-all duration-300 flex flex-col justify-between min-h-[170px] group cursor-pointer"
            >
              <div>
                <span className={`inline-block border text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${ev.color}`}>
                  {ev.tag}
                </span>
                <h4 className="mt-3 text-sm md:text-base font-bold text-[#4a040d] leading-snug group-hover:text-[#7a0c1a] transition-colors font-serif">
                  {ev.title}
                </h4>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-mono text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-[#7a0c1a]" /> {ev.date}
                </span>
                <span className="text-[10px] font-extrabold uppercase text-[#7a0c1a] group-hover:underline">
                  Read More &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PARTNER WITH US CTA */}
      <section className="relative bg-gradient-to-br from-[#3f030c] via-[#5e0716] to-[#3f030c] rounded-3xl p-8 md:p-12 border border-[#c8922a]/40 text-center overflow-hidden">
        <Canvas3DNodes />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-5">
          <span className="inline-block bg-[#c8922a] text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded uppercase tracking-widest shadow-sm">
            partner with us
          </span>
          <h3 className="text-lg md:text-2xl font-serif font-black text-white leading-snug">
            We actively seek partnerships with industries, academic institutions, government bodies, and startups. Let's build something impactful together.
          </h3>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              id="cta_partner_bottom"
              to="/contact"
              className="bg-[#c8922a] hover:bg-[#e8b04a] text-slate-950 font-extrabold px-8 py-4 rounded-xl transition-all duration-200 inline-block text-xs uppercase tracking-widest shadow-lg shadow-amber-500/20"
            >
              partner with us
            </Link>
            <Link
              id="cta_view_mous"
              to="/ecosystem"
              className="bg-white/10 hover:bg-white/20 text-white font-extrabold px-8 py-4 rounded-xl transition-all duration-200 border border-white/15 hover:border-white/30 inline-block text-xs uppercase tracking-widest"
            >
              View Our MoUs &rarr;
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
