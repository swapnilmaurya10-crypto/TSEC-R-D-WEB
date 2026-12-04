import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  PenLine,
  Search,
  Share2,
  X,
} from "lucide-react";
import {
  BlogArticle,
  BlogDepartment,
  getCycleInfo,
  publishedBlogs,
  StudentSubmission,
} from "../data/blogsData";

const SUBMISSIONS_STORAGE_KEY = "tsec_rd_blog_submissions_v1";

const departments: Array<"All" | BlogDepartment> = [
  "All",
  "CSE (AIML)",
  "CO",
  "ECE",
  "ME",
  "ES&H",
];

interface BlogsProps {
  embedded?: boolean;
  onBackToEvents?: () => void;
}

export const Blogs: React.FC<BlogsProps> = ({
  embedded = false,
  onBackToEvents,
}) => {
  const { slug: routeSlug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const [embeddedSlug, setEmbeddedSlug] = useState<string | undefined>(undefined);
  const slug = embedded ? embeddedSlug : routeSlug;

  const openArticle = (articleSlug: string) => {
    if (embedded) {
      setEmbeddedSlug(articleSlug);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(`/blogs/${articleSlug}`);
    }
  };

  const goToBlogIndex = () => {
    if (embedded) {
      setEmbeddedSlug(undefined);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/blogs");
    }
  };

  const cycleInfo = useMemo(() => getCycleInfo(), []);

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState<"All" | BlogDepartment>(
    "All"
  );
  const [selectedIssue, setSelectedIssue] = useState<string>("All");
  const [bestOnly, setBestOnly] = useState(false);

  // Submission modal & persisted drafts
  const [submitOpen, setSubmitOpen] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState(false);
  const [submissions, setSubmissions] = useState<StudentSubmission[]>(() => {
    try {
      const saved = localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as StudentSubmission[]) : [];
    } catch {
      return [];
    }
  });

  const [formState, setFormState] = useState({
    authorName: "",
    branchSem: "",
    email: "",
    profileUrl: "",
    title: "",
    subtitle: "",
    abstract: "",
    body: "",
    visualNotes: "",
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        SUBMISSIONS_STORAGE_KEY,
        JSON.stringify(submissions)
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [submissions]);

  const activeArticle: BlogArticle | undefined = useMemo(
    () => (slug ? publishedBlogs.find((b) => b.slug === slug) : undefined),
    [slug]
  );

  const uniqueIssues = useMemo(
    () => ["All", ...Array.from(new Set(publishedBlogs.map((b) => b.issueMonth)))],
    []
  );

  const spotlightArticle = useMemo(
    () => publishedBlogs.find((b) => b.isBestSubmission) || publishedBlogs[0],
    []
  );

  const filteredArticles = useMemo(() => {
    return publishedBlogs.filter((article) => {
      if (selectedDept !== "All" && article.department !== selectedDept) {
        return false;
      }
      if (selectedIssue !== "All" && article.issueMonth !== selectedIssue) {
        return false;
      }
      if (bestOnly && !article.isBestSubmission) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const haystack = [
          article.title,
          article.subtitle,
          article.authorName,
          article.theme,
          article.department,
          ...article.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedDept, selectedIssue, bestOnly, searchQuery]);

  const wordCount = useMemo(() => {
    const trimmed = formState.body.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [formState.body]);

  const handleSubmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formState.authorName.trim() ||
      !formState.branchSem.trim() ||
      !formState.email.trim() ||
      !formState.title.trim() ||
      !formState.abstract.trim() ||
      !formState.body.trim()
    ) {
      return;
    }

    const newItem: StudentSubmission = {
      id: `sub_${Date.now()}`,
      authorName: formState.authorName.trim(),
      branchSem: formState.branchSem.trim(),
      email: formState.email.trim(),
      profileUrl: formState.profileUrl.trim() || undefined,
      title: formState.title.trim(),
      subtitle: formState.subtitle.trim(),
      abstract: formState.abstract.trim(),
      body: formState.body.trim(),
      visualNotes: formState.visualNotes.trim(),
      submittedAt: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      targetTheme: cycleInfo.currentTheme,
    };

    setSubmissions((prev) => [newItem, ...prev]);
    setSubmittedNotice(true);
    setFormState({
      authorName: "",
      branchSem: "",
      email: "",
      profileUrl: "",
      title: "",
      subtitle: "",
      abstract: "",
      body: "",
      visualNotes: "",
    });
    setTimeout(() => {
      setSubmittedNotice(false);
      setSubmitOpen(false);
    }, 2200);
  };

  const handleCopyArticleLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopiedSlug(true);
    setTimeout(() => setCopiedSlug(false), 2000);
  };

  const scrollToPublished = () => {
    const el = document.getElementById("published-articles");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // ============================================================================
  // SINGLE ARTICLE EDITORIAL READER VIEW (/blogs/:slug)
  // ============================================================================
  if (slug) {
    if (!activeArticle) {
      return (
        <div className="py-16 text-center space-y-5 max-w-xl mx-auto">
          <h2 className="text-2xl font-serif font-black text-[#4a040d]">
            Article Not Found
          </h2>
          <p className="text-sm text-slate-600">
            The requested R&amp;D student article could not be located in our
            published archive.
          </p>
          <button
            onClick={goToBlogIndex}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7a0c1a] text-white text-xs font-extrabold uppercase tracking-wider rounded-xl hover:bg-[#5e0716] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Blogs
          </button>
        </div>
      );
    }

    const relatedArticles = publishedBlogs
      .filter((b) => b.slug !== activeArticle.slug)
      .slice(0, 3);

    return (
      <article className="py-8 max-w-4xl mx-auto space-y-10 animate-fade-in text-left">
        {/* Top Back Navigation & Share Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <button
            onClick={goToBlogIndex}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#7a0c1a] hover:text-[#4a040d] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to TSEC R&amp;D Blogs
          </button>

          <button
            onClick={handleCopyArticleLink}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-slate-200 hover:border-rose-300 rounded-xl text-xs font-bold text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            {copiedSlug ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                Link Copied
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-[#7a0c1a]" />
                Share Article
              </>
            )}
          </button>
        </div>

        {/* Editorial Header */}
        <header className="space-y-5">
          {/* Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
            <span className="text-[#7a0c1a] font-extrabold">
              {activeArticle.issueMonth}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.theme}</span>
            {activeArticle.isBestSubmission && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#a16e15] font-extrabold">
                  <Award className="w-3.5 h-3.5" />
                  Best Submission
                </span>
              </>
            )}
          </div>

          <h1
            className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-[#4a040d] leading-tight"
            style={{ textWrap: "balance" }}
          >
            {activeArticle.title}
          </h1>

          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
            {activeArticle.subtitle}
          </p>

          {/* Author Attribution & Reading Stats */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4a040d] to-[#7a0c1a] text-white flex items-center justify-center font-serif font-bold text-sm flex-shrink-0">
                {activeArticle.authorInitials}
              </div>
              <div className="space-y-0.5">
                <div className="text-sm font-extrabold text-[#4a040d]">
                  {activeArticle.authorName}
                </div>
                <div className="text-xs text-slate-600">
                  {activeArticle.authorBranchSem} · {activeArticle.department}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-600 font-medium tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#7a0c1a]" />
                {activeArticle.publishedDate}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#7a0c1a]" />
                {activeArticle.readTime}
              </span>
            </div>
          </div>
        </header>

        {/* Cover Figure */}
        <figure className="space-y-2.5">
          <div className="rounded-3xl overflow-hidden border border-slate-200 bg-slate-900 aspect-[16/9]">
            <img
              src={activeArticle.coverImage}
              alt={activeArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="text-xs font-serif italic text-slate-500 px-1">
            {activeArticle.coverCaption}
          </figcaption>
        </figure>

        {/* Key Takeaways Box */}
        <section className="bg-rose-50/40 rounded-3xl border border-rose-200/80 p-6 md:p-7 space-y-3 max-w-3xl mx-auto">
          <h2 className="text-sm font-black uppercase tracking-wider text-[#4a040d]">
            Key Takeaways
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            {activeArticle.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#7a0c1a] flex-shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Main Editorial Prose (65-75ch Optimal Column) */}
        <div className="max-w-2xl mx-auto space-y-9 text-slate-800">
          {activeArticle.sections.map((section, sIdx) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-xl md:text-2xl font-serif font-bold text-[#4a040d]">
                {section.heading}
              </h2>
              {section.paragraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className={`text-[15px] md:text-base leading-[1.8] text-slate-700 ${
                    sIdx === 0 && pIdx === 0
                      ? "first-letter:text-5xl first-letter:font-serif first-letter:font-black first-letter:text-[#4a040d] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none"
                      : ""
                  }`}
                >
                  {para}
                </p>
              ))}
              {section.callout && (
                <blockquote className="my-6 py-5 px-4 border-y border-slate-200 text-center font-serif italic text-lg md:text-xl text-[#4a040d] leading-relaxed">
                  “{section.callout}”
                </blockquote>
              )}
            </section>
          ))}

          {/* Author Bio Block */}
          <div className="pt-6 border-t border-slate-200 space-y-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              About the Author
            </h3>
            <p className="text-sm font-bold text-[#4a040d]">
              {activeArticle.authorName} · {activeArticle.authorBranchSem}
            </p>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              {activeArticle.authorBio}
            </p>
          </div>

          {/* References */}
          <div className="pt-6 border-t border-slate-200 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              References &amp; Further Reading
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-xs md:text-sm text-slate-600 leading-relaxed">
              {activeArticle.references.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ol>
          </div>

          {/* Clickable Topic Tags */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3 text-xs">
            <span className="font-bold text-slate-500">Topics:</span>
            {activeArticle.tags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setSearchQuery(tag);
                  setSelectedDept("All");
                  setSelectedIssue("All");
                  setBestOnly(false);
                  goToBlogIndex();
                }}
                className="text-[#7a0c1a] font-semibold hover:underline cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Related Articles & Submit Prompt */}
        <section className="pt-8 border-t border-slate-200 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-lg font-serif font-bold text-[#4a040d]">
              More from the TSEC R&amp;D Journal
            </h3>
            <button
              onClick={() => {
                goToBlogIndex();
                setTimeout(() => setSubmitOpen(true), 100);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#7a0c1a] hover:bg-[#5e0716] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <PenLine className="w-3.5 h-3.5" />
              Submit for Next Issue
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedArticles.map((rel) => (
              <div
                key={rel.slug}
                onClick={() => openArticle(rel.slug)}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-rose-300 transition-colors cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={rel.coverImage}
                    alt={rel.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div className="space-y-1.5">
                    <div className="text-[11px] text-slate-500 font-medium">
                      {rel.department} · {rel.readTime}
                    </div>
                    <h4 className="text-sm font-serif font-bold text-[#4a040d] leading-snug">
                      {rel.title}
                    </h4>
                  </div>
                  <div className="text-xs font-semibold text-[#7a0c1a]">
                    By {rel.authorName}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>
    );
  }

  // ============================================================================
  // MAIN BLOGS ARCHIVE & CYCLE PORTAL (/blogs)
  // ============================================================================
  return (
    <div className="space-y-14 py-8 animate-fade-in text-left">
      {embedded && onBackToEvents && (
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <button
            onClick={onBackToEvents}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#7a0c1a] hover:text-[#4a040d] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Events
          </button>
          <span className="text-xs font-semibold text-slate-500">
            R&amp;D Events Hub · Student Blogs
          </span>
        </div>
      )}
      {/* 1) HERO BANNER & LIVE CYCLE TRACKER */}
      <section className="bg-gradient-to-br from-[#4a040d] via-[#7a0c1a] to-[#5e0716] rounded-3xl p-6 md:p-10 text-white border border-[#c8922a]/40 shadow-xl shadow-red-950/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
                TSEC R&amp;D Cell · Monthly Student Tech Journal
              </p>
              <h1
                className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black text-white leading-tight"
                style={{ textWrap: "balance" }}
              >
                Where Student Curiosity Becomes Published Inquiry.
              </h1>
              <p className="text-sm md:text-base text-rose-100 leading-relaxed max-w-2xl">
                Every month, TSEC scholars explore a frontier engineering
                theme—turning classroom concepts, lab experiments, and original
                ideas into peer-reviewed technical articles.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setSubmitOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#c8922a] hover:bg-[#dfb04d] text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <PenLine className="w-4 h-4" />
                Submit This Month's Article
              </button>
              <button
                onClick={scrollToPublished}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl border border-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Browse Published Blogs
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Current Theme & 15th-to-5th Cycle Stepper */}
          <div className="lg:col-span-5 bg-white text-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5 border border-white/20 shadow-lg">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#7a0c1a]">
                <span>This Month's Technical Theme</span>
                <span className="font-mono text-slate-500">
                  {cycleInfo.issueTarget}
                </span>
              </div>
              <h2 className="text-lg md:text-xl font-serif font-black text-[#4a040d] leading-snug">
                {cycleInfo.currentTheme}
              </h2>
              <p className="text-xs font-bold text-[#a16e15] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                {cycleInfo.phaseLabel}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {cycleInfo.phaseDetail}
              </p>
            </div>

            {/* 3-Step Monthly Cycle Progress */}
            <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-2 text-center">
              {[
                {
                  step: 1,
                  date: "15th",
                  label: "Theme Dropped",
                },
                {
                  step: 2,
                  date: "30th / 31st",
                  label: "Submissions Due",
                },
                {
                  step: 3,
                  date: "5th Next Mo.",
                  label: "Published",
                },
              ].map((item) => {
                const isCurrent = cycleInfo.activeStep === item.step;
                return (
                  <div
                    key={item.step}
                    className={`p-2.5 rounded-xl border ${
                      isCurrent
                        ? "bg-rose-50 border-[#7a0c1a]/40 text-[#4a040d]"
                        : "bg-slate-50 border-slate-200 text-slate-600"
                    }`}
                  >
                    <div className="text-xs font-black font-mono tabular-nums">
                      {item.date}
                    </div>
                    <div className="text-[10px] font-bold mt-0.5 leading-tight">
                      {item.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2) FEATURED THIS MONTH SPOTLIGHT */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-3">
          <div className="space-y-1">
            <h2 className="text-xl md:text-2xl font-serif font-black text-[#4a040d]">
              Featured This Month
            </h2>
            <p className="text-xs md:text-sm text-slate-600">
              Top-ranked student articles selected by the R&amp;D Editorial
              Panel for technical depth, clarity, and originality.
            </p>
          </div>
          <span className="text-xs font-bold text-[#a16e15] inline-flex items-center gap-1.5">
            <Award className="w-4 h-4" />
            Best Submission Spotlight
          </span>
        </div>

        <div
          onClick={() => openArticle(spotlightArticle.slug)}
          className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:border-rose-300 transition-colors cursor-pointer grid grid-cols-1 lg:grid-cols-12 items-stretch group"
        >
          <div className="lg:col-span-5 relative min-h-[240px] bg-slate-900 overflow-hidden">
            <img
              src={spotlightArticle.coverImage}
              alt={spotlightArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-full lg:h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              {/* Unboxed Metadata */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 font-semibold">
                <span className="text-[#7a0c1a] font-extrabold">
                  Best Submission
                </span>
                <span aria-hidden="true">·</span>
                <span>{spotlightArticle.department}</span>
                <span aria-hidden="true">·</span>
                <span>{spotlightArticle.issueMonth} Issue</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{spotlightArticle.readTime}</span>
              </div>

              <h3 className="text-xl md:text-2xl font-serif font-black text-[#4a040d] leading-snug group-hover:text-[#7a0c1a] transition-colors">
                {spotlightArticle.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                {spotlightArticle.subtitle}
              </p>

              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                {spotlightArticle.sections[0]?.paragraphs[0]}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#4a040d] text-white flex items-center justify-center font-serif font-bold text-xs">
                  {spotlightArticle.authorInitials}
                </div>
                <div className="text-xs">
                  <div className="font-bold text-[#4a040d]">
                    {spotlightArticle.authorName}
                  </div>
                  <div className="text-slate-500">
                    {spotlightArticle.authorBranchSem} ·{" "}
                    {spotlightArticle.publishedDate}
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7a0c1a] group-hover:translate-x-1 transition-transform">
                Read Spotlight Article
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3) SEARCH, DEPARTMENT & ISSUE FILTER BAR */}
      <section id="published-articles" className="space-y-6 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-3">
          <div className="space-y-1">
            <h2 className="text-xl md:text-2xl font-serif font-black text-[#4a040d]">
              Published Articles &amp; Student Perspectives
            </h2>
            <p className="text-xs md:text-sm text-slate-600">
              Explore engineering deep-dives, literature reviews, and project
              case studies authored across TSEC departments.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-slate-500 tabular-nums">
            {filteredArticles.length}{" "}
            {filteredArticles.length === 1 ? "Article" : "Articles"}
          </span>
        </div>

        {/* Filter Controls */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by topic, keyword, or author..."
                className="w-full pl-10 pr-4 py-2.5 text-xs md:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#7a0c1a] text-slate-800"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Issue Dropdown */}
              <select
                value={selectedIssue}
                onChange={(e) => setSelectedIssue(e.target.value)}
                aria-label="Filter by monthly issue"
                className="px-3.5 py-2.5 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-[#7a0c1a] cursor-pointer"
              >
                {uniqueIssues.map((issue) => (
                  <option key={issue} value={issue}>
                    {issue === "All" ? "All Monthly Issues" : `${issue} Issue`}
                  </option>
                ))}
              </select>

              {/* Best Submissions Toggle */}
              <button
                onClick={() => setBestOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  bestOnly
                    ? "bg-[#7a0c1a] text-white border-[#7a0c1a]"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-rose-300"
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                Best Submissions Only
              </button>
            </div>
          </div>

          {/* Department Segmented Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
            {departments.map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#4a040d] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-[#4a040d]"
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4) PUBLISHED ARTICLES GRID */}
        {filteredArticles.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-4">
            <p className="text-sm text-slate-600">
              No articles match your current filter. Clear filters to view all
              published editions.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedDept("All");
                setSelectedIssue("All");
                setBestOnly(false);
              }}
              className="px-4 py-2 bg-[#7a0c1a] text-white text-xs font-bold rounded-xl hover:bg-[#5e0716] transition-colors cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <motion.article
                key={article.slug}
                whileHover={{ y: -3 }}
                onClick={() => openArticle(article.slug)}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:border-rose-300 transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-5 space-y-2.5">
                    {/* Clean Unboxed Metadata */}
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                      <span className="text-[#7a0c1a] font-extrabold">
                        {article.department}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                      {article.isBestSubmission && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#a16e15] font-bold">
                            Best Submission
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-base md:text-lg font-serif font-bold text-[#4a040d] leading-snug group-hover:text-[#7a0c1a] transition-colors line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {article.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#4a040d] truncate">
                    {article.authorName} ({article.authorBranchSem.split("·")[0].trim()})
                  </span>
                  <span className="text-slate-500 font-medium tabular-nums flex-shrink-0">
                    {article.readTime}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Recently Submitted Manuscripts Queued by Current Visitor */}
      {submissions.length > 0 && (
        <section className="bg-rose-50/40 rounded-3xl border border-rose-200 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-200/70 pb-3">
            <div className="flex items-center gap-2 text-[#4a040d]">
              <FileText className="w-4 h-4 text-[#7a0c1a]" />
              <h3 className="text-base font-serif font-bold">
                Submitted Manuscripts (Queued for Editorial Review)
              </h3>
            </div>
            <span className="text-xs font-mono font-bold text-[#7a0c1a]">
              {submissions.length} Submitted
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {submissions.map((sub) => (
              <div
                key={sub.id}
                className="bg-white rounded-2xl border border-rose-200/80 p-4 space-y-1.5"
              >
                <div className="text-[11px] font-semibold text-slate-500">
                  Target: {sub.targetTheme} · Submitted {sub.submittedAt}
                </div>
                <h4 className="text-sm font-serif font-bold text-[#4a040d]">
                  {sub.title}
                </h4>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {sub.abstract}
                </p>
                <div className="text-xs font-bold text-[#7a0c1a] pt-1">
                  {sub.authorName} · {sub.branchSem}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5) HOW TO SUBMIT SECTION (15th-to-5th Cycle + Checklist) */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-10 shadow-sm space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 15th-to-5th Monthly Cycle Timeline */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#7a0c1a]">
                Student Author Guidelines
              </p>
              <h2 className="text-2xl font-serif font-black text-[#4a040d] leading-tight">
                Write for the TSEC R&amp;D Blog
              </h2>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                Have an engineering insight, a breakdown of an emerging
                technology, or lessons from a lab project you want to share? You
                don't need a full research paper to start publishing—our monthly
                cycle gives every TSEC student a structured platform to write,
                get reviewed, and build a verified technical portfolio.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {[
                {
                  date: "15th of Every Month",
                  title: "Theme Announcement",
                  desc: "We unveil a fresh technical theme across AI, Electronics, Materials, Sustainability, and Core Engineering.",
                },
                {
                  date: "30th / 31st of the Month",
                  title: "Submission Deadline",
                  desc: "Draft, polish, and submit your original article aligned with the month's theme before midnight on the final day of the month.",
                },
                {
                  date: "5th of the Next Month",
                  title: "Publication & Spotlight",
                  desc: "Selected articles go live on the R&D portal, and top entries receive the Best Submission spotlight and Cell recognition.",
                },
              ].map((step) => (
                <div
                  key={step.date}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1"
                >
                  <div className="text-[11px] font-mono font-bold text-[#7a0c1a] uppercase">
                    {step.date}
                  </div>
                  <h3 className="text-sm font-bold text-[#4a040d]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Submission Requirements Checklist & CTA */}
          <div className="lg:col-span-7 bg-rose-50/35 rounded-3xl border border-rose-200/80 p-6 md:p-8 space-y-6">
            <div className="space-y-1.5 border-b border-rose-200/70 pb-4">
              <h3 className="text-lg font-serif font-bold text-[#4a040d] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#7a0c1a]" />
                What to Include in Your Submission
              </h3>
              <p className="text-xs text-slate-600">
                Prepare the following details before submitting your manuscript
                for the {cycleInfo.issueTarget}:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700 leading-relaxed">
              {[
                {
                  num: "01.",
                  title: "Author Details",
                  text: "Full Name, Branch, Division, and Year/Semester (e.g., TE – Computer, SE – AIML B).",
                },
                {
                  num: "02.",
                  title: "Article Title & Subtitle",
                  text: "A clear, descriptive headline paired with a concise one-sentence hook.",
                },
                {
                  num: "03.",
                  title: "Abstract / Summary",
                  text: "A 2–3 line executive overview of what readers will take away.",
                },
                {
                  num: "04.",
                  title: "Article Body (800–1,500 words)",
                  text: "Original, plagiarism-free content with clear subheadings, code or equations, and cited references.",
                },
                {
                  num: "05.",
                  title: "Cover Image or Visual",
                  text: "A high-resolution relevant diagram, prototype photo, or figure with proper attribution.",
                },
                {
                  num: "06.",
                  title: "Contact & Profile Links",
                  text: "TSEC/personal email and optional LinkedIn or GitHub URL for your author card.",
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="bg-white p-4 rounded-2xl border border-slate-200/80 space-y-1"
                >
                  <div className="text-xs font-extrabold text-[#4a040d]">
                    <span className="text-[#c8922a] font-mono mr-1.5">
                      {item.num}
                    </span>
                    {item.title}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-600">
                Current Theme:{" "}
                <strong className="text-[#4a040d]">
                  {cycleInfo.currentTheme}
                </strong>
              </p>
              <button
                onClick={() => setSubmitOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#7a0c1a] hover:bg-[#5e0716] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <PenLine className="w-4 h-4" />
                Submit Your Article Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLE SUBMISSION MODAL */}
      <AnimatePresence>
        {submitOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSubmitOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8"
            >
              <div className="bg-gradient-to-r from-[#4a040d] to-[#7a0c1a] p-6 text-white flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
                    {cycleInfo.issueTarget} · Theme: {cycleInfo.currentTheme}
                  </p>
                  <h3 className="text-xl font-serif font-black">
                    Submit Student Blog Manuscript
                  </h3>
                </div>
                <button
                  onClick={() => setSubmitOpen(false)}
                  aria-label="Close submission form"
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {submittedNotice ? (
                <div className="p-10 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-serif font-bold text-[#4a040d]">
                    Manuscript Received
                  </h4>
                  <p className="text-xs md:text-sm text-slate-600 max-w-md mx-auto">
                    Your article has been queued for editorial review ahead of
                    the 5th monthly publication release.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmissionSubmit}
                  className="p-6 space-y-4 max-h-[75vh] overflow-y-auto"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#4a040d] block">
                        Author Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.authorName}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            authorName: e.target.value,
                          })
                        }
                        placeholder="e.g., Priya Sharma"
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#7a0c1a]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#4a040d] block">
                        Branch &amp; Semester *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.branchSem}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            branchSem: e.target.value,
                          })
                        }
                        placeholder="e.g., SE-AIML B · Sem III"
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#7a0c1a]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#4a040d] block">
                        TSEC / Personal Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        placeholder="student@tsecmumbai.in"
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#7a0c1a]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#4a040d] block">
                        LinkedIn / GitHub URL (Optional)
                      </label>
                      <input
                        type="url"
                        value={formState.profileUrl}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            profileUrl: e.target.value,
                          })
                        }
                        placeholder="https://github.com/username"
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#7a0c1a]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#4a040d] block">
                      Article Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.title}
                      onChange={(e) =>
                        setFormState({ ...formState, title: e.target.value })
                      }
                      placeholder="Concise, engaging technical headline"
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#7a0c1a]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#4a040d] block">
                      Subtitle / One-Line Hook
                    </label>
                    <input
                      type="text"
                      value={formState.subtitle}
                      onChange={(e) =>
                        setFormState({ ...formState, subtitle: e.target.value })
                      }
                      placeholder="What specific problem or insight does this article examine?"
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#7a0c1a]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#4a040d] block">
                      Abstract / Executive Summary (2–3 lines) *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={formState.abstract}
                      onChange={(e) =>
                        setFormState({ ...formState, abstract: e.target.value })
                      }
                      placeholder="Summarize key findings and takeaways for readers..."
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#7a0c1a]"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#4a040d]">
                        Article Body (Recommended: 800–1,500 words) *
                      </label>
                      <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                        {wordCount} words
                      </span>
                    </div>
                    <textarea
                      required
                      rows={6}
                      value={formState.body}
                      onChange={(e) =>
                        setFormState({ ...formState, body: e.target.value })
                      }
                      placeholder="Paste your structured article text with section headings and cited references..."
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#7a0c1a]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#4a040d] block">
                      Cover Visual / Diagram Link &amp; Credit
                    </label>
                    <input
                      type="text"
                      value={formState.visualNotes}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          visualNotes: e.target.value,
                        })
                      }
                      placeholder="Link to original diagram/photo or image attribution note"
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#7a0c1a]"
                    />
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitOpen(false)}
                      className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#7a0c1a] hover:bg-[#5e0716] text-white text-xs font-extrabold uppercase tracking-wider rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Submit Manuscript
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
