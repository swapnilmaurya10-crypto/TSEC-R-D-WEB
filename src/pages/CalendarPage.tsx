import React, { useState } from "react";
import { motion } from "motion/react";
import { Table, List } from "lucide-react";
import { academicCalendar } from "../data/researchData";

export const CalendarPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<"timeline" | "table">("timeline");

  const filteredEvents = academicCalendar;

  return (
    <div className="space-y-12 py-8 animate-fade-in relative max-w-4xl mx-auto text-left">
      
      {/* Page intro header */}
      <section className="text-center space-y-2">
        <h2 className="text-2xl md:text-4xl font-serif font-black text-blue-950 leading-none">
          Academic Activity Calendar
        </h2>
        <div className="w-12 h-1 bg-blue-600 mx-auto mt-2"></div>
      </section>

      {/* View Selector Toggle (Segmented Control) */}
      <section className="flex justify-center">
        <div className="bg-slate-100/40 p-1.5 rounded-2xl border-2 border-slate-800 flex gap-2 shadow-md">
          <button
            onClick={() => setViewMode("timeline")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border-2 font-sans shadow-md ${
              viewMode === "timeline"
                ? "bg-white text-blue-950 border-blue-950 border-b-4 border-b-blue-900 font-bold"
                : "bg-slate-50 text-slate-900 border-slate-800 hover:border-blue-700 hover:text-blue-900"
            }`}
          >
            <List className="w-4 h-4 text-blue-600" />
            Timeline View
          </button>
          <button
            onClick={() => setViewMode("table")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border-2 font-sans shadow-md ${
              viewMode === "table"
                ? "bg-white text-blue-950 border-blue-950 border-b-4 border-b-blue-900 font-bold"
                : "bg-slate-50 text-slate-900 border-slate-800 hover:border-blue-705 hover:text-blue-900"
            }`}
          >
            <Table className="w-4 h-4 text-blue-600" />
            Table View
          </button>
        </div>
      </section>

      {viewMode === "timeline" ? (
        /* 3D Dynamic Vertical Timeline */
        <section className="relative px-4 md:px-12 py-4">
          {/* Central connecting backbone line with high contrast */}
          <div className="absolute top-0 bottom-0 left-4 md:left-1/2 w-0.5 bg-slate-200 transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {filteredEvents.map((row, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <motion.div
                  key={row.event + idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.04 }}
                  className={`flex flex-col md:flex-row relative items-start gap-4 md:gap-0 ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  
                  {/* Timeline node badge (Dot) exactly positioned on centerline */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-white border-2 border-blue-600 transform -translate-x-[15px] md:-translate-x-4 flex items-center justify-center shadow-md z-20">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
                  </div>

                  {/* Timeline Card Container with offset */}
                  <div className={`w-full md:w-[45%] pl-10 md:pl-0 ${isLeft ? "md:pr-8" : "md:pl-8"}`}>
                    
                    <motion.div
                      whileHover={{ y: -5, scale: 1.01 }}
                      className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-lg shadow-blue-500/5 hover:border-blue-300 transition-all duration-300 relative overflow-hidden group"
                    >
                      {/* Corner accent highlighting type color */}
                      <div className="absolute top-0 left-0 right-0 h-1.5 bg-blue-600 transition-all"></div>

                      <div className="space-y-2.5 pt-2">
                         {/* Top Meta info */}
                        <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
                          <span className="font-serif font-black text-blue-600 text-xs tracking-tight">{row.month}</span>
                          <span className="text-slate-500 font-mono text-[9px] font-bold uppercase">{row.date}</span>
                        </div>

                        {/* Event description */}
                        <h4 className="text-blue-950 font-extrabold text-xs md:text-sm leading-snug group-hover:text-blue-700 transition-colors">
                          {row.event}
                        </h4>
                      </div>
                    </motion.div>

                  </div>

                </motion.div>
              );
            })}
          </div>
        </section>
      ) : (
        /* Table View */
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white border-2 border-slate-800 rounded-3xl overflow-hidden shadow-xl"
        >
          <div className="overflow-x-auto overflow-y-hidden">
            <table className="w-full text-left border-collapse font-sans text-xs md:text-sm whitespace-normal">
              <thead>
                <tr className="bg-slate-50 border-b-2 border-slate-800">
                  <th className="p-4 font-black uppercase tracking-wider text-slate-600 text-center w-24">Month</th>
                  <th className="p-4 font-black uppercase tracking-wider text-slate-600">Event Title & Activities</th>
                  <th className="p-4 font-black uppercase tracking-wider text-slate-600 w-52">Schedule / Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredEvents.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="p-12 text-center text-slate-500 font-medium">
                      No matching events found.
                    </td>
                  </tr>
                ) : (
                  filteredEvents.map((row, idx) => {
                    return (
                      <tr 
                        key={row.event + idx} 
                        className="hover:bg-slate-50/60 transition-colors group"
                      >
                        <td className="p-4 text-center">
                          <span className="font-serif font-black text-blue-900 text-xs bg-blue-50/70 border border-blue-100 px-3 py-1 rounded-xl shadow-xs inline-block">
                            {row.month}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-blue-950 font-black text-xs md:text-xs leading-relaxed tracking-tight group-hover:text-blue-700 transition-colors">
                            {row.event}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-slate-700 font-mono text-[10px] font-bold bg-slate-100 border border-slate-200 px-2.5 py-1 rounded inline-block shadow-xs">
                            {row.date}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </motion.section>
      )}

    </div>
  );
};
