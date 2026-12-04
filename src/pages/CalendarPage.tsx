import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  Table,
  List,
  Calendar,
  BookOpen,
} from "lucide-react";
import {
  academicCalendar,
  ongoingPublicationActivities,
  quarterlyCalendarMeta,
  quarterlyCalendarPlan,
  QuarterId,
} from "../data/researchData";

type ScheduleTab = "quarterly" | "archive";
type QuarterFilter = "ALL" | QuarterId;

const QUARTER_ORDER: QuarterId[] = ["Q1", "Q2", "Q3", "Q4"];

export const CalendarPage: React.FC = () => {
  const [scheduleTab, setScheduleTab] = useState<ScheduleTab>("quarterly");
  const [selectedQuarter, setSelectedQuarter] = useState<QuarterFilter>("ALL");
  const [viewMode, setViewMode] = useState<"timeline" | "table">("timeline");

  const filteredQuarterlyEvents = useMemo(() => {
    if (selectedQuarter === "ALL") return quarterlyCalendarPlan;
    return quarterlyCalendarPlan.filter((e) => e.quarter === selectedQuarter);
  }, [selectedQuarter]);

  const visibleQuarters: QuarterId[] =
    selectedQuarter === "ALL" ? QUARTER_ORDER : [selectedQuarter];

  return (
    <div className="space-y-12 py-8 animate-fade-in relative max-w-6xl mx-auto text-left">
      {/* Page Intro Header */}
      <section className="text-center space-y-3 max-w-2xl mx-auto">
        <h2
          className="text-xl md:text-3xl lg:text-4xl font-serif font-black text-[#4a040d] tracking-tight leading-none"
          style={{ textWrap: "balance" }}
        >
          Activity Calendar
        </h2>
        <div className="w-12 h-1 bg-[#c8922a] mx-auto mt-2"></div>
        <p className="text-xs md:text-sm text-slate-600 leading-relaxed pt-1">
          Quarter-wise R&amp;D activities, ongoing publication activities, and
          annual archive.
        </p>
      </section>

      {/* Primary Controls Bar: Schedule Cycle + View Switcher + PDF Download */}
      <section className="bg-white rounded-3xl border border-slate-200 p-4 md:p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Schedule Selector */}
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start">
            <button
              onClick={() => setScheduleTab("quarterly")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                scheduleTab === "quarterly"
                  ? "bg-[#7a0c1a] text-white shadow-sm"
                  : "text-slate-700 hover:text-[#4a040d]"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              Quarter-Wise Plan
            </button>
            <button
              onClick={() => setScheduleTab("archive")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                scheduleTab === "archive"
                  ? "bg-[#7a0c1a] text-white shadow-sm"
                  : "text-slate-700 hover:text-[#4a040d]"
              }`}
            >
              Previous Archive A.Y 2025-2026
            </button>
          </div>

          {/* Right: Timeline / Table View Switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              <button
                onClick={() => setViewMode("timeline")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === "timeline"
                    ? "bg-white text-[#4a040d] shadow-sm"
                    : "text-slate-600 hover:text-[#4a040d]"
                }`}
              >
                <List className="w-3.5 h-3.5 text-[#7a0c1a]" />
                Timeline View
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === "table"
                    ? "bg-white text-[#4a040d] shadow-sm"
                    : "text-slate-600 hover:text-[#4a040d]"
                }`}
              >
                <Table className="w-3.5 h-3.5 text-[#7a0c1a]" />
                Table View
              </button>
            </div>
          </div>
        </div>

        {/* Quarter Filter Controls (shown for Quarter-Wise Plan) */}
        {scheduleTab === "quarterly" && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "ALL", label: "All Quarters (25)" },
                  { id: "Q1", label: "Quarter 1 (April 2026 – June 2026)" },
                  { id: "Q2", label: "Quarter 2 (July 2026 – September 2026)" },
                  { id: "Q3", label: "Quarter 3 (October 2026 – December 2026)" },
                  { id: "Q4", label: "Quarter 4 (January 2027 – March 2027)" },
                ] as { id: QuarterFilter; label: string }[]
              ).map((q) => {
                const isActive = selectedQuarter === q.id;
                return (
                  <button
                    key={q.id}
                    onClick={() => setSelectedQuarter(q.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? "bg-[#4a040d] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-[#4a040d]"
                    }`}
                  >
                    {q.label}
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
              Showing {filteredQuarterlyEvents.length} activities
            </span>
          </div>
        )}
      </section>

      {/* =====================================================================
          TAB 1: QUARTER-WISE R&D ACTIVITY PLAN
      ===================================================================== */}
      {scheduleTab === "quarterly" && (
        <div className="space-y-12">
          {viewMode === "timeline" ? (
            <div className="space-y-12">
              {visibleQuarters.map((qId) => {
                const meta = quarterlyCalendarMeta[qId];
                const items = quarterlyCalendarPlan.filter(
                  (e) => e.quarter === qId
                );

                return (
                  <section key={qId} className="space-y-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
                      <h3 className="text-lg md:text-xl font-serif font-black text-[#4a040d]">
                        {meta.title} ({meta.period})
                      </h3>
                      <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
                        {items.length} Activities
                      </span>
                    </div>

                    <div className="relative px-2 md:px-8 py-2">
                      {/* Central connecting backbone */}
                      <div className="absolute top-0 bottom-0 left-3 md:left-1/2 w-px bg-slate-200 transform md:-translate-x-1/2" />

                      <div className="space-y-8">
                        {items.map((row, idx) => {
                          const isLeft = idx % 2 === 0;

                          return (
                            <motion.div
                              key={row.id}
                              initial={{ opacity: 0, y: 18 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.35, delay: idx * 0.03 }}
                              className={`flex flex-col md:flex-row relative items-start gap-4 md:gap-0 ${
                                isLeft ? "md:justify-start" : "md:justify-end"
                              }`}
                            >
                              {/* Static Timeline Marker */}
                              <div className="absolute left-3 md:left-1/2 top-5 w-3.5 h-3.5 rounded-full bg-[#7a0c1a] ring-4 ring-white transform -translate-x-[6px] md:-translate-x-1/2 z-20" />

                              <div
                                className={`w-full md:w-[46%] pl-9 md:pl-0 ${
                                  isLeft ? "md:pr-8" : "md:pl-8"
                                }`}
                              >
                                <div className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-rose-300 shadow-sm transition-colors">
                                  <h4 className="text-[#4a040d] font-serif font-bold text-sm md:text-base leading-snug">
                                    {row.event}
                                  </h4>
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            /* Quarter-Wise Table View */
            <div className="space-y-10">
              {visibleQuarters.map((qId) => {
                const meta = quarterlyCalendarMeta[qId];
                const items = quarterlyCalendarPlan.filter(
                  (e) => e.quarter === qId
                );

                return (
                  <motion.section
                    key={qId}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-serif font-black text-[#4a040d]">
                        {meta.title} ({meta.period})
                      </h3>
                      <span className="text-xs font-mono text-slate-500 tabular-nums">
                        {items.length} Activities
                      </span>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs md:text-sm">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                              <th className="p-4 font-bold w-16">#</th>
                              <th className="p-4 font-bold">
                                Activity / Event
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {items.map((row, idx) => (
                              <tr
                                key={row.id}
                                className="hover:bg-slate-50/70 transition-colors align-top"
                              >
                                <td className="p-4 font-mono text-xs font-bold text-slate-500 tabular-nums">
                                  {idx + 1}
                                </td>
                                <td className="p-4 font-bold text-[#4a040d] leading-snug">
                                  {row.event}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.section>
                );
              })}
            </div>
          )}

          {/* Ongoing Annual Publication Activity */}
          <section className="space-y-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-[#7a0c1a]" />
              <h3 className="text-lg md:text-xl font-serif font-black text-[#4a040d]">
                Ongoing Annual Publication Activity
              </h3>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="p-4 font-bold w-16">#</th>
                      <th className="p-4 font-bold">Activity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {ongoingPublicationActivities.map((item, idx) => (
                      <tr
                        key={item.activity}
                        className="hover:bg-slate-50/70 transition-colors align-top"
                      >
                        <td className="p-4 font-mono text-xs font-bold text-slate-500 tabular-nums">
                          {idx + 1}
                        </td>
                        <td className="p-4 font-semibold text-[#4a040d] leading-snug">
                          {item.activity}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =====================================================================
          TAB 2: ARCHIVE SCHEDULE
      ===================================================================== */}
      {scheduleTab === "archive" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
            <h3 className="text-lg md:text-xl font-serif font-black text-[#4a040d]">
              Previous Archive A.Y 2025-2026
            </h3>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {academicCalendar.length} Events
            </span>
          </div>

          {viewMode === "timeline" ? (
            <section className="relative px-2 md:px-10 py-4">
              <div className="absolute top-0 bottom-0 left-3 md:left-1/2 w-px bg-slate-200 transform md:-translate-x-1/2" />
              <div className="space-y-8">
                {academicCalendar.map((row, idx) => {
                  const isLeft = idx % 2 === 0;
                  return (
                    <motion.div
                      key={row.event + idx}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.02 }}
                      className={`flex flex-col md:flex-row relative items-start gap-4 md:gap-0 ${
                        isLeft ? "md:justify-start" : "md:justify-end"
                      }`}
                    >
                      <div className="absolute left-3 md:left-1/2 top-5 w-3.5 h-3.5 rounded-full bg-[#7a0c1a] ring-4 ring-white transform -translate-x-[6px] md:-translate-x-1/2 z-20" />
                      <div
                        className={`w-full md:w-[46%] pl-9 md:pl-0 ${
                          isLeft ? "md:pr-8" : "md:pl-8"
                        }`}
                      >
                        <div className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-rose-300 shadow-sm transition-colors">
                          <h4 className="text-[#4a040d] font-serif font-bold text-sm md:text-base leading-snug">
                            {row.event}
                          </h4>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          ) : (
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="p-4 font-bold w-16">#</th>
                      <th className="p-4 font-bold">
                        Event Title &amp; Activities
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {academicCalendar.map((row, idx) => (
                      <tr
                        key={row.event + idx}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        <td className="p-4 font-mono text-xs font-bold text-slate-500 tabular-nums">
                          {idx + 1}
                        </td>
                        <td className="p-4 font-semibold text-[#4a040d]">
                          {row.event}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.section>
          )}
        </div>
      )}
    </div>
  );
};
