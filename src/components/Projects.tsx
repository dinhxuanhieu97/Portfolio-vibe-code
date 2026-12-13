import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Github, 
  ExternalLink, 
  Activity, 
  Globe, 
  Smartphone, 
  Apple,
  Link2, 
  BookOpen, 
  ChevronDown, 
  AlertCircle, 
  Wrench, 
  CheckCircle2, 
  TrendingUp 
} from "lucide-react";
import { portfolioData } from "../data/portfolio";

export default function Projects() {
  const { projects } = portfolioData;
  const [activeTab, setActiveTab] = useState<"websites" | "mobile">("websites");
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});

  const currentItems = activeTab === "websites" ? projects.websites : projects.mobileApps;

  const toggleExpand = (title: string) => {
    setExpandedProjects(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const renderDescription = (desc: string) => {
    if (desc.includes("\n") || desc.includes("•")) {
      return (
        <div className="space-y-2 mb-6 text-text-muted text-sm md:text-base leading-relaxed line-clamp-3 min-h-[4.5rem] md:min-h-[5.25rem] overflow-hidden" title={desc}>
          {desc.split("\n").filter(line => line.trim().length > 0).slice(0, 3).map((line, idx) => {
            const cleanLine = line.replace(/^[•\s*-]+/, "").trim();
            return (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="text-primary mt-1.5 shrink-0 select-none text-[8px]">◆</span>
                <span className="text-text-muted line-clamp-1">{cleanLine}</span>
              </div>
            );
          })}
        </div>
      );
    }
    return (
      <p 
        className="text-text-muted text-sm md:text-base mb-6 leading-relaxed line-clamp-3 min-h-[4.5rem] md:min-h-[5.25rem]"
        title={desc}
      >
        {desc}
      </p>
    );
  };

  return (
    <section id="projects" className="py-14 md:py-20 lg:py-28 px-6 relative bg-bg overflow-hidden">
      {/* Background patterns */}
      <div className="hidden md:block absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 blur-[120px] rounded-full -z-10"></div>
      
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-10 md:mb-14 text-center"
        >
          <span className="section-label">{projects.label}</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold font-heading">{projects.title}</h2>
          <p className="text-text-muted mt-4 md:mt-6 max-w-2xl text-base md:text-lg">
            {projects.intro}
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 md:mb-16">
          <button 
            onClick={() => setActiveTab("websites")}
            className={`px-6 py-3 rounded-full font-bold font-heading text-sm transition-all duration-300 relative cursor-pointer border ${
              activeTab === "websites" 
                ? "text-primary border-primary/30" 
                : "text-text-muted hover:text-primary border-slate-200/60 dark:border-white/5 bg-slate-100/60 dark:bg-white/5"
            }`}
          >
            {activeTab === "websites" && (
              <motion.div 
                layoutId="activeTabOutline" 
                className="absolute inset-0 bg-primary/10 rounded-full -z-10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <Globe size={16} /> Websites & Web Apps ({projects.websites.length})
            </span>
          </button>
          <button 
            onClick={() => setActiveTab("mobile")}
            className={`px-6 py-3 rounded-full font-bold font-heading text-sm transition-all duration-300 relative cursor-pointer border ${
              activeTab === "mobile" 
                ? "text-primary border-primary/30" 
                : "text-text-muted hover:text-primary border-slate-200/60 dark:border-white/5 bg-slate-100/60 dark:bg-white/5"
            }`}
          >
            {activeTab === "mobile" && (
              <motion.div 
                layoutId="activeTabOutline" 
                className="absolute inset-0 bg-primary/10 rounded-full -z-10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <Smartphone size={16} /> Mobile Apps ({projects.mobileApps.length})
            </span>
          </button>
        </div>

        {/* Tab Content Wrapper */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {activeTab === "websites" ? (
              <motion.div
                key="websites-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                {/* Websites Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
                  {projects.websites.map((project, index) => (
                    <motion.div
                      key={project.title}
                      initial={{ opacity: 0, scale: 0.98, y: 15 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                      className="group relative flex flex-col h-full glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/5 hover:border-primary/20 transition-all duration-300"
                    >
                      {/* Background glow on hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/5 group-hover:to-primary/10 transition-all duration-500 -z-10"></div>
                      
                      {/* Interactive Project Visual Image */}
                      {project.image && (
                        <div className="relative w-full aspect-[16/10] overflow-hidden border-b border-white/5 bg-slate-950/40 shrink-0">
                          <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-transparent to-transparent z-10" />
                          <img
                            src={project.image}
                            alt={project.title}
                            loading={project.loading || "lazy"}
                            decoding="async"
                            width={project.imageWidth || 1200}
                            height={project.imageHeight || 600}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 grayscale-[0.25]"
                          />
                        </div>
                      )}

                      <div className="p-5 sm:p-7 md:p-8 flex flex-col flex-1">
                        {/* Header & Meta */}
                        <div className="flex justify-between items-start gap-4 mb-4">
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] font-mono font-bold tracking-widest text-primary/80 uppercase bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20 mb-2.5 inline-block">
                              {project.role}
                            </span>
                            <h3 
                              className="text-xl md:text-2xl font-bold group-hover:text-primary transition-colors font-heading leading-snug line-clamp-2 min-h-[3.25rem] md:min-h-[4.25rem]"
                              title={project.title}
                            >
                              {project.title}
                            </h3>
                          </div>
                          <div className="hidden sm:flex gap-2.5 shrink-0 pt-1">
                            {project.link && (
                              <a 
                                href={project.link} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:text-primary transition-all duration-200"
                                title="View Website"
                              >
                                <Globe size={17} />
                              </a>
                            )}
                            {project.appStore && (
                              <a 
                                href={project.appStore} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:text-primary transition-all duration-200"
                                title="View on App Store"
                              >
                                <Apple size={17} />
                              </a>
                            )}
                            {project.github && (
                              <a 
                                href={project.github} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:text-primary transition-all duration-200"
                                title="View Source Code (GitHub)"
                              >
                                <Github size={17} />
                              </a>
                            )}
                          </div>
                        </div>

                        <p 
                          className="text-primary font-mono text-xs uppercase tracking-wider mb-3 font-bold line-clamp-2 min-h-[2rem] md:min-h-[2.5rem] flex items-center"
                          title={project.short}
                        >
                          {project.short}
                        </p>

                        {renderDescription(project.description)}

                        {/* Action Buttons: Live Website, App Store, GitHub & Case Study Details */}
                        <div className="border-t border-white/5 pt-4 mb-4 flex items-center justify-between gap-2.5 sm:gap-3 flex-wrap min-h-[3.25rem]">
                          <div className="contents sm:flex items-center gap-2.5 flex-wrap">
                            {project.link && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex flex-1 sm:flex-none whitespace-nowrap justify-center items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-primary text-slate-950 hover:bg-primary-hover font-bold text-xs uppercase tracking-wider font-heading transition-all duration-200 shadow-md hover:shadow-primary/20 cursor-pointer"
                              >
                                <Globe size={14} />
                                <span><span className="hidden sm:inline">VIEW </span>WEBSITE</span>
                                <ExternalLink size={13} className="hidden sm:block" />
                              </a>
                            )}

                            {project.appStore && (
                              <a
                                href={project.appStore}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex flex-1 sm:flex-none whitespace-nowrap justify-center items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-slate-100/90 dark:bg-white/10 hover:bg-slate-200/90 dark:hover:bg-white/15 border border-slate-300 dark:border-white/15 text-slate-800 dark:text-white hover:text-primary dark:hover:text-primary font-bold text-xs uppercase tracking-wider font-heading transition-all duration-200 cursor-pointer shadow-sm"
                              >
                                <Apple size={14} />
                                <span>APP STORE</span>
                                <ExternalLink size={13} className="hidden sm:block" />
                              </a>
                            )}

                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex flex-1 sm:flex-none whitespace-nowrap justify-center items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-slate-100/90 dark:bg-white/5 hover:bg-slate-200/90 dark:hover:bg-white/10 border border-slate-300 dark:border-white/10 text-slate-800 dark:text-white hover:text-primary dark:hover:text-primary font-bold text-xs uppercase tracking-wider font-heading transition-all duration-200 cursor-pointer"
                              >
                                <Github size={14} />
                                <span><span className="hidden sm:inline">VIEW </span>GITHUB</span>
                                <ExternalLink size={13} className="hidden sm:block" />
                              </a>
                            )}
                          </div>

                          {project.problem && (
                            <button
                              onClick={() => toggleExpand(project.title)}
                              className={`inline-flex flex-1 sm:flex-none whitespace-nowrap justify-center items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-xl border text-xs font-bold font-heading uppercase tracking-wider transition-all duration-200 cursor-pointer sm:ml-auto shadow-sm active:scale-95 group ${
                                expandedProjects[project.title]
                                  ? "bg-primary/15 text-primary border-primary/30 shadow-primary/10"
                                  : "bg-slate-100/90 dark:bg-white/5 hover:bg-primary/10 dark:hover:bg-primary/15 text-slate-700 dark:text-text-muted hover:text-primary dark:hover:text-primary border-slate-300 dark:border-white/10 hover:border-primary/40 dark:hover:border-primary/40"
                              }`}
                              aria-expanded={!!expandedProjects[project.title]}
                            >
                              <BookOpen size={14} className={expandedProjects[project.title] ? "text-primary" : "text-slate-500 dark:text-text-muted group-hover:text-primary transition-colors"} />
                              <span>{expandedProjects[project.title] ? "Hide Case Study" : <>Case Study<span className="hidden sm:inline"> Breakdown</span></>}</span>
                              <motion.span
                                animate={{ rotate: expandedProjects[project.title] ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                                className="shrink-0 text-slate-500 dark:text-text-muted group-hover:text-primary transition-colors"
                              >
                                <ChevronDown size={14} />
                              </motion.span>
                            </button>
                          )}
                        </div>

                        <AnimatePresence initial={false}>
                          {project.problem && expandedProjects[project.title] && (
                            <motion.div
                              initial={{ height: 0, opacity: 0, marginTop: 0 }}
                              animate={{ height: "auto", opacity: 1, marginTop: 14 }}
                              exit={{ height: 0, opacity: 0, marginTop: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                              className="overflow-hidden text-left mb-4"
                            >
                              <div className="p-4 md:p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-xs leading-relaxed space-y-3 shadow-inner">
                                <div className="flex items-center justify-between pb-2 border-b border-white/5">
                                  <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    <span className="font-heading font-bold text-xs uppercase tracking-wider text-white">
                                      Technical Architecture & Case Study
                                    </span>
                                  </div>
                                  <span className="text-[10px] font-mono text-primary/80 uppercase font-semibold bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">Case Study</span>
                                </div>

                                <div className="rounded-xl p-3 bg-red-500/5 border border-red-500/15">
                                  <div className="flex items-center gap-1.5 text-red-400 font-bold uppercase tracking-wider mb-1 font-heading text-[11px]">
                                    <AlertCircle size={13} className="shrink-0" />
                                    <span>Technical Challenge</span>
                                  </div>
                                  <p className="text-text-muted text-xs leading-relaxed pl-4">{project.problem}</p>
                                </div>

                                <div className="rounded-xl p-3 bg-primary/5 border border-primary/15">
                                  <div className="flex items-center gap-1.5 text-primary font-bold uppercase tracking-wider mb-1 font-heading text-[11px]">
                                    <Wrench size={13} className="shrink-0" />
                                    <span>Engineered Solution</span>
                                  </div>
                                  <p className="text-text-muted text-xs leading-relaxed pl-4">{project.solution}</p>
                                </div>

                                <div className="rounded-xl p-3 bg-emerald-500/5 border border-emerald-500/15">
                                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider mb-1 font-heading text-[11px]">
                                    <CheckCircle2 size={13} className="shrink-0" />
                                    <span>Delivered Outcome</span>
                                  </div>
                                  <p className="text-text-muted text-xs leading-relaxed pl-4">{project.result}</p>
                                </div>

                                {project.metrics && (
                                  <div className="p-3 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-xl border border-primary/20 text-primary flex items-start gap-2.5">
                                    <TrendingUp size={15} className="shrink-0 mt-0.5" />
                                    <div className="text-xs">
                                      <span className="font-bold font-mono block text-[10px] uppercase tracking-wider opacity-80 mb-0.5">
                                        Measured Impact & Performance:
                                      </span>
                                      <span className="font-medium text-text leading-normal">{project.metrics}</span>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Footer tags and badge flush at the bottom */}
                        <div className="mt-auto pt-5 border-t border-white/5 flex flex-col gap-4">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag, i) => (
                              <span
                                key={i}
                                className="px-2.5 py-1 text-[10px] uppercase font-bold bg-white/5 text-text-muted border border-white/5 rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-3 p-3.5 bg-white/5 rounded-2xl border border-white/5">
                            <Activity size={16} className="text-primary animate-pulse shrink-0" />
                            <span className="text-xs text-text-muted font-medium">
                              Production-grade & High-scalability Architecture
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Additional Websites List */}
                {projects.otherWebsites && (
                  <div className="mt-24 pt-16 border-t border-white/5">
                    <div className="text-center mb-10">
                      <h3 className="text-xl md:text-2xl font-bold font-heading mb-3">And Nearly 100 Other Commercial Web Projects Delivered</h3>
                      <p className="text-text-muted text-sm max-w-xl mx-auto">
                        Successfully deployed numerous e-commerce platforms, corporate portals, and customized web solutions across diverse industries.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                      {projects.otherWebsites.map((site, idx) => (
                        <motion.a
                          key={idx}
                          href={site.url}
                          target="_blank"
                          rel="noreferrer"
                          whileHover={{ y: -4, scale: 1.02 }}
                          className="glass-panel relative flex items-center justify-between p-4 rounded-2xl border border-slate-200/80 dark:border-white/10 hover:border-primary/40 dark:hover:border-primary/40 shadow-md hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 text-left group overflow-hidden"
                        >
                          <div className="truncate pr-2">
                            <span className="text-xs font-mono text-primary font-bold block opacity-70">Website</span>
                            <span className="text-sm font-bold text-text-muted group-hover:text-primary transition-colors truncate block">
                              {site.name}
                            </span>
                          </div>
                          <Link2 size={14} className="text-text-muted group-hover:text-primary transition-colors shrink-0" />
                        </motion.a>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="mobile-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                {/* Mobile Apps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
                  {projects.mobileApps.map((project, index) => (
                    <motion.div
                      key={project.title}
                      initial={{ opacity: 0, scale: 0.98, y: 15 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                      className="group relative flex flex-col h-full glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/5 hover:border-primary/20 transition-all duration-300"
                    >
                      {/* Background glow on hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/5 group-hover:to-primary/10 transition-all duration-500 -z-10"></div>
                      
                      {/* Interactive Project Visual Image */}
                      {project.image && (
                        <div className="relative w-full aspect-[16/10] overflow-hidden border-b border-white/5 bg-slate-950/40 shrink-0">
                          <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-transparent to-transparent z-10" />
                          <img
                            src={project.image}
                            alt={project.title}
                            loading={project.loading || "lazy"}
                            decoding="async"
                            width={project.imageWidth || 1000}
                            height={project.imageHeight || 1334}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 grayscale-[0.25]"
                          />
                        </div>
                      )}

                      <div className="p-5 sm:p-7 md:p-8 flex flex-col flex-1">
                        {/* Header & Meta */}
                        <div className="flex justify-between items-start gap-4 mb-4">
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] font-mono font-bold tracking-widest text-primary/80 uppercase bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20 mb-2.5 inline-block">
                              {project.role}
                            </span>
                            <h3 
                              className="text-xl md:text-2xl font-bold group-hover:text-primary transition-colors font-heading leading-snug line-clamp-2 min-h-[3.25rem] md:min-h-[4.25rem]"
                              title={project.title}
                            >
                              {project.title}
                            </h3>
                          </div>
                          <div className="hidden sm:flex gap-2.5 shrink-0 pt-1">
                            {project.link && (
                              <a 
                                href={project.link} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:text-primary transition-all duration-200"
                                title="View Website"
                              >
                                <Globe size={17} />
                              </a>
                            )}
                            {project.appStore && (
                              <a 
                                href={project.appStore} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:text-primary transition-all duration-200"
                                title="View on App Store"
                              >
                                <Apple size={17} />
                              </a>
                            )}
                            {project.github && (
                              <a 
                                href={project.github} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:text-primary transition-all duration-200"
                                title="View Source Code (GitHub)"
                              >
                                <Github size={17} />
                              </a>
                            )}
                          </div>
                        </div>

                        <p 
                          className="text-primary font-mono text-xs uppercase tracking-wider mb-3 font-bold line-clamp-2 min-h-[2rem] md:min-h-[2.5rem] flex items-center"
                          title={project.short}
                        >
                          {project.short}
                        </p>

                        {renderDescription(project.description)}

                        {/* Action Buttons: Live Website, App Store, GitHub & Case Study Details */}
                        <div className="border-t border-white/5 pt-4 mb-4 flex items-center justify-between gap-2.5 sm:gap-3 flex-wrap min-h-[3.25rem]">
                          <div className="contents sm:flex items-center gap-2.5 flex-wrap">
                            {project.link && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex flex-1 sm:flex-none whitespace-nowrap justify-center items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-primary text-slate-950 hover:bg-primary-hover font-bold text-xs uppercase tracking-wider font-heading transition-all duration-200 shadow-md hover:shadow-primary/20 cursor-pointer"
                              >
                                <Globe size={14} />
                                <span><span className="hidden sm:inline">VIEW </span>WEBSITE</span>
                                <ExternalLink size={13} className="hidden sm:block" />
                              </a>
                            )}

                            {project.appStore && (
                              <a
                                href={project.appStore}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex flex-1 sm:flex-none whitespace-nowrap justify-center items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-slate-100/90 dark:bg-white/10 hover:bg-slate-200/90 dark:hover:bg-white/15 border border-slate-300 dark:border-white/15 text-slate-800 dark:text-white hover:text-primary dark:hover:text-primary font-bold text-xs uppercase tracking-wider font-heading transition-all duration-200 cursor-pointer shadow-sm"
                              >
                                <Apple size={14} />
                                <span>APP STORE</span>
                                <ExternalLink size={13} className="hidden sm:block" />
                              </a>
                            )}

                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex flex-1 sm:flex-none whitespace-nowrap justify-center items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-slate-100/90 dark:bg-white/5 hover:bg-slate-200/90 dark:hover:bg-white/10 border border-slate-300 dark:border-white/10 text-slate-800 dark:text-white hover:text-primary dark:hover:text-primary font-bold text-xs uppercase tracking-wider font-heading transition-all duration-200 cursor-pointer"
                              >
                                <Github size={14} />
                                <span><span className="hidden sm:inline">VIEW </span>GITHUB</span>
                                <ExternalLink size={13} className="hidden sm:block" />
                              </a>
                            )}
                          </div>

                          {project.problem && (
                            <button
                              onClick={() => toggleExpand(project.title)}
                              className={`inline-flex flex-1 sm:flex-none whitespace-nowrap justify-center items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-xl border text-xs font-bold font-heading uppercase tracking-wider transition-all duration-200 cursor-pointer sm:ml-auto shadow-sm active:scale-95 group ${
                                expandedProjects[project.title]
                                  ? "bg-primary/15 text-primary border-primary/30 shadow-primary/10"
                                  : "bg-slate-100/90 dark:bg-white/5 hover:bg-primary/10 dark:hover:bg-primary/15 text-slate-700 dark:text-text-muted hover:text-primary dark:hover:text-primary border-slate-300 dark:border-white/10 hover:border-primary/40 dark:hover:border-primary/40"
                              }`}
                              aria-expanded={!!expandedProjects[project.title]}
                            >
                              <BookOpen size={14} className={expandedProjects[project.title] ? "text-primary" : "text-slate-500 dark:text-text-muted group-hover:text-primary transition-colors"} />
                              <span>{expandedProjects[project.title] ? "Hide Case Study" : <>Case Study<span className="hidden sm:inline"> Breakdown</span></>}</span>
                              <motion.span
                                animate={{ rotate: expandedProjects[project.title] ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                                className="shrink-0 text-slate-500 dark:text-text-muted group-hover:text-primary transition-colors"
                              >
                                <ChevronDown size={14} />
                              </motion.span>
                            </button>
                          )}
                        </div>

                        <AnimatePresence initial={false}>
                          {project.problem && expandedProjects[project.title] && (
                            <motion.div
                              initial={{ height: 0, opacity: 0, marginTop: 0 }}
                              animate={{ height: "auto", opacity: 1, marginTop: 14 }}
                              exit={{ height: 0, opacity: 0, marginTop: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                              className="overflow-hidden text-left mb-4"
                            >
                              <div className="p-4 md:p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-xs leading-relaxed space-y-3 shadow-inner">
                                <div className="flex items-center justify-between pb-2 border-b border-white/5">
                                  <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    <span className="font-heading font-bold text-xs uppercase tracking-wider text-white">
                                      Technical Architecture & Case Study
                                    </span>
                                  </div>
                                  <span className="text-[10px] font-mono text-primary/80 uppercase font-semibold bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">Case Study</span>
                                </div>

                                <div className="rounded-xl p-3 bg-red-500/5 border border-red-500/15">
                                  <div className="flex items-center gap-1.5 text-red-400 font-bold uppercase tracking-wider mb-1 font-heading text-[11px]">
                                    <AlertCircle size={13} className="shrink-0" />
                                    <span>Technical Challenge</span>
                                  </div>
                                  <p className="text-text-muted text-xs leading-relaxed pl-4">{project.problem}</p>
                                </div>

                                <div className="rounded-xl p-3 bg-primary/5 border border-primary/15">
                                  <div className="flex items-center gap-1.5 text-primary font-bold uppercase tracking-wider mb-1 font-heading text-[11px]">
                                    <Wrench size={13} className="shrink-0" />
                                    <span>Engineered Solution</span>
                                  </div>
                                  <p className="text-text-muted text-xs leading-relaxed pl-4">{project.solution}</p>
                                </div>

                                <div className="rounded-xl p-3 bg-emerald-500/5 border border-emerald-500/15">
                                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider mb-1 font-heading text-[11px]">
                                    <CheckCircle2 size={13} className="shrink-0" />
                                    <span>Delivered Outcome</span>
                                  </div>
                                  <p className="text-text-muted text-xs leading-relaxed pl-4">{project.result}</p>
                                </div>

                                {project.metrics && (
                                  <div className="p-3 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-xl border border-primary/20 text-primary flex items-start gap-2.5">
                                    <TrendingUp size={15} className="shrink-0 mt-0.5" />
                                    <div className="text-xs">
                                      <span className="font-bold font-mono block text-[10px] uppercase tracking-wider opacity-80 mb-0.5">
                                        Measured Impact & Performance:
                                      </span>
                                      <span className="font-medium text-text leading-normal">{project.metrics}</span>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Footer tags and badge flush at the bottom */}
                        <div className="mt-auto pt-5 border-t border-white/5 flex flex-col gap-4">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag, i) => (
                              <span
                                key={i}
                                className="px-2.5 py-1 text-[10px] uppercase font-bold bg-white/5 text-text-muted border border-white/5 rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-3 p-3.5 bg-white/5 rounded-2xl border border-white/5">
                            <Activity size={16} className="text-primary animate-pulse shrink-0" />
                            <span className="text-xs text-text-muted font-medium">
                              Production-grade & High-scalability Architecture
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-20 text-center">
          <a 
            href="https://github.com/dinhxuanhieu97?tab=repositories" 
            target="_blank" 
            rel="noreferrer" 
            className="btn-secondary inline-flex items-center gap-2.5 cursor-pointer group hover:border-primary/40 hover:text-primary transition-all duration-300"
          >
            <Github size={18} className="text-primary transition-transform group-hover:scale-110" />
            <span>{projects.button}</span>
            <ExternalLink size={15} className="opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
          </a>
        </div>
      </div>
    </section>
  );
}
