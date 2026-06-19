import React from "react";
import { motion } from "motion/react";
import { Shield, BookOpen, GraduationCap, Award } from "lucide-react";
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
        <h2 className="text-xl md:text-3xl font-serif font-black text-blue-950 tracking-tight leading-none whitespace-nowrap">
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
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-blue-900/5 border border-slate-200/60 hover:border-blue-300 transition-all duration-300 space-y-4 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="p-2 bg-blue-50 rounded-xl text-blue-600 border border-blue-100">
              <GraduationCap className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-black font-serif text-blue-950 tracking-tight uppercase whitespace-nowrap">
              ABOUT TSEC
            </h3>
          </div>
 
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
            <div className="lg:col-span-7 space-y-4 text-slate-705 text-xs md:text-sm leading-relaxed text-justify">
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
              
              <div className="flex flex-col items-center justify-center p-8 bg-slate-50/70 rounded-2xl border border-slate-200/60 shadow-sm" id="about_logo_container">
                <TsecLogo className="h-44 md:h-60 w-auto object-contain hover:scale-105 transition-transform duration-300" id="about_page_tsec_logo" />
              </div>
            </div>
          </div>
        </motion.div>
 
        {/* Section 2: ABOUT R&D */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-blue-900/5 border border-slate-200/60 hover:border-blue-300 transition-all duration-300 space-y-1 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="flex items-center gap-3 border-b border-slate-100 pb-1">
            <span className="p-2 bg-blue-50 rounded-xl text-blue-600 border border-blue-100">
              <BookOpen className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-black font-serif text-blue-950 tracking-tight uppercase whitespace-nowrap">
              ABOUT R&amp;D
            </h3>
          </div>
 
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-0">
            <div className="lg:col-span-7 space-y-4 text-slate-705 text-xs md:text-sm leading-relaxed text-justify">
              <p>
                The Research &amp; Development (R&amp;D) Cell at TSEC operates as a strategic administrative vehicle designed to spark high-integrity inquiry, technological invention, and scientific publication among faculty members and ambitious undergraduate scholars.
              </p>
              <p>
                By offering seed funding, resources mapping, and direct mentorship networks, the R&amp;D Cell enables researchers to transform preliminary theories into industrial patents. Our primary focus is on promoting interdisciplinary explorations and securing critical state or corporate grant alignments to secure national importance.
              </p>
            </div>
            
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 bg-slate-50/70 rounded-2xl border border-slate-200/60 shadow-sm" id="about_rd_logo_container">
              <RdLogo className="h-44 md:h-60 w-auto object-contain hover:scale-105 transition-transform duration-300" id="about_page_rd_logo" />
            </div>
          </div>
        </motion.div>
 
      </div>
 
      {/* Visual highlights */}
      <section className="bg-blue-50/55 border border-blue-105 p-6 rounded-3xl text-center backdrop-blur-sm">
        <p className="font-serif italic text-blue-950 font-semibold text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
          "Our academic objective remains clear and absolute: to dissolve the boundary between rigorous classroom formulation and active industrial prototyping."
        </p>
      </section>

    </div>
  );
};
