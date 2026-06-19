import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, MapPin, Users, Award, Send, CheckCircle2, ClipboardCheck, BookOpen, Clock, Tag, X, Sparkles } from "lucide-react";

interface EventItem {
  id: string;
  title: string;
  tag: "FDP" | "Workshop" | "Hackathon" | "Seminar" | "Student Program";
  date: string;
  duration: string;
  venue: string;
  slotsLeft: number;
  color: string;
  desc: string;
  hasReport?: boolean;
}

export const Events: React.FC = () => {
  const eventsList: EventItem[] = [
    {
      id: "fdp-ai-future",
      title: "FDP on AI FOR ALL: THE FUTURE BEGINS HERE",
      tag: "FDP",
      date: "January 06 - 10, 2025",
      duration: "5 Days (Online)",
      venue: "Google Meet Link (DVC-CNRT-SUT)",
      slotsLeft: 0,
      color: "bg-indigo-50 text-indigo-700 border-indigo-250",
      desc: "A highly successful Online Faculty Development Program (FDP) organized by the IIC, Training and Placement Cell, and ISTE Committee.",
      hasReport: true
    },
    {
      id: "fdp-design-thinking",
      title: "FDP on Innovating Teaching Pedagogy using Design Thinking",
      tag: "FDP",
      date: "Dec 29, 2025 - Jan 03, 2026",
      duration: "5 Days (6:00 PM - 9:00 PM)",
      venue: "Online Mode (Google Meet)",
      slotsLeft: 0,
      color: "bg-blue-50 text-blue-700 border-blue-250",
      desc: "Organized by CSE(AIML) & ECE Departments in collaboration with Research and Development Cell. Focused on advancing innovative teaching pedagogy.",
      hasReport: true
    },
    {
      id: "fdp-research-methodology",
      title: "FDP on Insights into Research Methodology and Publication Ethics",
      tag: "FDP",
      date: "August 18 - 23, 2025",
      duration: "6 Days (6:00 PM - 9:00 PM)",
      venue: "Online Mode (Google Meet)",
      slotsLeft: 0,
      color: "bg-teal-50 text-teal-700 border-teal-250",
      desc: "Designed to empower faculty and academicians with essential tools for high-quality research, literature reviews, ethics, and funding proposals.",
      hasReport: true
    }
  ];

  const [registerForm, setRegisterForm] = useState({
    fullName: "",
    email: "",
    telephone: "",
    role: "Student",
    affiliation: "",
    selectedEvent: "fdp-ai-future",
    motivation: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportEventId, setReportEventId] = useState<string | null>("fdp-ai-future");
  const [modalTab, setModalTab] = useState<"agenda" | "committees" | "highlights">("agenda");

  const location = useLocation();

  // Handle auto-opening brochure from other pages or external deep links
  useEffect(() => {
    const state = location.state as { openBrochureId?: string } | null;
    let targetEventId: string | null = null;

    if (state && state.openBrochureId) {
      targetEventId = state.openBrochureId;
    } else {
      // Query parameters check fallback (e.g., ?brochure=fdp-design-thinking)
      const searchParams = new URLSearchParams(location.search);
      const brochureQuery = searchParams.get("brochure");
      if (brochureQuery) {
        targetEventId = brochureQuery;
      } else {
        // Hash check fallback (e.g., #brochure-fdp-design-thinking)
        const hash = window.location.hash;
        if (hash && hash.includes("brochure-")) {
          const parts = hash.split("brochure-");
          if (parts.length > 1) {
            targetEventId = parts[1];
          }
        }
      }
    }

    if (targetEventId) {
      const exists = eventsList.some(e => e.id === targetEventId);
      if (exists) {
        setReportEventId(targetEventId);
        setModalTab("agenda");
        setShowReportModal(true);
        // Clear state to prevent reopening on reload
        window.history.replaceState({}, document.title);
      }
    }
  }, [location]);

  // Check if an event ID is passed in location hash for register
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.startsWith("#register-")) {
      const eventId = hash.replace("#register-", "");
      const exists = eventsList.some(e => e.id === eventId);
      if (exists) {
        setRegisterForm(form => ({ ...form, selectedEvent: eventId }));
      }
    }
  }, []);

  const handleSelectEvent = (id: string) => {
    setRegisterForm(form => ({ ...form, selectedEvent: id }));
    // Smooth scroll to the registration form container
    const formElement = document.getElementById("event_registration_form_card");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerForm.fullName || !registerForm.email || !registerForm.selectedEvent) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setRegisterForm({
        fullName: "",
        email: "",
        telephone: "",
        role: "Student",
        affiliation: "",
        selectedEvent: "fdp-ai-future",
        motivation: ""
      });
    }, 4500);
  };

  const currentSelectedEventDetails = eventsList.find(e => e.id === registerForm.selectedEvent);

  return (
    <div className="space-y-16 py-8 animate-fade-in relative max-w-5xl mx-auto">
      
      {/* Page Intro header */}
      <section className="text-center space-y-3 max-w-xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-serif font-black text-blue-950 leading-none">
          R&amp;D Events Hub
        </h2>
        <div className="w-12 h-1 bg-blue-600 mx-auto mt-2"></div>
      </section>

      {/* Grid splits */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Events Catalog (5 cols) */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-6">
          <div className="border-b border-slate-200 pb-3 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-blue-955 uppercase tracking-tight font-serif">Events Catalogue</h3>
          </div>
          
          <div className="space-y-4">
            {eventsList.map((evt) => {
              const isFormSelected = registerForm.selectedEvent === evt.id;
              return (
                <motion.div
                  key={evt.id}
                  onClick={() => handleSelectEvent(evt.id)}
                  whileHover={{ scale: 1.01, y: -2 }}
                  className={`border rounded-3xl p-5 cursor-pointer transition-all duration-300 relative overflow-hidden ${
                    isFormSelected 
                      ? "bg-blue-950 text-white border-blue-900 shadow-xl" 
                      : "bg-white text-slate-800 border-slate-200 shadow-lg shadow-blue-500/5 hover:border-blue-400"
                  }`}
                >
                  <div className="space-y-3 relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`inline-block border text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        isFormSelected 
                        ? "bg-blue-900 text-white border-blue-900" 
                        : evt.color
                      }`}>
                        {evt.tag}
                      </span>
                      <span className={`text-[10px] uppercase tracking-wider font-extrabold flex items-center gap-1 ${
                        isFormSelected ? "text-blue-400" : "text-blue-600"
                      }`}>
                        <Users className="w-3 h-3" /> {evt.slotsLeft > 0 ? `${evt.slotsLeft} slots left` : "Concluded"}
                      </span>
                    </div>

                    <h4 className={`text-sm font-extrabold leading-snug tracking-tight uppercase font-serif ${
                      isFormSelected ? "text-white" : "text-blue-955"
                    }`}>
                      {evt.title}
                    </h4>

                    <p className={`text-[11px] leading-relaxed line-clamp-3 ${
                      isFormSelected ? "text-slate-350" : "text-slate-650"
                    }`}>
                      {evt.desc}
                    </p>

                    <div className={`space-y-1.5 pt-2 border-t text-[11px] ${
                      isFormSelected ? "border-white/10 text-slate-400" : "border-slate-100 text-slate-500"
                    }`}>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        <span>{evt.date} ({evt.duration})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        <span>{evt.venue}</span>
                      </div>
                    </div>

                     {evt.hasReport && (
                      <div className="pt-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setReportEventId(evt.id);
                            setModalTab("agenda");
                            setShowReportModal(true);
                          }}
                          className={`w-full py-2.5 px-4 rounded-xl text-[10px] font-extrabold uppercase tracking-widest border-2 transition-all duration-200 flex items-center justify-center gap-2 ${
                            isFormSelected
                              ? "bg-white text-blue-950 border-white hover:bg-indigo-50"
                              : "bg-blue-900 text-white border-blue-900 hover:bg-blue-950"
                          }`}
                        >
                          <ClipboardCheck className="w-3.5 h-3.5" />
                          View Activity Report &amp; Logs
                        </button>
                      </div>
                    )}

                    <div className="pt-2 flex justify-end">
                      <span className={`text-[10px] font-black uppercase tracking-widest ${
                        isFormSelected ? "text-blue-300 underline" : "text-blue-600 hover:text-blue-750"
                      }`}>
                        {evt.slotsLeft > 0 
                          ? (isFormSelected ? "Selected for Register" : "Select Event & Register →") 
                          : "Completed Milestone"}
                      </span>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Modern 3D Floating Submission Form (7 cols) */}
        <div 
          id="event_registration_form_card" 
          className="lg:col-span-12 xl:col-span-7 bg-white rounded-3xl p-6 border border-slate-202 shadow-lg shadow-blue-500/3 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-44 h-44 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-blue-955 uppercase tracking-tight font-serif flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-blue-600" />
                Event Registration Desk
              </h3>
              {currentSelectedEventDetails && (
                <div className="mt-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                  <Tag className="w-3.5 h-3.5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-[10px] font-semibold text-slate-700 animate-fade-in font-sans">
                    Registering for: <span className="font-extrabold text-blue-900 uppercase">{currentSelectedEventDetails.title}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Participant Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Swapnil Maurya"
                  value={registerForm.fullName}
                  onChange={(e) => setRegisterForm({ ...registerForm, fullName: e.target.value })}
                  className="w-full border border-slate-205 bg-slate-50 text-slate-800 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-medium font-sans"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Primary Contact Email *</label>
                <input
                  type="email"
                  required
                  placeholder="name@tsecmumbai.in"
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                  className="w-full border border-slate-205 bg-slate-50 text-slate-800 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-medium font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Authorized Phone Contact</label>
                <input
                  type="tel"
                  placeholder="+91 98206 88441"
                  value={registerForm.telephone}
                  onChange={(e) => setRegisterForm({ ...registerForm, telephone: e.target.value })}
                  className="w-full border border-slate-205 bg-slate-50 text-slate-800 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-medium font-sans"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Institutional Role *</label>
                <select
                  value={registerForm.role}
                  onChange={(e) => setRegisterForm({ ...registerForm, role: e.target.value })}
                  className="w-full border border-slate-205 bg-slate-50 text-slate-800 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-bold font-sans"
                >
                  <option value="Student">TSEC Student (Undergraduate)</option>
                  <option value="External Student">External Student Scholar</option>
                  <option value="Faculty">TSEC Faculty Coordinator</option>
                  <option value="External Faculty">External Faculty Attendee</option>
                  <option value="Research Scholar">PhD / Masters Research Scholar</option>
                  <option value="Industry">Industrial Liaison Professional</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Select Active R&amp;D Event *</label>
                <select
                  value={registerForm.selectedEvent}
                  onChange={(e) => setRegisterForm({ ...registerForm, selectedEvent: e.target.value })}
                  className="w-full border border-slate-205 bg-slate-50 text-slate-800 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-505 transition-all font-bold font-sans"
                >
                  {eventsList.map((evt) => (
                    <option key={evt.id} value={evt.id}>
                      [{evt.tag}] {evt.title.length > 40 ? `${evt.title.substring(0, 40)}...` : evt.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Affiliation / Employee ID / Roll No. *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Roll No 12 / Dept of COMP"
                  value={registerForm.affiliation}
                  onChange={(e) => setRegisterForm({ ...registerForm, affiliation: e.target.value })}
                  className="w-full border border-slate-205 bg-slate-50 text-slate-800 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-medium font-sans"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide mb-2 font-bold font-sans">Intended Statement / Prior Background (Optional)</label>
              <textarea
                rows={4}
                placeholder="Briefly share why you want to attend this event or what research domain is related to your goals."
                value={registerForm.motivation}
                onChange={(e) => setRegisterForm({ ...registerForm, motivation: e.target.value })}
                className="w-full border border-slate-205 bg-slate-50 text-slate-800 p-3 text-xs rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-medium resize-none font-sans"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-blue-900 hover:bg-blue-955 text-white py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer shadow-lg inline-flex items-center justify-center gap-2 group font-sans"
              >
                Secure My Registration Spot
                <Send className="w-3.5 h-3.5 group-hover:translate-x-1" />
              </button>
            </div>
          </form>

          {/* Success Dialog */}
          <AnimatePresence>
            {submitted && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/95 backdrop-blur-md z-30 flex flex-col items-center justify-center p-8 text-center animate-fade-in"
              >
                <motion.span
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="p-4 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100 flex-shrink-0"
                >
                  <CheckCircle2 className="w-8 h-8" />
                </motion.span>
                <h4 className="text-xl font-bold text-blue-950 font-serif mt-4 uppercase">
                  Seat Provisionally Logged
                </h4>
                {currentSelectedEventDetails && (
                  <p className="text-xs text-slate-605 leading-relaxed max-w-sm mt-2 font-sans">
                    Congratulations <span className="font-extrabold text-blue-955">{registerForm.fullName}</span>! Your entry pass for the <span className="font-extrabold text-blue-900 uppercase">{currentSelectedEventDetails.title}</span> has been logged. 
                    An authorized verification pass has been routed to <span className="font-mono text-blue-600 font-bold">{registerForm.email}</span>. Please display this email confirmation status at the entrance of <span className="italic">{currentSelectedEventDetails.venue}</span>.
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </section>

      {/* FDP Post Event Brochure & Report Modal */}
      <AnimatePresence>
        {showReportModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl border-2 border-slate-900 shadow-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden text-left"
            >
              
              {/* Modal Header */}
              <div className="bg-slate-950 text-white p-5 border-b-2 border-slate-900 relative">
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1 bg-blue-600/20 text-blue-400 border border-blue-500/30 text-[10px] font-mono rounded-full px-2.5 py-0.5 font-bold uppercase tracking-widest">
                      <Sparkles className="w-3 h-3 text-blue-400" /> AICTE Initiative FDP Archive
                    </span>
                    <h3 className="text-base sm:text-lg lg:text-xl font-serif font-black uppercase tracking-tight leading-snug">
                      {reportEventId === "fdp-ai-future" && "FDP on AI FOR ALL: THE FUTURE BEGINS HERE"}
                      {reportEventId === "fdp-design-thinking" && "FDP on Innovating Teaching Pedagogy using Design Thinking"}
                      {reportEventId === "fdp-research-methodology" && "FDP on Insights into Research Methodology and Publication Ethics"}
                    </h3>
                    <p className="text-[11px] text-slate-400 font-sans">
                      {reportEventId === "fdp-ai-future" && (
                        <>Organized by <strong>IIC (202217862)</strong>, <strong>Training and Placement Cell</strong>, and <strong>ISTE (1M2910)</strong> • Jan 6th – 10th, 2025</>
                      )}
                      {reportEventId === "fdp-design-thinking" && (
                        <>Organized by <strong>CSE(AIML) &amp; ECE Departments</strong> in collaboration with <strong>R&amp;D Cell</strong> under AICTE &amp; IIC • Dec 29, 2025 – Jan 03, 2026</>
                      )}
                      {reportEventId === "fdp-research-methodology" && (
                        <>Organized by <strong>Research &amp; Development Cell of TSEC</strong> • Aug 18th – 23rd, 2025</>
                      )}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowReportModal(false)}
                    className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors border border-slate-800 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Navigation */}
              <div className="flex border-b border-slate-200 bg-slate-50/50 p-2 gap-2 overflow-x-auto shrink-0 scrollbar-none font-sans">
                <button
                  type="button"
                  onClick={() => setModalTab("agenda")}
                  className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border-2 transition-all cursor-pointer whitespace-nowrap ${
                    modalTab === "agenda"
                      ? "bg-white text-blue-950 border-blue-950 border-b-4 border-b-blue-900"
                      : "bg-slate-50 text-slate-600 border-transparent hover:border-slate-300"
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5 text-blue-600" />
                  FDP Agenda &amp; Activities
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab("committees")}
                  className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border-2 transition-all cursor-pointer whitespace-nowrap ${
                    modalTab === "committees"
                      ? "bg-white text-blue-950 border-blue-950 border-b-4 border-b-blue-900"
                      : "bg-slate-50 text-slate-600 border-transparent hover:border-slate-300"
                  }`}
                >
                  <Users className="w-3.5 h-3.5 text-blue-600" />
                  Organizers &amp; Patrons
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab("highlights")}
                  className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border-2 transition-all cursor-pointer whitespace-nowrap ${
                    modalTab === "highlights"
                      ? "bg-white text-blue-950 border-blue-950 border-b-4 border-b-blue-900"
                      : "bg-slate-50 text-slate-600 border-transparent hover:border-slate-300"
                  }`}
                >
                  <Award className="w-3.5 h-3.5 text-blue-600" />
                  {reportEventId === "fdp-design-thinking" ? "Experts & Overview" : "Overview & Metrics"}
                </button>
              </div>

              {/* Modal Body / Scroll Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
                
                {modalTab === "agenda" && (
                  <div className="space-y-4 font-sans text-slate-800">
                    <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-start gap-3">
                      <BookOpen className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                      <div>
                        <h4 className="text-sm font-extrabold uppercase text-blue-955 font-serif text-left font-serif">Daily Technical Sessions Overview</h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed text-left">
                          {reportEventId === "fdp-ai-future" && "An intensive, five-day timeline focusing on the conceptual genesis of Python scripting up to deployable Large Language Models (LLMs) and cognitive frameworks."}
                          {reportEventId === "fdp-design-thinking" && "Over the course of five days, we explore the intersection of Design Thinking theory and practice in modern teaching pedagogy, equipping educators with critical-thinking & learner-centric toolboxes."}
                          {reportEventId === "fdp-research-methodology" && "A rigorous six-day timeline focusing on research design models, ethical publishing practices, literature reviews, data analysis, and secure funding proposal architectures."}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Render Agenda dynamically */}
                      {reportEventId === "fdp-ai-future" && [
                        {
                          day: "Day 1",
                          title: "Introduction to Python & AI Foundations",
                          speaker: "Dr. Krantee Jamadee",
                          desc: "Covered syntax foundations, critical datatypes, control matrices, and procedural flow. Provided deep exposure to standard data-science arrays including NumPy, Pandas, Matplotlib, with operational code outlines wrapping Scikit-learn, TensorFlow, and Keras structures."
                        },
                        {
                          day: "Day 2",
                          title: "Fundamentals of Artificial Intelligence",
                          speaker: "Dr. Sadhana Ojha",
                          desc: "Investigated structural evolutionary patterns of modern AI, covering core rational agents, intelligent heuristic search coordinates, structural knowledge representations, and specialized deep networks in medical, education, and entertainment fields."
                        },
                        {
                          day: "Day 3",
                          title: "Introduction to Machine Learning",
                          speaker: "Dr. Sadhana Ojha",
                          desc: "Dissected classical paradigms including supervised classifiers, unsupervised clusters, and reinforcement feedback environments. Demonstrated step-by-step pipeline structures: data hygiene, feature curation, target training, variance evaluation, and deployment."
                        },
                        {
                          day: "Day 4",
                          title: "AI and ML Applications",
                          speaker: "Dr. Sadhana Ojha",
                          desc: "Showcased industry-grade application sectors spanning automated finance and supply grids. Conducted deep dive briefings regarding Large Language Models (LLMs) including Generative GPT grids, legacy BERT networks, and advanced transformer architectures in NLP."
                        },
                        {
                          day: "Day 5",
                          title: "Ethical Considerations & Future of AI",
                          speaker: "Dr. Krantee Jamadee",
                          desc: "Critically assessed potential algorithmic bias, security parameters, and strict protocols for high-integrity responsible AI. Analyzed upcoming domains such as federated edge training, generative design loops, and computational initiatives dedicated to social welfare."
                        }
                      ].map((item, index) => (
                        <div key={index} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-4 hover:border-blue-300 transition-all text-left">
                          <div className="md:w-32 shrink-0">
                            <span className="inline-block bg-blue-900 text-white text-[10px] font-bold font-mono uppercase tracking-widest px-3 py-1 rounded-full">
                              {item.day}
                            </span>
                          </div>
                          <div className="space-y-1.5 flex-1">
                            <h5 className="text-sm font-extrabold text-blue-955 font-serif leading-none">{item.title}</h5>
                            <div className="text-[10px] font-extrabold text-indigo-700 uppercase tracking-wider flex items-center gap-1.5 mt-1">
                              <Users className="w-3 h-3" /> Instructor: {item.speaker}
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed font-sans pt-1">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      ))}

                      {reportEventId === "fdp-design-thinking" && [
                        {
                          day: "Day 1 (29 Dec)",
                          title: "Design Thinking: Concept & Scope, Use Cases and Overview",
                          desc: "Introduced core concepts, general use cases, overview of critical milestones, and HMW (How Might We) problem identification strategies."
                        },
                        {
                          day: "Day 2 (30 Dec)",
                          title: "Student Learning Processes & Effective Teaching Tools",
                          desc: "Detailed student engagement mechanisms, adaptive learning styles (student-centered), types of design thinkers, bias mitigation, and experimental approaches."
                        },
                        {
                          day: "Day 3 (1 Jan)",
                          title: "Empathy Mapping & Real Case Analysis",
                          desc: "Trained faculty on empathy research techniques, mapping user pain points, sentiment indicators, and conducting deep-dive empirical case analysis."
                        },
                        {
                          day: "Day 4 (2 Jan)",
                          title: "Ideation & Solutions: From Problem to Prototyping",
                          desc: "Interactive session on brainstorming matrices, sorting ideas, applying modular design thinking tools, and drafting visual paper/logic prototypes."
                        },
                        {
                          day: "Day 5 (3 Jan)",
                          title: "Test Stage: Planning and Proposing Educator Solutions",
                          desc: "Concluding workshop where attending faculty teams planned, presented, and proposed educational prototypes created over the FDP."
                        }
                      ].map((item, index) => (
                        <div key={index} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-4 hover:border-blue-300 transition-all text-left">
                          <div className="md:w-32 shrink-0">
                            <span className="inline-block bg-blue-900 text-white text-[10px] font-bold font-mono uppercase tracking-widest px-3 py-1 rounded-full">
                              {item.day}
                            </span>
                          </div>
                          <div className="space-y-1.5 flex-1">
                            <h5 className="text-sm font-extrabold text-blue-955 font-serif leading-none">{item.title}</h5>
                            <p className="text-xs text-slate-600 leading-relaxed font-sans pt-1">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      ))}

                      {reportEventId === "fdp-research-methodology" && [
                        {
                          day: "Day 1",
                          title: "Foundations of Research Methodology",
                          speaker: "Dr. Neha Sharma",
                          desc: "Conceptual overview of scientific research design, problem formulating models, and structural workflow setup."
                        },
                        {
                          day: "Day 2",
                          title: "Literature Review & Research Gap Identification",
                          speaker: "Mr. Mrutunjay Pandey",
                          desc: "Deep exposure to index searching, identifying academic gaps in literature records, and organizing literature survey maps."
                        },
                        {
                          day: "Day 3",
                          title: "Data Collection & Analysis Tools",
                          speaker: "Dr. Seema Purohit",
                          desc: "Practical hands-on walkthroughs of empirical data collection tools, analytical software tools, and validation workflows."
                        },
                        {
                          day: "Day 4",
                          title: "Research Writing & Publication Ethics",
                          speaker: "Dr. Krantee Jamdaade",
                          desc: "Critical guidelines on writing high-impact papers, recognizing and avoiding plagiarism, and adhering to strict academic publication ethics."
                        },
                        {
                          day: "Day 5",
                          title: "Journal Selection & Publication Process",
                          speaker: "Dr. Harshali Patil",
                          desc: "Strategies for choosing SCI, Scopus, or UGC Care indexed journals, understanding reviewing phases, and editor communications."
                        },
                        {
                          day: "Day 6",
                          title: "Proposal Writing & Funding Opportunities",
                          speaker: "Dr. Neelam Naik & Dr. Dhanama Jagli",
                          desc: "How to compile winning research grant proposals for government bodies (AICTE, DST, etc.) and industry funding structures."
                        }
                      ].map((item, index) => (
                        <div key={index} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-4 hover:border-blue-300 transition-all text-left">
                          <div className="md:w-32 shrink-0">
                            <span className="inline-block bg-blue-900 text-white text-[10px] font-bold font-mono uppercase tracking-widest px-3 py-1 rounded-full">
                              {item.day}
                            </span>
                          </div>
                          <div className="space-y-1.5 flex-1">
                            <h5 className="text-sm font-extrabold text-blue-955 font-serif leading-none">{item.title}</h5>
                            <div className="text-[10px] font-extrabold text-teal-700 uppercase tracking-wider flex items-center gap-1.5 mt-1">
                              <Users className="w-3 h-3" /> Speaker: {item.speaker}
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed font-sans pt-1">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {modalTab === "committees" && (
                  <div className="space-y-6 font-sans">
                    
                    {/* Patrons Card */}
                    <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
                      <h4 className="text-xs font-black uppercase text-slate-450 tracking-widest border-b border-slate-100 pb-2 flex items-center gap-2 text-left animate-fade-in">
                        <Award className="w-4 h-4 text-blue-600" /> Executive &amp; Institutional Patrons
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-150 relative overflow-hidden text-left">
                          <span className="absolute -right-2 -bottom-2 font-mono text-3xl font-black text-slate-100 uppercase select-none">CHIEF</span>
                          <h5 className="text-xs font-black text-blue-900 uppercase">Chief Patron</h5>
                          <p className="text-sm font-extrabold text-slate-805 mt-1">Hon'ble Shri V. K. Singh</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Chairman, Thakur Educational Group</p>
                        </div>
                        <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-150 relative overflow-hidden text-left">
                          <span className="absolute -right-2 -bottom-2 font-mono text-3xl font-black text-slate-100 uppercase select-none">CHIEF</span>
                          <h5 className="text-xs font-black text-blue-900 uppercase">Chief Patron</h5>
                          <p className="text-sm font-extrabold text-slate-805 mt-1">Hon'ble Shri. Rajesh Singh</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">CEO, Thakur Shyamnarayan Engineering College</p>
                        </div>
                        <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-150 relative overflow-hidden text-left">
                          <span className="absolute -right-2 -bottom-2 font-mono text-3xl font-black text-slate-100 uppercase select-none">PATRON</span>
                          <h5 className="text-xs font-black text-blue-900 uppercase">Patron</h5>
                          <p className="text-sm font-extrabold text-slate-805 mt-1">Dr. S. M. Ganechari</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Principal, Thakur Shyamnarayan Engineering College</p>
                        </div>
                        <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-150 relative overflow-hidden text-left">
                          <span className="absolute -right-2 -bottom-2 font-mono text-3xl font-black text-slate-100 uppercase select-none">INCHARGE</span>
                          <h5 className="text-xs font-black text-blue-900 uppercase">R&amp;D Incharge</h5>
                          <p className="text-sm font-extrabold text-slate-805 mt-1">Dr. Nirmala Kamble</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">R&amp;D Incharge &amp; HOD CSE-AIML, TSEC</p>
                        </div>
                      </div>
                    </div>

                    {/* Coordinators Grid */}
                    <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
                      <h4 className="text-xs font-black uppercase text-slate-450 tracking-widest border-b border-slate-100 pb-2 flex items-center gap-2 text-left animate-fade-in">
                        <Users className="w-4 h-4 text-blue-600" /> R&amp;D Steering Coordinators
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {reportEventId === "fdp-ai-future" && [
                          { name: "Mr. Sudhir Thakre", role: "Training & Placement Officer, TSEC" },
                          { name: "Mrs. Rita Vora", role: "ISTE Faculty Advisor" }
                        ].map((coord, i) => (
                          <div key={i} className="p-4 bg-slate-50/55 rounded-2xl border border-slate-150 text-center shadow-xs">
                            <p className="text-xs font-black text-slate-800">{coord.name}</p>
                            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-tight mt-1">{coord.role}</p>
                          </div>
                        ))}

                        {reportEventId === "fdp-design-thinking" && [
                          { name: "Mr. Ganesh Akoliya", role: "HOD - ECE" }
                        ].map((coord, i) => (
                          <div key={i} className="p-4 bg-slate-50/55 rounded-2xl border border-slate-150 text-center shadow-xs">
                            <p className="text-xs font-black text-slate-800">{coord.name}</p>
                            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-tight mt-1">{coord.role}</p>
                          </div>
                        ))}

                        {reportEventId === "fdp-research-methodology" && [
                          { name: "Mrs. Smita Dandge", role: "Co-Coordinator" },
                          { name: "Mr. V. K. Shah", role: "Co-Coordinator" }
                        ].map((coord, i) => (
                          <div key={i} className="p-4 bg-slate-50/55 rounded-2xl border border-slate-150 text-center shadow-xs">
                            <p className="text-xs font-black text-slate-800">{coord.name}</p>
                            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-tight mt-1">{coord.role}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Organizing / Advisory Board */}
                    <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
                      <h4 className="text-xs font-black uppercase text-slate-450 tracking-widest border-b border-slate-100 pb-2 flex items-center gap-2 text-left animate-fade-in">
                        <ClipboardCheck className="w-4 h-4 text-blue-600" /> R&amp;D Steering Advisory Committee
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {reportEventId === "fdp-ai-future" && [
                          { name: "Dr. Mily Jashank", role: "First Year I/C -TSEC" },
                          { name: "Mrs. Nehal Muchhala", role: "HOD - Mechanical Engineering" },
                          { name: "Mr. Ganesh Akoliya", role: "HOD - Electronics & Telecommunication" },
                          { name: "Ms. Vaishali Rane", role: "I/C HOD - Computer Engineering" },
                          { name: "Mrs. Suwarna Thakre", role: "I/C HOD - Information Technology" },
                          { name: "Mrs. Monali Kalekar", role: "I/C HOD - Civil Engineering" }
                        ].map((item, idx) => (
                          <div key={idx} className="p-3 bg-slate-50/60 rounded-xl border border-slate-100 text-left">
                            <p className="text-[11px] font-extrabold text-slate-900">{item.name}</p>
                            <p className="text-[9px] text-slate-400 font-bold uppercase mt-0.5">{item.role}</p>
                          </div>
                        ))}

                        {reportEventId === "fdp-design-thinking" && [
                          { name: "Dr. Mily Jashank", role: "First Year Coordinator" },
                          { name: "Mrs. Nehal Muchhala", role: "Academic Incharge, HOD - ME" },
                          { name: "Ms. Vaishali Rane", role: "HOD - CO" },
                          { name: "Mrs. Suwarna Thakre", role: "HOD - IT" },
                          { name: "Mr. Sharad Yenkar", role: "Asst. Professor ECE (Organizing)" },
                          { name: "Mrs. Shamal Bagal", role: "Asst. Professor CSE-AIML (Organizing)" }
                        ].map((item, idx) => (
                          <div key={idx} className="p-3 bg-slate-50/60 rounded-xl border border-slate-100 text-left">
                            <p className="text-[11px] font-extrabold text-slate-900">{item.name}</p>
                            <p className="text-[9px] text-slate-400 font-bold uppercase mt-0.5">{item.role}</p>
                          </div>
                        ))}

                        {reportEventId === "fdp-research-methodology" && [
                          { name: "Dr. Mily Jashank", role: "First Year Coordinator" },
                          { name: "Mrs. Nehal Muchhala", role: "Academic Incharge, HOD - ME" },
                          { name: "Mr. Ganesh Akoliya", role: "HOD - ECE" },
                          { name: "Ms. Vaishali Rane", role: "HOD - CO" },
                          { name: "Mrs. Suwarna Thakre", role: "HOD - IT" }
                        ].map((item, idx) => (
                          <div key={idx} className="p-3 bg-slate-50/60 rounded-xl border border-slate-100 text-left">
                            <p className="text-[11px] font-extrabold text-slate-900">{item.name}</p>
                            <p className="text-[9px] text-slate-400 font-bold uppercase mt-0.5">{item.role}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Student Committee */}
                    <div className="bg-slate-950 text-white p-5 rounded-3xl border border-slate-900 shadow-xs space-y-3 text-left animate-fade-in animate-fade-in">
                      <h5 className="text-[10px] font-bold uppercase tracking-wider text-blue-400">Student Core Volunteers</h5>
                      <div className="flex flex-wrap gap-2">
                        {reportEventId === "fdp-ai-future" && ["Dhanesh Shetty", "Avaneesh Gawde", "Aarya Joshi", "Kunal Mule"].map((st, sidx) => (
                          <span key={sidx} className="px-3 py-1 bg-slate-900 border border-slate-800 text-xs rounded-lg font-bold text-slate-300">
                            {st}
                          </span>
                        ))}
                        {reportEventId === "fdp-design-thinking" && ["Swapnil Maurya (CO) +91 8850724766", "Lavitra Satam (ECE) +91 9322076643"].map((st, sidx) => (
                          <span key={sidx} className="px-3 py-1 bg-slate-900 border border-slate-800 text-xs rounded-lg font-bold text-slate-300">
                            {st}
                          </span>
                        ))}
                        {reportEventId === "fdp-research-methodology" && ["Janish Dave (CO) +91 9324009475", "Trisha Singh (IT) +91 8169078862", "Tanu Singh (ME) +91 7208796870", "Lavitra Satam (ECE) +91 9322076643"].map((st, sidx) => (
                          <span key={sidx} className="px-3 py-1 bg-slate-900 border border-slate-800 text-xs rounded-lg font-bold text-slate-300">
                            {st}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

                {modalTab === "highlights" && (
                  <div className="space-y-6 font-sans">
                    
                    {/* Attendance & Certificates */}
                    <div className="bg-gradient-to-br from-indigo-950 to-slate-950 text-white p-6 rounded-3xl relative overflow-hidden text-left border-2 border-slate-800 animate-fade-in">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/15 rounded-full blur-[80px]"></div>
                      <div className="relative z-10 space-y-3">
                        <h4 className="text-sm font-extrabold uppercase tracking-wide text-blue-400 flex items-center gap-1.5 leading-none">
                          <Award className="w-5 h-5 animate-pulse" /> Certification &amp; Evaluation Metrics
                        </h4>
                        
                        {reportEventId === "fdp-ai-future" && (
                          <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                            Online attendees must display deep alignment with our instructional metrics to qualify for accreditation. Formal certificates endorsed by <strong>IIC</strong> and <strong>ISTE</strong> are granted exclusively to candidates maintaining a minimum of <strong>90% attendance</strong> and completing the comprehensive daily feedback parameters and the final review quiz.
                          </p>
                        )}
                        {reportEventId === "fdp-design-thinking" && (
                          <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                            E-Certificates will be issued to participants who have completed the sessions over five days with a minimum attendance of <strong>85% attendance</strong> and securing a minimum of <strong>75% marks</strong> in the online assessment quiz.
                          </p>
                        )}
                        {reportEventId === "fdp-research-methodology" && (
                          <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                            Accredited certification is awarded jointly with <strong>IIC</strong> to attendees who satisfy the mandatory <strong>85% attendance trigger</strong> and score at least <strong>75% marks</strong> in the end-of-course digital MCQ evaluation.
                          </p>
                        )}

                        <div className="pt-3 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 items-center text-[10px] uppercase font-bold text-slate-400">
                          {reportEventId === "fdp-ai-future" && (
                            <>
                              <div>Classroom Code: <span className="font-mono text-white font-bold bg-white/10 px-2 py-0.5 rounded ml-1">DVC-CNRT-SUT</span></div>
                              <div>Evaluation: <span className="text-white ml-1 font-extrabold text-blue-300">Daily Feedback &amp; Review Quiz</span></div>
                            </>
                          )}
                          {reportEventId === "fdp-design-thinking" && (
                            <>
                              <div>Mode: <span className="text-white bg-white/10 px-2 py-0.5 rounded ml-1">Online (6:00 PM - 9:00 PM)</span></div>
                              <div>Assessments: <span className="text-white ml-1 font-extrabold text-blue-300">85% Attendance &amp; 75% Score</span></div>
                            </>
                          )}
                          {reportEventId === "fdp-research-methodology" && (
                            <>
                              <div>Register Forms: <span className="text-white bg-white/10 px-2 py-0.5 rounded ml-1">forms.gle/1f3zgPmUAQ9fa84s7</span></div>
                              <div>Admissions: <span className="text-white ml-1 font-extrabold text-blue-300">Fee Paid (INR 300)</span></div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* External Experts (Only for Design Thinking) */}
                    {reportEventId === "fdp-design-thinking" && (
                      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4 text-left animate-fade-in">
                        <h4 className="text-xs font-black uppercase text-blue-900 tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-2">
                          <Users className="w-4 h-4 text-blue-600" /> Eminent External Resource Speakers
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150">
                            <h5 className="text-xs font-black text-blue-900 uppercase">Resource Person #1</h5>
                            <p className="text-sm font-extrabold text-slate-805 mt-1">Dr. Sharvari Hemchandra Sane</p>
                            <p className="text-[11px] text-slate-600 mt-1">
                              <strong>Role:</strong> Head of the Department and Professor in Vishwaniketan College of Engineering (Electrical Engineering)
                            </p>
                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tight mt-0.5">Qualification: B.E., M.E., Ph.D. (Electrical Engineering)</p>
                          </div>
                          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150">
                            <h5 className="text-xs font-black text-blue-900 uppercase">Resource Person #2</h5>
                            <p className="text-sm font-extrabold text-slate-805 mt-1">Ms. Zoya Natterwala</p>
                            <p className="text-[11px] text-slate-600 mt-1">
                              <strong>Role:</strong> Vice President-Talent Development at Square Sequel Consulting, Principal Consultant- Learning and Development.
                            </p>
                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tight mt-0.5">Qualification: B.Com (Accounting &amp; Finance), MBA (Human Resource Development)</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Institutional Vision and Mission */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in animate-fade-in">
                      
                      <div className="bg-white p-5 rounded-3xl border border-slate-200 space-y-3 shadow-xs text-left">
                        <h4 className="text-xs font-black uppercase text-blue-900 tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" /> TSEC Vision Statement
                        </h4>
                        <p className="text-xs leading-relaxed text-slate-600 font-medium font-sans">
                          Thakur Shyamnarayan Engineering College will strive to be a leading technical institute recognized for excellence in engineering education, research and innovation.
                        </p>
                      </div>

                      <div className="bg-white p-5 rounded-3xl border border-slate-200 space-y-3 shadow-xs text-left animate-fade-in">
                        <h4 className="text-xs font-black uppercase text-blue-900 tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" /> TSEC Mission Objectives
                        </h4>
                        <ul className="space-y-2 text-xs leading-relaxed text-slate-600 font-medium list-disc pl-4 font-sans">
                          <li>To provide an excellent conducive environment that nurtures critical thinking, creativity and life-long learning amongst students.</li>
                          <li>To promote innovative research ideas to address global challenges and contribute to technological advancement.</li>
                          <li>To create entrepreneurs and competent technocrats to drive sustainable development and societal progress.</li>
                          <li>To collaborate with other academic and research institutes and industries in order to strengthen multidisciplinary education and research.</li>
                        </ul>
                      </div>

                    </div>

                  </div>
                )}

              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">
                <button
                  onClick={() => setShowReportModal(false)}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-950 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border-2 border-slate-900 shadow-sm"
                >
                  Close Report Window
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
