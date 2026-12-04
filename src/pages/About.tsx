import React from "react";
import { motion } from "motion/react";
import { Shield, BookOpen, GraduationCap, Award, Quote } from "lucide-react";
import { TsecLogo, RdLogo } from "../logos";

// Helper function to proxy external images via weserv.nl to bypass CORS/hotlinking locks
const getProxiedImageUrl = (url: string): string => {
  if (!url) return "";
  if (url.startsWith("http")) {
    return `https://images.weserv.nl/?url=${encodeURIComponent(url)}`;
  }
  return url;
};

export const About: React.FC = () => {
  return (
    <div className="space-y-16 py-8 max-w-5xl mx-auto animate-fade-in text-left">
      
      {/* Visual Header */}
      <section className="text-center space-y-3">
        <h2 className="text-xl md:text-3xl lg:text-4xl font-serif font-black text-[#4a040d] tracking-tight leading-none whitespace-nowrap">
          About Us
        </h2>
        <div className="w-12 h-1 bg-[#c8922a] mx-auto mt-2"></div>
      </section>
 
      {/* Structured Minimal Core Grid Rows */}
      <div className="space-y-12">
        
        {/* Section 1: ABOUT TSEC */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-red-950/5 border border-slate-200/70 hover:border-rose-300 transition-all duration-300 space-y-4 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="p-2 bg-rose-50 rounded-xl text-[#7a0c1a] border border-rose-100">
              <GraduationCap className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-black font-serif text-[#4a040d] tracking-tight uppercase whitespace-nowrap">
              ABOUT TSEC
            </h3>
          </div>
 
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
            <div className="lg:col-span-7 space-y-4 text-slate-700 text-xs md:text-sm leading-relaxed text-justify">
              <p>
                Thakur Shyamnarayan Engineering College (TSEC) is a Hindi Linguistic Minority Institute under Zagdu Singh Charitable Trust, approved by All India Council for Technical Education (AICTE), recognized by the Government of Maharashtra, and affiliated with the University of Mumbai, where innovation meets expertise. Our institute stands as a beacon of excellence in engineering and technology education by conversion of a Diploma institute (Thakur Polytechnic- established in 1998) into a Degree Institute under Thakur Education Group (TEG) to provide a comprehensive curriculum, state-of-the-art facilities, and a conducive learning environment aimed at nurturing the next generation of aspiring engineers, visionaries who will come together to embark on their journey of exploration, creativity, and transformation. Our institute has recognized the growing demand for skilled engineering and the need to cater to evolving industry requirements. We strive continuously to play a pivotal role in driving technological advancements, fostering innovation across various sectors, and making meaningful contributions to the society.
              </p>
              <p>
                We strive to equip our students with the tools they need to thrive in a rapidly evolving world through Our state-of-the-art infrastructure, technical laboratories, workshops, and hands-on learning to reinforce theoretical concepts, develop practical skills, and inspire innovation through cutting-edge technical education, groundbreaking research, and real-world application. The institute will prioritize industry collaborations, research initiatives, and experiential learning opportunities to ensure our graduates are well-equipped to tackle real-world challenges. Our faculty, who are renowned for their expertise and dedication, will continue to mentor and guide students in their academic and personal growth. Our degree programs will broaden not only academic horizons but also open doors to enhanced career prospects and further studies.
              </p>
              <p>
                We envision offering specialized AICTE-approved courses as per the New Education Policy (NEP-2020) encompassing various disciplines of engineering, with a focus on fostering holistic learning experiences and adapting to the evolving needs of the industry. This marks a significant milestone in our journey towards excellence in catering to the interests and aspirations of aspiring engineers.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-5 sticky top-4">
              <div className="relative group overflow-hidden rounded-2xl border border-slate-200 shadow-xl">
                <img
                  src={getProxiedImageUrl("https://lh3.googleusercontent.com/d/1NWEXPhC8cXnsN4K1sd6IUd2933_YpnNB")}
                  alt="TSEC College Building"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[380px] object-cover rounded-2xl hover:scale-[1.01] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent pointer-events-none"></div>
              </div>
              
              <div className="flex flex-col items-center justify-center p-6 sm:p-8 bg-white rounded-2xl border border-slate-200/80 shadow-md" id="about_logo_container">
                <TsecLogo className="h-44 md:h-56 w-auto object-contain hover:scale-105 transition-transform duration-300 drop-shadow-sm" id="about_page_tsec_logo" />
              </div>
            </div>
          </div>
        </motion.div>
 
        {/* Section 2: ABOUT R&D CELL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-red-950/5 border border-slate-200/70 hover:border-rose-300 transition-all duration-300 space-y-1 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="flex items-center gap-3 border-b border-slate-100 pb-1">
            <span className="p-2 bg-rose-50 rounded-xl text-[#7a0c1a] border border-rose-100">
              <BookOpen className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-black font-serif text-[#4a040d] tracking-tight uppercase whitespace-nowrap">
              ABOUT R&amp;D CELL
            </h3>
          </div>
 
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-0">
            <div className="lg:col-span-7 space-y-4 text-slate-700 text-xs md:text-sm leading-relaxed text-justify">
              <p>
                The Research &amp; Development (R&amp;D) Cell at TSEC operates as a strategic administrative vehicle designed to spark high-integrity inquiry, technological invention, and scientific publication among faculty members and ambitious undergraduate scholars.
              </p>
              <p>
                By offering seed funding, resources mapping, and direct mentorship networks, the R&amp;D Cell enables researchers to transform preliminary theories into industrial patents. Our primary focus is on promoting interdisciplinary explorations and securing critical state or corporate grant alignments to secure national importance.
              </p>
            </div>
            
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 sm:p-8 bg-white rounded-2xl border border-slate-200/80 shadow-md" id="about_rd_logo_container">
              <RdLogo className="h-44 md:h-56 w-auto object-contain hover:scale-105 transition-transform duration-300 drop-shadow-sm" id="about_page_rd_logo" />
            </div>
          </div>
        </motion.div>

        {/* Section 3: R&D INCHARGE'S MESSAGE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-red-950/5 border border-slate-200/70 hover:border-rose-300 transition-all duration-300 space-y-6 relative overflow-hidden"
          id="dean_message_section"
        >
          <div className="absolute top-0 right-0 w-36 h-36 bg-amber-500/5 rounded-full blur-[90px] pointer-events-none"></div>

          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="p-2 bg-rose-50 rounded-xl text-[#7a0c1a] border border-rose-100">
              <Quote className="w-5 h-5" />
            </span>
            <h3 className="text-[19px] font-black font-serif text-[#4a040d] tracking-tight uppercase whitespace-nowrap">
              R&amp;D INCHARGE'S MESSAGE
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-1">
            {/* Incharge's Profile Card */}
            <div className="lg:col-span-4 flex flex-col items-center text-center p-6 bg-gradient-to-b from-rose-50/60 via-white to-amber-50/30 rounded-2xl border border-slate-200/80 shadow-sm sticky top-4">
              <div className="w-32 h-32 md:w-36 md:h-36 relative rounded-full p-[4px] bg-gradient-to-tr from-[#7a0c1a] via-[#c8922a] to-[#7a0c1a] shadow-lg mb-4">
                <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center font-serif text-3xl font-extrabold text-[#4a040d] overflow-hidden border-2 border-white">
                  <span className="select-none text-slate-400">NK</span>
                  <img 
                    src={getProxiedImageUrl("https://lh3.googleusercontent.com/d/1sF99cwp4zv-LhGmmYWT9SpuR0l23ZEXf")} 
                    alt="Dr. Nirmala Kamble" 
                    className="absolute inset-0 w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </div>
              <h4 className="text-lg font-bold text-[#4a040d] font-serif">Dr. Nirmala Kamble</h4>
              <p className="text-xs font-bold text-[#c8922a] uppercase tracking-wider mt-1">Incharge – Research &amp; Development (R&amp;D) Cell, TSEC</p>
              <div className="mt-3 pt-3 border-t border-slate-200/80 w-full">
                <span className="inline-block px-3 py-1 bg-[#7a0c1a]/10 text-[#7a0c1a] text-[10px] font-black uppercase tracking-widest rounded-full">
                  Leadership Message
                </span>
              </div>
            </div>

            {/* Message Body */}
            <div className="lg:col-span-8 space-y-4 text-slate-700 text-xs md:text-sm leading-relaxed text-justify">
              <p>
                Welcome to the Research &amp; Development (R&amp;D) Cell at TSEC. Established in 2024, our Cell serves as a strategic hub dedicated to sparking high-integrity inquiry, technological invention, and scientific publication among our faculty members and undergraduate scholars. Guided by our vision to lead through pioneering research and strategic collaboration, we strive to create transformative, sustainable solutions that both elevate industry standards and serve society at large.
              </p>
              <p>
                Research flourishes when ambitious ideas are backed by structured support. By providing seed funding, resource mapping, and dedicated mentorship networks, the R&amp;D Cell bridges the gap between conceptual theory and real-world application. At the departmental level, we closely guide student and faculty projects—nurturing them from early prototypes into peer-reviewed journal publications, intellectual property, industrial patents, and incubated start-ups. To maintain international standards of scholarship, we regularly organize National and International Conferences, Short Term Training Programs (STTPs), specialized workshops on emerging technologies, and masterclasses on research methodology and paper presentation.
              </p>
              <p>
                Beyond campus boundaries, our focus rests on strategic synergy. We actively establish MoUs and collaborative linkages with premier academic institutions, research laboratories, and industrial organizations, while facilitating grant and sponsorship proposals to AICTE, government bodies, and corporate partners. Anchored by a strict Quality Policy of ethical governance, continuous review, and interdisciplinary innovation, the R&amp;D Cell is committed to addressing critical challenge matrices aligned with national priorities.
              </p>
              <p>
                Whether you are a student taking your first step into scholarly inquiry, a faculty member pursuing a breakthrough grant, or an industry leader seeking academic collaboration, I invite you to join us in shaping a future driven by discovery and excellence.
              </p>
              <div className="pt-4 border-t border-slate-100 flex flex-col items-end text-right not-italic">
                <p className="font-serif font-black text-base text-[#4a040d]">Dr. Nirmala Kamble</p>
                <p className="text-xs font-bold text-[#c8922a] tracking-wider uppercase">Incharge – Research &amp; Development (R&amp;D) Cell, TSEC</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section 4: KEY ACTIVITIES OF R&D CELL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-red-950/5 border border-slate-200/70 hover:border-rose-300 transition-all duration-300 space-y-5 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="p-2 bg-rose-50 rounded-xl text-[#7a0c1a] border border-rose-100">
              <Award className="w-5 h-5" />
            </span>
            <h3 className="text-[14px] font-black font-serif text-[#4a040d] tracking-tight uppercase whitespace-nowrap">
              KEY ACTIVITIES OF R&amp;D CELL
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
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
        </motion.div>

      </div>
 
      {/* Visual highlights */}
      <section className="bg-rose-50/50 border border-rose-200/60 p-6 rounded-3xl text-center backdrop-blur-sm">
        <p className="font-serif italic text-[#4a040d] font-semibold text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
          "Our academic objective remains clear and absolute: to dissolve the boundary between rigorous classroom formulation and active industrial prototyping."
        </p>
      </section>

    </div>
  );
};
