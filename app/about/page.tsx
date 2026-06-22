"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Milestone, Code2, Cpu, Wrench, Database as DbIcon, Sparkles } from "lucide-react";
import { personalInfo, education, skillCategories, developerTimeline } from "@/data/portfolioData";

export default function About() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // Icon selector based on category name
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Frontend":
        return <Code2 className="w-5 h-5 text-zinc-300" />;
      case "Backend":
        return <Cpu className="w-5 h-5 text-zinc-400" />;
      case "Database & ORM":
        return <DbIcon className="w-5 h-5 text-zinc-450" />;
      case "AI Integration":
        return <Sparkles className="w-5 h-5 text-white" />;
      case "Tools & Platforms":
        return <Wrench className="w-5 h-5 text-zinc-350" />;
      default:
        return <Code2 className="w-5 h-5 text-white" />;
    }
  };

  const categories = ["All", ...skillCategories.map((c) => c.title)];

  const filteredSkills = activeCategory === "All"
    ? skillCategories
    : skillCategories.filter((c) => c.title === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 flex flex-col gap-24 md:gap-32">
      
      {/* 1. Intro & Education Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 flex flex-col gap-5"
        >
          <span className="text-xs font-mono font-bold tracking-wider text-brand-purple uppercase">Biography</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            About <span className="text-gradient-purple-blue">Zil Sondagar</span>
          </h1>
          <p className="text-zinc-350 text-base sm:text-lg leading-relaxed mt-2">
            {personalInfo.intro}
          </p>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            I specialize in crafting high-end, responsive web applications using the Next.js framework, optimizing complex database pipelines with Prisma and PostgreSQL, and embedding responsive artificial intelligence integrations. My engineering style targets clean code architectures, performant routing, and dynamic glassmorphic frontend aesthetics.
          </p>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 border border-white/[0.08] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-brand-blue/10 to-transparent rounded-bl-full pointer-events-none" />
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-brand-purple/10 border border-brand-purple/35 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-brand-purple" />
            </div>
            <div>
              <span className="text-xs font-mono text-zinc-500 font-bold uppercase">Academic Background</span>
              <h2 className="text-lg font-bold text-white leading-none mt-1">Education</h2>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <span className="text-xs font-mono text-zinc-450 font-bold">{education.status} • {education.period}</span>
              <h3 className="text-base font-bold text-white mt-1 leading-snug">{education.degree}</h3>
              <p className="text-xs font-medium text-zinc-400 mt-1">{education.college}</p>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed border-t border-white/[0.05] pt-4 mt-1">
              {education.details}
            </p>
          </div>
        </motion.div>
      </section>

      {/* 2. Skills Grid with Filter */}
      <section className="flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.05] pb-6">
          <div>
            <span className="text-xs font-mono font-bold tracking-wider text-brand-purple uppercase">Expertise</span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mt-1">Technical Skills</h2>
          </div>
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-lg shadow-brand-purple/25 scale-[1.03]"
                    : "bg-white/5 border border-white/5 text-zinc-400 hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((category) => (
            <motion.div
              layout
              key={category.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="glass-card rounded-2xl p-6 border border-white/[0.06] flex flex-col gap-5"
            >
              <div className="flex items-center gap-3.5 border-b border-white/[0.05] pb-4">
                <div className="p-2 rounded-lg bg-white/[0.03]">
                  {getCategoryIcon(category.title)}
                </div>
                <h3 className="text-base font-bold text-white tracking-wide">{category.title}</h3>
              </div>

              <div className="flex flex-col gap-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs font-medium tracking-wide">
                      <span className="text-zinc-300 font-semibold">{skill.name}</span>
                      <span className="text-zinc-500 font-mono">{skill.level}%</span>
                    </div>
                    {/* Gauge meter */}
                    <div className="w-full h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-brand-purple to-brand-blue rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Developer Journey Timeline */}
      <section className="flex flex-col gap-14">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-mono font-bold tracking-wider text-brand-purple uppercase">Milestones</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">Developer Journey</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-purple to-brand-blue mx-auto mt-3 rounded-full" />
        </div>

        {/* Timeline body */}
        <div className="relative border-l border-brand-purple/20 max-w-3xl mx-auto pl-6 sm:pl-10 flex flex-col gap-12">
          {developerTimeline.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative group"
            >
              {/* Floating dot marker */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#030307] border-2 border-brand-purple flex items-center justify-center group-hover:scale-125 transition-transform duration-300 shadow-[0_0_8px_rgba(168,85,247,0.35)]">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
              </div>

              {/* Journey Card */}
              <div className="glass-card rounded-2xl p-5 border border-white/[0.05]">
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-2.5">
                  <span className="text-[10px] font-mono font-bold text-brand-purple uppercase bg-brand-purple/10 border border-brand-purple/20 px-2.5 py-1 rounded-md">
                    {event.badge || "Milestone"}
                  </span>
                  <span className="text-xs font-mono font-bold text-zinc-500">
                    {event.period}
                  </span>
                </div>
                
                <h3 className="text-base font-bold text-white group-hover:text-brand-purple transition-colors duration-300">
                  {event.title}
                </h3>
                
                <p className="text-xs text-zinc-400 leading-relaxed mt-2">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}
