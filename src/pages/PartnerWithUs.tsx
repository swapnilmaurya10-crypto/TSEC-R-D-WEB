import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, Handshake, HelpCircle, HardDrive, ShieldCheck, Briefcase } from "lucide-react";

export const PartnerWithUs: React.FC = () => {
  const [partnerForm, setPartnerForm] = useState({
    orgName: "",
    contactPerson: "",
    email: "",
    telephone: "",
    collabType: "Research Project",
    message: ""
  });
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerForm.orgName || !partnerForm.contactPerson || !partnerForm.email) return;
    setPartnerSubmitted(true);
    setTimeout(() => {
      setPartnerSubmitted(false);
      setPartnerForm({
        orgName: "",
        contactPerson: "",
        email: "",
        telephone: "",
        collabType: "Research Project",
        message: ""
      });
    }, 4000);
  };

  return (
    <div className="space-y-16 py-8 animate-fade-in relative max-w-5xl mx-auto text-left">
      
      {/* Page Intro header */}
      <section className="text-center space-y-3 max-w-xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-serif font-black text-blue-950 leading-none">
          Partner With Us
        </h2>
        <div className="w-12 h-1 bg-blue-600 mx-auto mt-2"></div>
      </section>

      {/* Grid splits */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Guidelines & Categories (5 cols) */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-6">
          
          {/* Why Partner With Us? Card */}
          <div className="bg-white text-slate-800 rounded-3xl p-6 shadow-lg shadow-blue-500/5 border border-slate-205 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none"></div>
            
            <div className="space-y-5 relative z-10">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <span className="p-2 bg-blue-50 rounded-xl text-blue-600 border border-blue-100">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                </span>
                <h3 className="text-base font-bold font-serif text-blue-955">Why Partner With Us?</h3>
              </div>

              <div className="space-y-4 text-xs md:text-sm text-slate-650">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5 hover:shadow-xs transition-all duration-200">
                  <h4 className="font-extrabold text-blue-900 uppercase text-xs font-sans flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    Access to Cutting-Edge Resources
                  </h4>
                  <p className="leading-relaxed text-[11px] text-slate-650 font-sans pl-6">
                    Utilize our specialized research equipment, state-of-the-art laboratories, and advanced computational testing arrays without the heavy in-house capital investment.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5 hover:shadow-xs transition-all duration-200">
                  <h4 className="font-extrabold text-blue-900 uppercase text-xs font-sans flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    Cost-Effective R&amp;D &amp; Funding
                  </h4>
                  <p className="leading-relaxed text-[11px] text-slate-655 font-sans pl-6">
                    De-risk your research and significantly lower R&amp;D expenses by leveraging academic-industry funding, government grants, and collaborative cost-sharing models.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5 hover:shadow-xs transition-all duration-200">
                  <h4 className="font-extrabold text-blue-900 uppercase text-xs font-sans flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    World-Class Talent &amp; Expertise
                  </h4>
                  <p className="leading-relaxed text-[11px] text-slate-655 font-sans pl-6">
                    Gain direct access to a diverse pool of leading faculty experts, dedicated researchers, and highly skilled student cohorts equipped with fresh perspectives in deep-tech and engineering.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5 hover:shadow-xs transition-all duration-200">
                  <h4 className="font-extrabold text-blue-900 uppercase text-xs font-sans flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    Accelerated Innovation
                  </h4>
                  <p className="leading-relaxed text-[11px] text-slate-655 font-sans pl-6">
                    Speed up the prototype development process and achieve a faster time-to-market by combining your practical business needs with our established academic research methodologies.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white text-slate-800 rounded-3xl p-6 shadow-lg shadow-blue-500/5 border border-slate-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none"></div>
            
            <div className="space-y-5 relative z-10">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <span className="p-2 bg-blue-50 rounded-xl text-blue-600 border border-blue-100">
                  <Handshake className="w-5 h-5" />
                </span>
                <h3 className="text-base font-bold font-serif text-blue-955">Collaboration Pathways</h3>
              </div>

              <div className="space-y-4 text-xs md:text-sm text-slate-650">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <h4 className="font-extrabold text-blue-605 uppercase text-xs font-sans">Research Projects</h4>
                  <p className="leading-relaxed text-[11px] text-slate-600 font-sans">Co-develop technologies utilizing our state-of-the-art computational and hardware testing arrays.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <h4 className="font-extrabold text-blue-605 uppercase text-xs font-sans">Sponsored Hackathons</h4>
                  <p className="leading-relaxed text-[11px] text-slate-600 font-sans">Fund customized challenge statements to engage active cohorts in rapid prototype development.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <h4 className="font-extrabold text-blue-605 uppercase text-xs font-sans">Institutional MoUs</h4>
                  <p className="leading-relaxed text-[11px] text-slate-600 font-sans">Formalize academic interactions, faculty exchange guidelines, and authorized credential pathways.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Modern 3D Floating Submission Form (7 cols) */}
        <div className="lg:col-span-12 xl:col-span-7 bg-white rounded-3xl p-6 border border-slate-205 shadow-lg shadow-blue-500/5 relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-44 h-44 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <form onSubmit={handlePartnerSubmit} className="space-y-5 relative z-10">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-blue-955 uppercase tracking-tight font-serif flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-600" />
                Dynamic Partnership Proposal Form
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Corporate / Institution Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. GreenGrid Solar Systems"
                  value={partnerForm.orgName}
                  onChange={(e) => setPartnerForm({ ...partnerForm, orgName: e.target.value })}
                  className="w-full border border-slate-200 bg-slate-50 text-slate-850 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-medium font-sans"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Contact Person Authorized *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jane Doe (Director R&D)"
                  value={partnerForm.contactPerson}
                  onChange={(e) => setPartnerForm({ ...partnerForm, contactPerson: e.target.value })}
                  className="w-full border border-slate-200 bg-slate-50 text-slate-850 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-medium font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Authorized Email *</label>
                <input
                  type="email"
                  required
                  placeholder="contact@greengridsolar.com"
                  value={partnerForm.email}
                  onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })}
                  className="w-full border border-slate-200 bg-slate-50 text-slate-850 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-medium font-sans"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Inward Telephone Identity</label>
                <input
                  type="tel"
                  placeholder="+1 234 567 890"
                  value={partnerForm.telephone}
                  onChange={(e) => setPartnerForm({ ...partnerForm, telephone: e.target.value })}
                  className="w-full border border-slate-200 bg-slate-50 text-slate-850 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-medium font-sans"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Collaboration Sector Matrix</label>
              <select
                value={partnerForm.collabType}
                onChange={(e) => setPartnerForm({ ...partnerForm, collabType: e.target.value })}
                className="w-full border border-slate-200 bg-slate-50 text-slate-850 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-bold font-sans"
              >
                <option value="Research Project">Co-Development Research Project</option>
                <option value="Hackathon Sponsorship">Challenge Node Sponsorship / Hackathon</option>
                <option value="Commercial MoU">Institutional Partnership MoU</option>
                <option value="Grant Funding">Direct Seed Grant Funding</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Detailed Scope Description *</label>
              <textarea
                required
                rows={5}
                placeholder="Detail high-level requirements, proposed department mapping, resource queries, and timelines."
                value={partnerForm.message}
                onChange={(e) => setPartnerForm({ ...partnerForm, message: e.target.value })}
                className="w-full border border-slate-200 bg-slate-50 text-slate-850 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-medium resize-none font-sans"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-blue-900 hover:bg-blue-955 text-white py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer shadow-lg inline-flex items-center justify-center gap-2 group font-sans"
              >
                Submit Alliance Proposal
                <Send className="w-3.5 h-3.5 group-hover:translate-x-1 text-white" />
              </button>
            </div>
          </form>

          {/* Success Dialog */}
          <AnimatePresence>
            {partnerSubmitted && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/95 backdrop-blur-md z-30 flex flex-col items-center justify-center p-8 text-center animate-fade-in"
              >
                <motion.span
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="p-4 bg-emerald-50 text-emerald-605 rounded-full border border-emerald-100 flex-shrink-0"
                >
                  <CheckCircle2 className="w-8 h-8" />
                </motion.span>
                <h4 className="text-xl font-bold text-blue-955 font-serif mt-4 uppercase">
                  Proposal Logged
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed max-w-sm mt-2">
                  Your corporate/institutional proposal has been successfully authorized down the routing channel. A coordinator from TSEC R&amp;D will make contact on <span className="font-mono text-blue-600 font-bold">{partnerForm.email}</span> within 48 business hours with custom blueprint recommendations.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </section>

    </div>
  );
};
