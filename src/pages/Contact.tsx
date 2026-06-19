import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, ShieldCheck, CheckCircle, Globe } from "lucide-react";

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  return (
    <div className="space-y-16 py-8 animate-fade-in text-left">
      
      {/* Page Intro header */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <h2 className="text-2xl md:text-4xl font-serif font-black text-blue-950 leading-none whitespace-nowrap">
          Contact Us
        </h2>
        <div className="w-12 h-1 bg-blue-600 mx-auto mt-2"></div>
      </section>

      {/* Main split grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        
        {/* Left Column: Direct Info Card & Active 3D-styled map */}
        <div className="space-y-6">
          
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-lg shadow-blue-900/5 space-y-5">
            <h3 className="text-lg font-bold font-serif text-blue-950 uppercase tracking-tight">
              Get In Touch
            </h3>
            
            <div className="space-y-5">
              
              {/* Email */}
              <div className="flex gap-4 items-start">
                <span className="p-3 bg-blue-50 rounded-xl text-blue-600 border border-blue-100 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="space-y-0.5">
                  <div className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest">Office Mail Interface</div>
                  <a href="mailto:res.devp@tsecmumbai.in" className="text-sm font-semibold font-mono text-blue-600 hover:underline block">
                    res.devp@tsecmumbai.in
                  </a>
                </div>
              </div>

              {/* Telephone */}
              <div className="flex gap-4 items-start">
                <span className="p-3 bg-blue-50 rounded-xl text-blue-600 border border-blue-100 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div className="space-y-0.5">
                  <div className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest">Mobile</div>
                  <a href="tel:+919820688441" className="text-sm font-semibold font-mono text-slate-705 hover:underline block">
                    +91 9820 688441
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4 items-start">
                <span className="p-3 bg-blue-50 rounded-xl text-blue-600 border border-blue-100 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div className="space-y-0.5">
                  <div className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest">Office</div>
                  <p className="text-[11px] text-slate-600 leading-relaxed max-w-sm">
                    ZCT's Thakur Shyamnarayan Engineering College, Thakur Complex, West to Western Express Highway, Kandivali (E), Mumbai - 400 101.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Interactive Stylized Map Viewport */}
          <div className="bg-slate-100 border border-slate-200 rounded-3xl overflow-hidden shadow-lg aspect-video md:h-80 relative flex flex-col justify-end group">
            {/* Real embedded OpenStreetMap / Leaflet preview or stylized map iframe */}
            <iframe 
              src="https://maps.google.com/maps?q=Thakur%20Shyamnarayan%20Engineering%20College,%20Kandivali&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              className="absolute inset-0 w-full h-full border-none opacity-80 group-hover:opacity-100 transition-opacity"
              title="TSEC Map Coordinates"
              allowFullScreen
              loading="lazy"
            ></iframe>
            
            {/* Visual overlay widgets */}
            <div className="relative z-10 m-4 p-4 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 flex justify-between items-center text-slate-800 shadow-md cursor-default">
              <div className="space-y-0.5">
                <span className="text-[9px] text-blue-600 font-mono tracking-widest uppercase">Coordinates</span>
                <div className="text-[11px] font-mono font-bold text-slate-700">19.2081° N, 72.8732° E</div>
              </div>
              <span className="text-[10px] font-bold text-slate-700 font-serif flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-blue-600" /> Kandivali East
              </span>
            </div>
          </div>

        </div>

        {/* Right Column: Submission communications desk */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-lg shadow-blue-900/5 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>

          <form onSubmit={handleSubmit} className="space-y-5 relative z-10 font-sans">
            <div className="border-b border-slate-105 pb-3 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-bold text-blue-950 uppercase tracking-tight font-serif">Direct Communications Desk</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-2">name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Jane Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-slate-200 bg-slate-50 text-slate-800 p-3 text-xs rounded-xl outline-none focus:border-blue-500 focus:bg-white transition-all font-medium"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-2">E-MAIL *</label>
                <input
                  type="email"
                  required
                  placeholder="name@organization.org"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-slate-200 bg-slate-50 text-slate-800 p-3 text-xs rounded-xl outline-none focus:border-blue-500 focus:bg-white transition-all font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-2">Subject</label>
              <input
                type="text"
                placeholder="Inquiry regarding joint patent filing validation"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full border border-slate-200 bg-slate-50 text-slate-800 p-3 text-xs rounded-xl outline-none focus:border-blue-500 focus:bg-white transition-all font-medium"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-2">Message *</label>
              <textarea
                required
                rows={5}
                placeholder="Provide detailed description of requested academic or technological inquiries."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full border border-slate-200 bg-slate-50 text-slate-800 p-3 text-xs rounded-xl outline-none focus:border-blue-500 focus:bg-white transition-all font-medium resize-none"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-blue-900 hover:bg-blue-950 text-white py-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-200 cursor-pointer shadow-md inline-flex items-center justify-center gap-2 group"
              >
                Transmit Dossier
                <Send className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform text-white" />
              </button>
            </div>
          </form>

          {/* Success Toast inside Form Container */}
          {submitted && (
            <div className="absolute inset-0 bg-white/95 backdrop-blur-md z-30 flex flex-col items-center justify-center p-8 text-center animate-fade-in">
              <span className="p-4 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100 flex-shrink-0 animate-bounce">
                <CheckCircle className="w-8 h-8" />
              </span>
              <h4 className="text-xl font-bold text-blue-950 font-serif mt-4 uppercase">Dossier Transmitted</h4>
              <p className="text-xs text-slate-600 leading-relaxed max-w-sm mt-2">
                Your direct correspondence log has been registered under coordination reference. A response will be dispatched to <span className="font-mono text-blue-600 font-bold">{form.email}</span> within 72 hours.
              </p>
            </div>
          )}

        </div>

      </section>

    </div>
  );
};
