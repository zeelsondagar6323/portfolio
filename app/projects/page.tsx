"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/portfolioData";

const filterTags = [
  "All",
  "Next.js",
  "React.js",
  "Gemini AI",
  "PostgreSQL",
  "MongoDB"
];

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const filteredProjects = selectedTag === "All"
    ? projects
    : projects.filter((project) => 
        project.tech.some(t => t.toLowerCase().includes(selectedTag.toLowerCase()))
      );

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 flex flex-col gap-12 sm:gap-16">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.05] pb-8">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono font-bold tracking-wider text-brand-purple uppercase">Showcase</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            My <span className="text-gradient-purple-blue">Projects</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mt-1.5 max-w-xl">
            Explore premium full-stack architectures combining smart artificial intelligence filters, highly scalable database structures, and beautiful user interfaces.
          </p>
        </div>

        {/* Dynamic filter tags */}
        <div className="flex flex-wrap gap-2">
          {filterTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 ${
                selectedTag === tag
                  ? "bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-lg shadow-brand-purple/25 scale-[1.03]"
                  : "bg-white/5 border border-white/5 text-zinc-400 hover:text-white hover:bg-white/[0.08]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Projects */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch min-h-[350px]"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={project.id}
              className="h-full"
            >
              <ProjectCard project={project} index={idx} />
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredProjects.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center p-12 text-center text-zinc-500">
            <span className="text-sm font-semibold">No projects matching this tech category.</span>
          </div>
        )}
      </motion.div>
      
    </div>
  );
}
