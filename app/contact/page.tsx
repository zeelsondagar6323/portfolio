"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Briefcase, User, MessageSquare, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [honeypot, setHoneypot] = useState("");
  const [formMountedAt] = useState<number>(Date.now());
  const [cooldownTimeLeft, setCooldownTimeLeft] = useState<number>(0);
  
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const checkCooldown = () => {
      const stored = localStorage.getItem("contact_form_cooldown");
      if (stored) {
        const lastSuccess = parseInt(stored, 10);
        if (!isNaN(lastSuccess)) {
          const diff = Math.floor((Date.now() - lastSuccess) / 1000);
          const remaining = 60 - diff;
          if (remaining > 0) {
            setCooldownTimeLeft(remaining);
          }
        }
      }
    };

    checkCooldown();
  }, []);

  useEffect(() => {
    if (cooldownTimeLeft <= 0) return;

    const timer = setInterval(() => {
      setCooldownTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldownTimeLeft]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (cooldownTimeLeft > 0) {
      setStatus("error");
      setErrorMessage(`Please wait ${cooldownTimeLeft} seconds before sending another message.`);
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedCompany = formData.company.trim();
    const trimmedMessage = formData.message.trim();
    
    // Strict validations matching the backend
    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields (Name, Email, and Message).");
      return;
    }

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      setStatus("error");
      setErrorMessage("Name must be between 2 and 100 characters.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (trimmedCompany.length > 100) {
      setStatus("error");
      setErrorMessage("Company name must be 100 characters or less.");
      return;
    }

    if (trimmedMessage.length < 10 || trimmedMessage.length > 1000) {
      setStatus("error");
      setErrorMessage("Message must be between 10 and 1000 characters.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          company: trimmedCompany,
          message: trimmedMessage,
          address: honeypot, // Honeypot
          formMountedAt: formMountedAt.toString() // Submission speed verification
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        message: ""
      });
      setHoneypot("");

      // Set cooldown
      localStorage.setItem("contact_form_cooldown", Date.now().toString());
      setCooldownTimeLeft(60);

    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Failed to transmit message. Please try again.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-20 flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch">
      
      {/* Contact Information Left */}
      <motion.div
        initial={{ opacity: 0, x: -35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 flex flex-col justify-between gap-10"
      >
        <div className="flex flex-col gap-5">
          <span className="text-xs font-mono font-bold tracking-wider text-brand-purple uppercase">Inquiries</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let&apos;s <span className="text-gradient-purple-blue">Connect</span>
          </h1>
          <p className="text-zinc-450 text-sm sm:text-base leading-relaxed mt-2">
            Are you a recruiter, project manager, or developer looking to collaborate? Send over a message using the form, or reach out directly through my professional links. I typically reply within 24 hours.
          </p>
        </div>

        {/* Contact coordinates list */}
        <div className="flex flex-col gap-6">
          {/* Email coordinate */}
          <div className="glass-card flex items-center gap-4 p-4 rounded-xl border border-white/[0.04] w-fit">
            <div className="w-10 h-10 rounded-lg bg-brand-purple/10 border border-brand-purple/35 flex items-center justify-center">
              <Mail className="w-5 h-5 text-brand-purple" />
            </div>
            <div>
              <span className="text-[10px] text-zinc-500 font-mono uppercase font-bold">Direct Email</span>
              <p className="text-xs font-bold text-white mt-0.5">{personalInfo.email}</p>
            </div>
          </div>

          {/* Location coordinate */}
          <div className="glass-card flex items-center gap-4 p-4 rounded-xl border border-white/[0.04] w-fit">
            <div className="w-10 h-10 rounded-lg bg-brand-blue/10 border border-brand-blue/35 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-brand-blue" />
            </div>
            <div>
              <span className="text-[10px] text-zinc-500 font-mono uppercase font-bold">Location</span>
              <p className="text-xs font-bold text-white mt-0.5">{personalInfo.location}</p>
            </div>
          </div>
        </div>

        {/* Connect With Me Section */}
        <div className="flex flex-col gap-4 border-t border-white/[0.05] pt-6">
          <span className="text-xs font-mono font-bold tracking-wider text-brand-purple uppercase">Connect With Me</span>
          <div className="flex items-center gap-4 flex-wrap">
            {/* GitHub Card */}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.04] hover:border-brand-purple/40 hover:bg-brand-purple/10 transition-all duration-300 hover:scale-[1.03] group/social"
            >
              <GithubIcon className="w-5 h-5 text-zinc-400 group-hover/social:text-white transition-colors" />
              <div>
                <p className="text-xs font-bold text-white leading-none">GitHub</p>
                <span className="text-[9px] font-mono text-zinc-500 mt-1 block">zeelsondagar6323</span>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.04] hover:border-brand-blue/40 hover:bg-brand-blue/10 transition-all duration-300 hover:scale-[1.03] group/social"
            >
              <LinkedinIcon className="w-5 h-5 text-zinc-400 group-hover/social:text-white transition-colors" />
              <div>
                <p className="text-xs font-bold text-white leading-none">LinkedIn</p>
                <span className="text-[9px] font-mono text-zinc-500 mt-1 block">zil-sondagar</span>
              </div>
            </a>
          </div>
        </div>

        {/* Decorative branding message */}
        <div className="hidden lg:block text-xs font-mono text-zinc-550 leading-normal border-t border-white/[0.05] pt-6">
          Zil Sondagar Portfolio • Surat, India • Recruiter-focused Contact Gateway.
        </div>
      </motion.div>

      {/* Form Area Right */}
      <motion.div
        initial={{ opacity: 0, x: 35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="flex-1 glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/[0.08] relative overflow-hidden"
      >
        {/* Glow accent */}
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tr from-brand-purple/10 to-transparent rounded-tl-full pointer-events-none" />

        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center text-center py-12 gap-5"
            >
              <div className="w-16 h-16 rounded-full bg-brand-purple/10 border-2 border-brand-purple flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.25)]">
                <CheckCircle2 className="w-8 h-8 text-brand-purple animate-bounce" />
              </div>
              <h2 className="text-2xl font-bold text-white">Message Dispatched!</h2>
              <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
                Thank you for reaching out. Your message has been successfully logged. I will review your details and get back to you shortly.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-4 px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-brand-purple/35 text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="contact-form"
              onSubmit={handleSubmit}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-1.5">
                <h2 className="text-xl font-bold text-white tracking-wide">Send a Message</h2>
                <p className="text-xs text-zinc-500">Inputs marked with * are required parameters.</p>
              </div>

              {/* Error Box */}
              {status === "error" && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex gap-3 text-xs text-red-400 items-start">
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Honeypot Field (Spam Bot Protection) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                />
              </div>

              {/* Name Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-zinc-400" />
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className="glass-input px-4 py-3 text-sm focus:border-white focus:ring-1 focus:ring-white/20"
                  disabled={status === "submitting" || cooldownTimeLeft > 0}
                />
              </div>

              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-zinc-400" />
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  className="glass-input px-4 py-3 text-sm focus:border-white focus:ring-1 focus:ring-white/20"
                  disabled={status === "submitting" || cooldownTimeLeft > 0}
                />
              </div>

              {/* Company Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="company" className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-zinc-400" />
                  Company / Organization
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  placeholder="Enter your company or organization (optional)"
                  value={formData.company}
                  onChange={handleChange}
                  className="glass-input px-4 py-3 text-sm focus:border-white focus:ring-1 focus:ring-white/20"
                  disabled={status === "submitting" || cooldownTimeLeft > 0}
                />
              </div>

              {/* Message Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-zinc-400" />
                  Message Content *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Enter your message content here..."
                  value={formData.message}
                  onChange={handleChange}
                  className="glass-input px-4 py-3 text-sm focus:border-white focus:ring-1 focus:ring-white/20 resize-none"
                  disabled={status === "submitting" || cooldownTimeLeft > 0}
                />
              </div>

              {/* Submit Trigger */}
              <button
                type="submit"
                disabled={status === "submitting" || cooldownTimeLeft > 0}
                className={`group w-full py-4 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 hover:bg-zinc-100 hover:shadow-[0_0_25px_rgba(168,85,247,0.45)] shadow-md shadow-brand-purple/10 ${
                  (status === "submitting" || cooldownTimeLeft > 0) ? "cursor-wait opacity-80" : "hover:scale-[1.01]"
                }`}
              >
                {status === "submitting" ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Transmitting...
                  </>
                ) : cooldownTimeLeft > 0 ? (
                  <>
                    Cooldown active ({cooldownTimeLeft}s)
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    Transmit Message
                  </>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>

    </div>
  );
}
