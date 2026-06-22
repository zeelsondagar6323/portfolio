"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle, 
  Cpu, 
  Code2, 
  ChevronLeft, 
  ChevronRight, 
  Expand 
} from "lucide-react";
import { projects } from "@/data/portfolioData";
import { GithubIcon } from "@/components/icons";

export default function ProjectDetails() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  
  // Find project
  const project = projects.find(p => p.id === projectId);
  
  const [activeSlide, setActiveSlide] = useState(0);
  const [modalImage, setModalImage] = useState<string | null>(null);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 text-center flex flex-col items-center gap-4">
        <h2 className="text-3xl font-extrabold text-white">Project Not Found</h2>
        <p className="text-zinc-400 text-sm">The project you are looking for does not exist or has been moved.</p>
        <Link href="/projects" className="mt-4 px-6 py-2.5 rounded-xl bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-zinc-200 transition-colors">
          Back to Projects
        </Link>
      </div>
    );
  }

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % project.screenshots.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16 flex flex-col gap-12 sm:gap-16">
      
      {/* Back to Projects */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-brand-purple transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </div>

      {/* Hero Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <span className="text-xs font-mono font-bold text-brand-purple bg-brand-purple/10 border border-brand-purple/20 px-3 py-1 rounded-md w-fit">
            CASE STUDY
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            {project.title}
          </h1>
          <p className="text-zinc-350 text-base sm:text-lg leading-relaxed mt-2">
            {project.description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-zinc-100 text-black font-bold text-sm tracking-wide uppercase transition-all shadow-md shadow-brand-blue/10 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-[1.01]"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-brand-purple/30 hover:bg-brand-purple/10 hover:text-white text-white font-bold text-sm tracking-wide uppercase transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              GitHub Repository
            </a>
          </div>
        </div>

        {/* Tech Stack specs card */}
        <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 border border-white/[0.08]">
          <div className="flex items-center gap-3.5 border-b border-white/[0.05] pb-4 mb-4">
            <div className="p-2 rounded-lg bg-brand-blue/10 border border-brand-blue/20">
              <Cpu className="w-5 h-5 text-brand-blue" />
            </div>
            <h2 className="text-base font-bold text-white tracking-wide">Technology Stack</h2>
          </div>
          
          <div className="flex flex-wrap gap-2.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.05] text-zinc-300 hover:border-brand-purple/35 hover:bg-brand-purple/10 hover:text-white transition-all duration-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshots Section (Carousel Slider) */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Visual Interface Showcase</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-purple to-brand-blue mt-2.5 rounded-full" />
        </div>

        {/* Carousel Slider */}
        <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-zinc-950/80 border border-white/[0.08] shadow-2xl flex items-center justify-center group">
          {/* Screenshot details fallback gradient design (if image not yet generated or loaded) */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-500 opacity-60 flex flex-col justify-center items-center p-12 text-center"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(168, 85, 247, 0.08) 0%, rgba(6, 182, 212, 0.04) 100%)`
            }}
          >
            {/* Visual indicators since real images don't exist yet */}
            <div className="w-20 h-20 rounded-2xl bg-[#030307]/40 border border-brand-purple/30 flex items-center justify-center text-brand-purple mb-4 shadow-[0_0_20px_rgba(168,85,247,0.15)]">
              <Code2 className="w-10 h-10 text-brand-purple animate-pulse" />
            </div>
            <span className="text-xs font-mono font-bold tracking-wider text-brand-purple bg-brand-purple/10 border border-brand-purple/20 px-2.5 py-1 rounded">
              INTERACTIVE SCREENSHOT PREVIEW
            </span>
            <h3 className="text-2xl font-bold text-white mt-3">
              {project.screenshots[activeSlide]?.title}
            </h3>
            <p className="text-zinc-400 text-xs mt-2 max-w-sm">
              Illustration asset mapped to `{project.screenshots[activeSlide]?.url}` route folder.
            </p>
          </div>

          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-4 p-2 rounded-xl bg-[#030307]/50 border border-white/10 hover:border-brand-purple/35 hover:bg-brand-purple/10 text-white transition-all opacity-0 group-hover:opacity-100 focus:outline-none"
            aria-label="Previous screenshot"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-4 p-2 rounded-xl bg-[#030307]/50 border border-white/10 hover:border-brand-purple/35 hover:bg-brand-purple/10 text-white transition-all opacity-0 group-hover:opacity-100 focus:outline-none"
            aria-label="Next screenshot"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Indicators dots */}
          <div className="absolute bottom-4 flex gap-2 justify-center">
            {project.screenshots.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === activeSlide ? "w-6 bg-white" : "bg-white/20"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Expand Trigger */}
          <button
            onClick={() => setModalImage(project.screenshots[activeSlide]?.title)}
            className="absolute top-4 right-4 p-2 rounded-xl bg-black/40 border border-white/5 hover:bg-black/60 text-white transition-colors"
            title="Expand screen detail view"
          >
            <Expand className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Core Features list header */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white font-sans">Core Architectural Features</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-white to-zinc-400 mt-2.5 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.features.map((feat, idx) => {
            const [title, desc] = feat.split(":");
            return (
              <div 
                key={idx}
                className="glass-card rounded-2xl p-5 border border-white/[0.05] flex gap-4 items-start"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white tracking-wide">{title}</h3>
                  <p className="text-xs text-zinc-455 leading-relaxed mt-1.5">{desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white font-sans">Engineering Challenges Faced</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-white to-zinc-400 mt-2.5 rounded-full" />
        </div>

        <div className="flex flex-col gap-6">
          {project.challenges.map((chal, idx) => (
            <div 
              key={idx}
              className="glass-panel rounded-2xl p-6 border border-white/[0.06] flex flex-col gap-4 relative overflow-hidden"
            >
              {/* Problem block */}
              <div className="flex gap-4 items-start border-b border-white/[0.04] pb-4">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-wide">CHALLENGE {idx + 1}</span>
                  <h3 className="text-sm font-bold text-white mt-1 leading-snug">{chal.problem}</h3>
                </div>
              </div>

              {/* Solution block */}
              <div className="flex gap-4 items-start pt-1">
                <div className="w-9 h-9 rounded-lg bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-brand-blue uppercase tracking-wide">RESOLUTION</span>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-1.5">{chal.solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Expand Modal Dialogue */}
      <AnimatePresence>
        {modalImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalImage(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-6 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel max-w-4xl w-full rounded-2xl border border-white/10 p-6 flex flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <h3 className="text-lg font-bold text-white">{modalImage}</h3>
                <button 
                  onClick={() => setModalImage(null)}
                  className="text-xs font-mono font-bold text-zinc-400 hover:text-white px-2.5 py-1 rounded bg-white/5 border border-white/10"
                >
                  CLOSE
                </button>
              </div>
              <div className="w-full aspect-video rounded-xl bg-gradient-to-tr from-brand-purple/10 to-brand-blue/5 border border-brand-purple/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <Code2 className="w-16 h-16 text-brand-purple mx-auto animate-pulse mb-3" />
                  <span className="text-xs font-mono font-bold tracking-wider text-brand-purple bg-brand-purple/10 border border-brand-purple/20 px-2 py-1 rounded">
                    EXPANDED VIEW MOCKUP
                  </span>
                  <p className="text-zinc-400 text-xs mt-3">Interactive graphics placeholder for {modalImage}. Close this pop-up to resume navigation.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
