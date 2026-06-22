import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-background-dark/30 backdrop-blur-sm py-12 overflow-hidden mt-auto">
      {/* Subtle top edge glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand info: Option C (<Zil />) */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1 group select-none">
            <span className="text-lg font-mono font-extrabold text-brand-purple group-hover:text-brand-blue transition-colors duration-300">
              &lt;
            </span>
            <span className="text-xl font-sans font-black tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-brand-purple group-hover:to-brand-blue transition-all duration-300">
              Zil
            </span>
            <span className="text-lg font-mono font-extrabold text-brand-blue group-hover:text-brand-purple transition-colors duration-300">
              /&gt;
            </span>
          </div>
          <p className="text-[10px] text-zinc-550 font-mono">Full Stack Developer</p>
        </div>

        {/* Navigation Indexes */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-xs text-zinc-400">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/about" className="hover:text-white transition-colors">About</Link>
          <Link href="/projects" className="hover:text-white transition-colors">Projects</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
        </div>

        {/* Professional Connections */}
        <div className="flex items-center gap-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-brand-purple/40 hover:text-white text-zinc-400 transition-all"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-brand-blue/40 hover:text-white text-zinc-400 transition-all"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-brand-purple/40 hover:text-white text-zinc-400 transition-all"
            aria-label="Email Contact"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-8 pt-6 border-t border-white/[0.03] text-center">
        <p className="text-[11px] text-zinc-500">
          &copy; {currentYear} {personalInfo.name}. All rights reserved. Recruiter-friendly layout powered by Next.js & Tailwind.
        </p>
      </div>
    </footer>
  );
}
