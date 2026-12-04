import React from "react";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

export const Contact: React.FC = () => {
  return (
    <div className="space-y-12 py-8 animate-fade-in text-center max-w-4xl mx-auto">
      {/* Page Intro header */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <h2 className="text-xl md:text-3xl lg:text-4xl font-serif font-black text-[#4a040d] tracking-tight leading-none whitespace-nowrap">
          Contact Us
        </h2>
        <div className="w-12 h-1 bg-[#c8922a] mx-auto mt-2"></div>
      </section>

      {/* Centered Contact Information & Map */}
      <section className="space-y-8 max-w-3xl mx-auto">
        {/* Get In Touch Card */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg shadow-red-950/5 space-y-8 text-center">
          <h3 className="text-lg font-bold font-serif text-[#4a040d] uppercase tracking-tight">
            Get In Touch
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Email */}
            <div className="flex flex-col items-center text-center gap-3">
              <span className="p-3 bg-rose-50 rounded-xl text-[#7a0c1a] border border-rose-200 flex-shrink-0">
                <Mail className="w-5 h-5" />
              </span>
              <div className="space-y-1">
                <div className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest">
                  Office Mail Interface
                </div>
                <a
                  href="mailto:res.devp@tsecmumbai.in"
                  className="text-sm font-semibold font-mono text-[#7a0c1a] hover:underline block break-all"
                >
                  res.devp@tsecmumbai.in
                </a>
              </div>
            </div>

            {/* Telephone */}
            <div className="flex flex-col items-center text-center gap-3">
              <span className="p-3 bg-rose-50 rounded-xl text-[#7a0c1a] border border-rose-200 flex-shrink-0">
                <Phone className="w-5 h-5" />
              </span>
              <div className="space-y-1">
                <div className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest">
                  Mobile
                </div>
                <a
                  href="tel:+919820688441"
                  className="text-sm font-semibold font-mono text-slate-700 hover:underline block"
                >
                  +91 9820 688441
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex flex-col items-center text-center gap-3">
              <span className="p-3 bg-rose-50 rounded-xl text-[#7a0c1a] border border-rose-200 flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
              <div className="space-y-1">
                <div className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest">
                  Office
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed max-w-xs mx-auto">
                  ZCT's Thakur Shyamnarayan Engineering College, Thakur Complex,
                  West to Western Express Highway, Kandivali (E), Mumbai - 400
                  101.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Centered Interactive Map Viewport */}
        <div className="bg-slate-100 border border-slate-200 rounded-3xl overflow-hidden shadow-lg aspect-video md:h-96 relative flex flex-col justify-end group">
          <iframe
            src="https://maps.google.com/maps?q=Thakur%20Shyamnarayan%20Engineering%20College,%20Kandivali&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="absolute inset-0 w-full h-full border-none opacity-85 group-hover:opacity-100 transition-opacity"
            title="TSEC Map Coordinates"
            allowFullScreen
            loading="lazy"
          ></iframe>

          <div className="relative z-10 m-4 p-4 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 flex flex-wrap justify-center items-center gap-6 text-slate-800 shadow-md cursor-default">
            <div className="space-y-0.5 text-center">
              <span className="text-[9px] text-[#7a0c1a] font-mono tracking-widest uppercase block">
                Coordinates
              </span>
              <div className="text-[11px] font-mono font-bold text-slate-700">
                19.2081° N, 72.8732° E
              </div>
            </div>
            <span className="text-[10px] font-bold text-slate-700 font-serif flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-[#7a0c1a]" /> Kandivali East
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
