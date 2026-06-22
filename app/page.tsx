"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Sparkles, 
  Layers, 
  Database, 
  ShieldCheck, 
  Cpu, 
  Code, 
  Flame, 
  Play, 
  ExternalLink 
} from "lucide-react";
import { personalInfo, projects } from "@/data/portfolioData";
import { GithubIcon } from "@/components/icons";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 }
  }
};

export default function Home() {
  const featuredProject = projects.find(p => p.id === "smart-issue-tracker") || projects[0];

  // Quick stats highlights mapping to icons
  const techHighlights = [
    { name: "Next.js", icon: Code, color: "text-white" },
    { name: "TypeScript", icon: ShieldCheck, color: "text-zinc-350" },
    { name: "PostgreSQL", icon: Database, color: "text-zinc-400" },
    { name: "MongoDB", icon: Layers, color: "text-zinc-400" },
    { name: "Prisma", icon: Cpu, color: "text-zinc-350" },
    { name: "PHP", icon: Flame, color: "text-zinc-450" },
    { name: "AI Integration", icon: Sparkles, color: "text-white" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 flex flex-col gap-24 md:gap-36">
      
      {/* 1. Hero Section */}
      <section className="relative flex flex-col items-center text-center max-w-4xl mx-auto gap-8 pt-8">
        {/* Glow behind logo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-brand-purple/10 blur-[100px] -z-10 rounded-full" />
        
        {/* Recruiter-focused Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/20 text-white text-xs font-mono font-semibold"
        >
          <Sparkles className="w-3.5 h-3.5" />
          AVAILABLE FOR HIRE • FULL-STACK
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-sans font-black tracking-tight leading-[1.1] text-white"
        >
          Hi, I&apos;m <span className="text-gradient-purple-blue">{personalInfo.name}</span>
          <span className="block text-2xl sm:text-4xl md:text-5xl font-extrabold text-zinc-300 mt-4">
            {personalInfo.title}
          </span>
        </motion.h1>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed"
        >
          Building modern web applications using React, Next.js, TypeScript, PHP, PostgreSQL, MongoDB and AI-powered solutions.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-4 w-full sm:w-auto"
        >
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-white hover:bg-zinc-100 text-black font-bold text-sm tracking-wide uppercase transition-all duration-300 shadow-md shadow-brand-purple/20 hover:shadow-[0_0_30px_rgba(168,85,247,0.45)] hover:scale-[1.02]"
          >
            Hire Me
          </Link>
          <Link
            href="/projects"
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-blue/30 hover:bg-white/[0.08] text-white font-bold text-sm tracking-wide uppercase transition-all duration-300 hover:shadow-[0_0_25px_rgba(6,182,212,0.2)] hover:scale-[1.02]"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-transparent text-zinc-400 hover:text-brand-purple font-semibold text-sm tracking-wide transition-colors"
          >
            Contact Me
          </Link>
        </motion.div>
      </section>

      {/* 2. Quick Tech Highlights */}
      <section className="flex flex-col items-center gap-10">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Quick Tech Highlights
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-white to-zinc-400 mx-auto mt-3 rounded-full" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 w-full"
        >
          {techHighlights.map((tech) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={tech.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05, borderColor: "rgba(139, 92, 246, 0.4)" }}
                className="glass-card flex flex-col items-center justify-center p-5 rounded-2xl text-center gap-3 border border-white/[0.05]"
              >
                <div className={`p-3 rounded-xl bg-white/[0.03] ${tech.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold tracking-wide text-zinc-350">{tech.name}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* 3. Featured Project Spotlight */}
      <section className="relative">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-blue/10 blur-[130px] -z-10 rounded-full" />
        
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-wider text-brand-purple uppercase">Spotlight</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">Featured Project</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-brand-purple to-brand-blue mx-auto mt-3 rounded-full" />
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-10 lg:p-14 border border-white/[0.08] flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Project Details Left */}
          <div className="flex-1 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              FULL STACK AI APPLICATION
            </div>
            
            <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {featuredProject.title}
            </h3>
            
            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
              {featuredProject.shortDescription}
            </p>
            
            <ul className="flex flex-col gap-3.5 my-2">
              {featuredProject.features.slice(0, 3).map((feat, idx) => {
                const [title, desc] = feat.split(":");
                return (
                  <li key={idx} className="flex gap-3 text-sm text-zinc-300 items-start">
                    <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-white" />
                    <span>
                      <strong className="text-white">{title}:</strong>
                      {desc}
                    </span>
                  </li>
                );
              })}
            </ul>

            {/* Badges */}
            <div className="flex flex-wrap gap-2.5 mt-2">
              {featuredProject.tech.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-mono font-medium px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.05] text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <Link
                href={`/projects/${featuredProject.id}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-black font-bold text-sm tracking-wide uppercase transition-all shadow-md shadow-white/5"
              >
                View Details
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={featuredProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/[0.08] text-white font-bold text-sm tracking-wide uppercase transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={featuredProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-transparent hover:text-white text-zinc-400 font-bold text-sm tracking-wide uppercase transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            </div>
          </div>

          {/* Interactive Mockup Right */}
          <div className="flex-1 w-full lg:max-w-xl">
            <div className="w-full rounded-2xl border border-white/[0.08] bg-zinc-950/70 p-4 shadow-2xl relative overflow-hidden">
              {/* Browser control dots */}
              <div className="flex items-center gap-2 pb-4 border-b border-white/[0.05] mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-[10px] text-zinc-500 font-mono ml-4 select-none">smart-issue-tracker.local/dashboard</span>
              </div>
              
              {/* Dashboard Layout Mockup */}
              <div className="flex flex-col gap-4 text-left">
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-brand-purple/20 transition-all duration-300">
                    <span className="text-[9px] text-zinc-500 font-mono block">OPEN TICKETS</span>
                    <span className="text-xl font-bold text-brand-purple">42</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-brand-blue/20 transition-all duration-300">
                    <span className="text-[9px] text-zinc-500 font-mono block">AI RESOLVED</span>
                    <span className="text-xl font-bold text-brand-blue">189</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/10 transition-all duration-300">
                    <span className="text-[9px] text-zinc-500 font-mono block">LATENCY RATE</span>
                    <span className="text-xl font-bold text-zinc-300">0.12s</span>
                  </div>
                </div>

                {/* AI Box */}
                <div className="p-4 rounded-xl bg-gradient-to-tr from-brand-purple/[0.08] to-brand-blue/[0.03] border border-brand-purple/20 relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-white flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-brand-blue animate-pulse" />
                      GEMINI AI DIAGNOSTIC
                    </span>
                    <span className="text-[9px] font-mono font-bold text-brand-purple bg-brand-purple/10 border border-brand-purple/25 px-2 py-0.5 rounded-full">ACTIVE</span>
                  </div>
                  <p className="text-[11px] text-zinc-300 leading-relaxed font-mono">
                    &gt; analyzing logs: database read <span className="text-brand-blue font-semibold">timeout</span> in prisma query. Suggest index on <span className="text-brand-purple font-semibold">project_id</span>.
                  </p>
                </div>

                {/* Simulated list */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.01] border border-white/[0.03] hover:border-brand-purple/20 transition-colors duration-300">
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-xs font-mono text-white font-semibold">BUG #401: Prisma deadlock on checkout</span>
                    </div>
                    <span className="text-[10px] text-brand-purple bg-brand-purple/10 border border-brand-purple/20 px-2 py-0.5 rounded font-bold">CRITICAL</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.01] border border-white/[0.03] hover:border-brand-blue/20 transition-colors duration-300">
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                      <span className="text-xs font-mono text-white font-semibold">BUG #389: CSS glassmorphism overlap on mobile</span>
                    </div>
                    <span className="text-[10px] text-brand-blue bg-brand-blue/10 border border-brand-blue/20 px-2 py-0.5 rounded font-bold">MEDIUM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
