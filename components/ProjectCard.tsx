"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Project } from "@/data/portfolioData";
import { GithubIcon } from "@/components/icons";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const isFeatured = project.featured;

  const cardContent = (
    <div
      className={`glass-card flex flex-col h-full rounded-[15px] overflow-hidden p-6 group relative ${
        isFeatured ? "!border-0 bg-zinc-950/80 backdrop-blur-xl" : ""
      }`}
    >
      {/* Decorative gradient glowing element on top right */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-purple/10 to-transparent rounded-bl-full pointer-events-none group-hover:from-brand-blue/20 transition-all duration-300" />

      {/* Featured Badge */}
      {isFeatured && (
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-purple/15 border border-brand-purple/35 text-[9px] font-mono font-bold text-brand-purple tracking-wider uppercase select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-purple animate-pulse" />
            Featured Project
          </span>
        </div>
      )}

      {/* Project Title */}
      <div className="mb-3">
        <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-brand-purple transition-colors duration-300">
          {project.title}
        </h3>
        <div className="w-12 h-1 bg-gradient-to-r from-brand-purple to-brand-blue rounded-full mt-2 transition-all duration-500 group-hover:w-20" />
      </div>

      {/* Project Short Description */}
      <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
        {project.shortDescription}
      </p>

      {/* Tech Badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.05] text-zinc-300 hover:border-brand-purple/30 hover:text-white transition-colors duration-205"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/[0.05]">
        <Link
          href={`/projects/${project.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-purple group-hover:text-brand-blue transition-colors group-hover:translate-x-1 duration-300"
        >
          View Details
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <div className="flex items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-brand-purple/30 hover:bg-brand-purple/10 hover:text-white text-zinc-400 transition-all duration-200 hover:scale-110"
            title="Source Code"
            aria-label="GitHub Repository"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-brand-blue/30 hover:bg-brand-blue/10 hover:text-white text-zinc-400 transition-all duration-200 hover:scale-110"
            title="Live Demo"
            aria-label="Live Demo Website"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={
        isFeatured
          ? "relative p-[1px] rounded-2xl bg-gradient-to-tr from-brand-purple/20 via-white/5 to-brand-blue/20 hover:from-brand-purple/55 hover:via-white/10 hover:to-brand-blue/55 transition-all duration-300 shadow-xl hover:shadow-[0_0_35px_rgba(168,85,247,0.12)]"
          : "h-full"
      }
    >
      {cardContent}
    </motion.div>
  );
}
